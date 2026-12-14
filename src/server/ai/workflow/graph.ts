import { RecoverableToolError } from '../../../lib/aiToolErrors';
import type { NodeKind, WorkflowEdge, WorkflowNode } from './types';

export const workflowLimits = {
  nodes: 500,
  edges: 1000,
  payloadBytes: 1024 * 1024,
} as const;

export const workflowOutputHandles: Record<NodeKind, readonly string[]> = {
  trigger: [],
  http: [],
  transform: [],
  dom: [],
  cookie: [],
  delay: [],
  experiment: ['a', 'b'],
  'track-event': [],
  fork: ['true', 'false'],
  loop: ['body', 'done'],
  popover: [],
  tour: [],
  note: [],
  frame: [],
};

export function assertGraph(workflow: {
  nodes: Pick<WorkflowNode, 'id' | 'data' | 'parentId'>[];
  edges: Pick<WorkflowEdge, 'id' | 'source' | 'target' | 'sourceHandle' | 'targetHandle'>[];
}): void {
  const nodes = new Map(workflow.nodes.map((entry) => [entry.id, entry]));
  if (nodes.size !== workflow.nodes.length) throw new Error('Every step must have a unique ID.');
  for (const entry of workflow.nodes) {
    if (
      entry.parentId !== undefined &&
      (entry.data.kind === 'frame' || nodes.get(entry.parentId)?.data.kind !== 'frame')
    )
      throw new Error('Nodes must belong to an existing top-level frame.');
  }
  const edgeIds = new Set<string>();
  const connections = new Set<string>();
  const incoming = new Map(workflow.nodes.map((entry) => [entry.id, 0]));
  const outgoing = new Map<string, string[]>();
  for (const entry of workflow.edges) {
    if (edgeIds.has(entry.id)) throw new Error('Every connection must have a unique ID.');
    edgeIds.add(entry.id);
    const source = nodes.get(entry.source);
    const target = nodes.get(entry.target);
    if (!source || !target) throw new Error('A connection refers to a missing step.');
    if (source.data.kind === 'note' || target.data.kind === 'note')
      throw new Error('Notes cannot have workflow connections.');
    if (source.data.kind === 'frame' || target.data.kind === 'frame')
      throw new Error('Frames cannot have workflow connections.');
    if (target.data.kind === 'trigger')
      throw new Error('Triggers cannot receive incoming connections.');
    const allowed = workflowOutputHandles[source.data.kind];
    if (allowed.length ? !allowed.includes(entry.sourceHandle ?? '') : entry.sourceHandle != null)
      throw new RecoverableToolError(
        'invalid_source_handle',
        allowed.length
          ? `Set sourceHandle to one of: ${allowed.join(', ')} for this source node.`
          : `${source.data.kind === 'trigger' ? 'Trigger nodes' : 'These source nodes'} have no named output. Omit sourceHandle or set it to null.`,
      );
    if (entry.targetHandle != null) throw new Error('Connections cannot specify target handles.');
    const key = JSON.stringify([entry.source, entry.target, entry.sourceHandle ?? null]);
    if (connections.has(key)) throw new Error('Duplicate connections are not allowed.');
    connections.add(key);
    incoming.set(entry.target, (incoming.get(entry.target) ?? 0) + 1);
    const targets = outgoing.get(entry.source) ?? [];
    targets.push(entry.target);
    outgoing.set(entry.source, targets);
  }
  const ready = [...incoming.keys()].filter((key) => incoming.get(key) === 0);
  for (let index = 0; index < ready.length; index += 1) {
    for (const target of outgoing.get(ready[index]) ?? []) {
      const count = (incoming.get(target) ?? 0) - 1;
      incoming.set(target, count);
      if (count === 0) ready.push(target);
    }
  }
  if (ready.length !== nodes.size)
    throw new Error('Circular connections are not supported. Use a Repeat step instead.');
}

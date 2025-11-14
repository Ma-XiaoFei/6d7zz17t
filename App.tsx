import { ReactFlow } from '@xyflow/react';
import StepEdge from './StepEdge';
import SineEdge from './SineEdge';

import '@xyflow/react/dist/style.css';

const initialNodes = [
  // { id: 'a', position: { x: 0, y: 0 }, data: { label: 'Node A' } },
  // { id: 'b', position: { x: 200, y: 100 }, data: { label: 'Node B' } },
  {
    id: 'c',
    position: { x: 0, y: 200 },
    data: { label: 'Node C' },
    sourcePosition: 'right',
    targetPosition: 'left',
  },
  {
    id: 'd',
    position: { x: 500, y: 300 },
    data: { label: 'Node D' },
    sourcePosition: 'right',
    targetPosition: 'left',
  },
  {
    id: 'e',
    position: { x: 500, y: 500 },
    data: { label: 'Node D' },
    sourcePosition: 'right',
    targetPosition: 'left',
  },
  {
    id: 'e1',
    position: { x: 500, y: 700 },
    data: { label: 'Node D' },
    sourcePosition: 'right',
    targetPosition: 'left',
  },
  {
    id: 'e2',
    position: { x: 500, y: 900 },
    data: { label: 'Node D' },
    sourcePosition: 'right',
    targetPosition: 'left',
  },
];

const initialEdges = [
  // { id: 'a->b', type: 'step', source: 'a', target: 'b' },
  { id: 'c->d', type: 'sine', source: 'c', target: 'd' },
  { id: 'c->e', type: 'sine', source: 'c', target: 'e' },
  { id: 'c->e1', type: 'sine', source: 'c', target: 'e1' },
  { id: 'c->e2', type: 'sine', source: 'c', target: 'e2' },
];

const edgeTypes = {
  step: StepEdge,
  sine: SineEdge,
};

function Flow() {
  return (
    <ReactFlow
      defaultNodes={initialNodes}
      defaultEdges={initialEdges}
      edgeTypes={edgeTypes}
      fitView
    />
  );
}

export default Flow;

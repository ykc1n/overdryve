import { useState, useCallback } from 'react';
import { ReactFlow, applyNodeChanges, useReactFlow, ReactFlowProvider, type NodeChange, type OnNodesChange} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import BuildingsPanel from './components/BuildingsPanel';
import ControlPanel from './components/ControlPanel';
import { MexNode } from './nodes/MexNode';
import { SolarNode } from './nodes/SolarNode';
import { type Node } from '@xyflow/react';
import OverdriveBg from './nodes/OverdriveBg';
const initialNodes = [
  { id: 'n1', type:'mexNode', position: { x: 0, y: 0 }, data: { label: 'mex', connected:false, od:0} },
  { id: 'n2', type: 'mexNode', position: { x: 300, y: 0 }, data: { label: 'mex', connected:false, od:0 } },
  { id: 'n3', type: 'energy', position: { x: 200, y: 300 }, data: { label: 'solar', connected:false, od:undefined, energy:2} },
  // { id: 'bg-n1', type: 'bg', position: { x: 0, y: 0 }, data: { label: 'bg', connected:false, od:undefined, energy:2}, zIndex: -1 },
];


// import { useSimulateOverdrive } from './overdrive';
// interface Node {
//   id: string;
//   type: string;
//   position: { x: number; y: number };
//   data: object;
// }




 

export const nodeTypes = {
  mexNode: MexNode,
  energy: SolarNode,
  bg: OverdriveBg
}



export function Flow() {
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const { screenToFlowPosition } = useReactFlow();
  const onNodesChange:OnNodesChange = useCallback((changes:NodeChange[]) =>{
    return setNodes((nodesSnapshot) => {
      return applyNodeChanges(changes, nodesSnapshot)
    })
  },[]);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    const raw = event.dataTransfer.getData('application/reactflow');
    if (!raw) return;
    let payload: { type: string } | null = null;
    try { payload = JSON.parse(raw); } catch {}
    if (!payload?.type) return;

    const position = screenToFlowPosition({ x: event.clientX, y: event.clientY });
    const type = payload.type;

    const id = `${type}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    const defaultData = type === 'mexNode'
      ? { label: 'mex', connected: false, od: 0 }
      : type === 'energy'
        ? { label: 'solar', connected: false, od: undefined, energy: 2 }
        : { label: type };

    const newNode = {
      id,
      type,
      position,
      data: defaultData,
    } as unknown as Node;

    setNodes((prev) => prev.concat(newNode));
  }, [screenToFlowPosition, setNodes]);

  return (

    <div style={{ width: '100vw', height: '100vh' }} className='bg-neutral-900 text-white'>
 
      <ReactFlow
        nodes={nodes}

        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onDragOver={onDragOver}
        onDrop={onDrop}
        panOnDrag={false}
        selectionOnDrag={false}
        fitView
      >
        <BuildingsPanel />
        <ControlPanel />
        </ReactFlow>
        

    </div>
    

  );
}

export default function App() {
  return (
    <div className="App">
      <ReactFlowProvider>
      <Flow />
      </ReactFlowProvider>
    </div>
  );
}
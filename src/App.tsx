import { useState, useCallback, useEffect } from 'react';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge, Controls, useReactFlow, ReactFlowProvider, type NodeChange, type OnNodesChange } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import BuildingsPanel from './components/BuildingsPanel';
import ControlPanel from './components/ControlPanel';
import { MexNode } from './nodes/MexNode';
import { SolarNode } from './nodes/SolarNode';
import { type Node } from '@xyflow/react';
const initialNodes = [
  { id: 'n1', type:'mexNode', position: { x: 0, y: 0 }, data: { label: 'mex', connected:false, od:0 } },
  { id: 'n2', type: 'mexNode', position: { x: 300, y: 0 }, data: { label: 'mex', connected:false, od:0 } },
  { id: 'n3', type: 'energy', position: { x: 200, y: 300 }, data: { label: 'solar', connected:false, od:undefined, energy:2} },
];

import { useSimulateOverdrive } from './overdrive';
// interface Node {
//   id: string;
//   type: string;
//   position: { x: number; y: number };
//   data: object;
// }




 

const nodeTypes = {
  mexNode: MexNode,
  energy: SolarNode
}



export function Flow() {
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const onNodesChange:OnNodesChange = useCallback((changes:NodeChange[]) =>{
    return setNodes((nodesSnapshot) => {
      return applyNodeChanges(changes, nodesSnapshot)
    })
  },[]);
  
  


  




  return (

    <div style={{ width: '100vw', height: '100vh' }} className='bg-neutral-900 text-white'>
 
      <ReactFlow
        nodes={nodes}

        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}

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
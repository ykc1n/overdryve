//import { Handle, Position } from "@xyflow/react";

export function SolarNode(props:{data: {connected: boolean}}) {
return (
    <div className={`border-yellow-500/50 rounded-full aspect-square p-12 ${!props.data.connected ? 'border-dashed border-2' : ' '}`}>

    

    
    <div className="border-neutral-600 bg-neutral-800 min-w-18 min-h-18 p-8 flex items-center justify-center aspect-square rounded-sm border-2">
       
      {/* <h1 className="text-center">solar</h1> */}
        <h1 className="text-center text-yellow-400">+ 2</h1>
        
        {/* <Handle type="target" position={Position.Top} />
        <Handle type="source" position={Position.Bottom} /> */}
    </div>
    
    </div>
)
}
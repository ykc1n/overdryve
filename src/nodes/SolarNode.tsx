import { Handle, Position } from "@xyflow/react";

export function SolarNode(props) {
return (
    <div className="bg-[#8c7b29] rounded-lg p-8">

    
    <div className="border-neutral-600 bg-neutral-800 p-8 rounded-sm border-2">
        <h1 className="text-center">solar</h1>
        <h1 className="text-center text-yellow-400">+ 2</h1>
        {/* <Handle type="target" position={Position.Top} />
        <Handle type="source" position={Position.Bottom} /> */}
    </div>
    </div>
)
}
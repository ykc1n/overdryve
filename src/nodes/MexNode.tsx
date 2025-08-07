import { Handle, Panel, Position } from "@xyflow/react";
import { useState } from "react";

export interface mexProps {
    isConnected: boolean;
}

function roundToTwo(num: number) {
    return Math.round((num) * 100) / 100;
}

export function MexNode(mexProps) {
    const connected = mexProps.data.connected;
    const base_extraction = 2;
    const overdrive_multiplier = Math.sqrt(mexProps.data.od) /  4;
    const od_metal = base_extraction * overdrive_multiplier;
    const totalExtraction = base_extraction + od_metal;


    //const [connected, setConnected] = useState(false);
;
    return (
        <div className={`border-neutral-600 ${!connected ? "bg-[#8c7b29]" : "bg-[#8c7b29]"} p-8 -z-10 rounded-full`}>
        <div className=" border-neutral-600 bg-neutral-800 p-2  border-2 z-10 jusify-center content-center aspect-square rounded-full">
            <h1 className="text-center text-green-500 text-2xl">{roundToTwo(totalExtraction)}</h1>
            <div className="flex jusify-center content-center">
                
            
          
                    <h1 className="text-center text-neutral-400 m-1">{roundToTwo(base_extraction)}</h1>
                    {/* <input min=".1" max="999" type="number" value={2} className="max-w-fit" onChange={()=>{}}/> */}
            
            
           
                
            
            <h1 className="text-center text-blue-400 m-1"> {`+ ${roundToTwo(od_metal)}`}</h1>
            
                 
            
           
            </div>
            <h1 className="text-center text-red-500 m-1"> {`- ${roundToTwo(mexProps.data.od)}`} </h1>
            {/* <Handle type="target" position={Position.Top} />
            <Handle type="source" position={Position.Bottom}/> */}
        
        </div>
        </div>
    )
}
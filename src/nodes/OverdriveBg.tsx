


import type { NodeTypes } from "@xyflow/react";
import { nodeTypes } from "../App";
export default function OverdriveBg(props: {data: {node: string}}) {
    console.log(props.data.node)

    
    const nodekey = props.data.node as keyof NodeTypes;
    //@ts-expect-error beast mode
    const node:keyof NodeTypes = nodeTypes[nodekey];

    //const node = props.data.node();
return(
    <>
    <div className="bg-yellow-200 rounded-full ">
        <div className="invisible">
       {//@ts-expect-error beast mode
       node({id: 'lolol', type:'mexNode', position: { x: 0, y: 0 }, data: { label: 'mex', connected:false, od:0}})}
       </div>
    </div>
        {/* <MexNode mexProps={{ id: 'lolol', type:'mexNode', position: { x: 0, y: 0 }, data: { label: 'mex', connected:false, od:0} }} /> */}
    </>
)
}
import { MexNode } from "./MexNode";
import { nodeTypes } from "../App";
export default function OverdriveBg(props) {
    //console.log(props.data.node)
    const node = nodeTypes[props.data.node];
    //const node = props.data.node();
return(
    <>
    <div className="bg-yellow-200 rounded-full ">
        <div className="invisible">
       {node({id: 'lolol', type:'mexNode', position: { x: 0, y: 0 }, data: { label: 'mex', connected:false, od:0}})}
       </div>
    </div>
        {/* <MexNode mexProps={{ id: 'lolol', type:'mexNode', position: { x: 0, y: 0 }, data: { label: 'mex', connected:false, od:0} }} /> */}
    </>
)
}
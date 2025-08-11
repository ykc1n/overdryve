import { Panel } from "@xyflow/react"
import { useSimulateOverdrive } from "../overdrive"
import { useState } from "react";

export default function ControlPanel() {
    const {simulate, removeBgNodes} = useSimulateOverdrive();
    const [mode, setMode] = useState("edit");


    return (
        <Panel position="top-left">
            <div className=" p-4 rounded text-2xl ">
                <button className={`p-2 m-2  ${mode=="sim" ? "bg-neutral-950 " : "bg-neutral-900"} rounded transition-all duration-300 hover:bg-neutral-700`} onClick={()=>{
                    if(mode=="sim"){
                        return;
                    }
                    simulate() 
                    setMode("sim")
                    }}>{mode=="sim" ? "Sim mode" : "Simulate"}</button>

                <button className={`p-2 m-2 ${mode=="edit" ? "bg-neutral-950 " : "bg-neutral-900"} rounded transition-all duration-300 hover:bg-neutral-700`} onClick={()=>{removeBgNodes(); setMode("edit")}}>{mode=="edit" ?"Edit mode" : "Edit"}</button>
            </div>
        </Panel>
    )
}
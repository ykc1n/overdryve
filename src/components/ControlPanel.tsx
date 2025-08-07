import { Panel } from "@xyflow/react"
import { useSimulateOverdrive } from "../overdrive"

export default function ControlPanel() {
    const {simulate} = useSimulateOverdrive();


    return (
        <Panel position="top-left">
            <div className=" p-4 rounded text-2xl ">
                <button className="p-2 m-2 bg-neutral-800 rounded text-yellow-200" onClick={simulate}>Simulate</button>

                <button className="p-2 m-2 bg-neutral-800 rounded">Place</button>
            </div>
        </Panel>
    )
}
import { Handle, Panel, Position } from "@xyflow/react";
import { useState, useEffect } from "react";

export interface mexProps {
    isConnected: boolean;
}

function roundToTwo(num: number) {
    return Math.round((num) * 100) / 100;
}

export function MexNode(mexProps) {
    //console.log(mexProps);
    const connected = mexProps.data.connected;
    const base_extraction = 2;
    const overdrive_multiplier = Math.sqrt(mexProps.data.od) /  4;
    const od_metal = base_extraction * overdrive_multiplier;
    const totalExtraction = base_extraction + od_metal;
    
    const [flash, setFlash] = useState(false);
    
    useEffect(() => {
        setFlash(true);
        const timer = setTimeout(() => setFlash(false), 300);
        return () => clearTimeout(timer);
    }, [mexProps.data.od]);

    return (
        <div className={`border-yellow-500/50 ${!connected ? 'border-2 border-dashed' : ' '} -z-10 rounded-full w-40 h-40 flex items-center justify-center`}>
            <div id="inner-content" className="border-neutral-600 bg-neutral-800 border-2 z-10 flex flex-col items-center justify-center w-32 h-32 aspect-square rounded-full overflow-hidden min-w-32 max-w-32">
                <h1 className={`text-center text-green-500 text-lg font-bold leading-tight transition-all duration-300 ${flash ? 'scale-110 text-green-300' : 'scale-100'}`}>{roundToTwo(totalExtraction)}</h1>
                <div className="flex justify-center items-center text-xs">
                    <h1 className="text-center text-neutral-400 m-0.5">{roundToTwo(base_extraction)}</h1>
                    <h1 className={`text-center text-blue-400 m-0.5 transition-all duration-300 ${flash ? 'text-blue-300' : ''}`}>{`+${roundToTwo(od_metal)}`}</h1>
                </div>
                <h1 className={`text-center text-red-500 m-0.5 text-xs transition-all duration-300 ${flash ? 'text-red-400' : ''}`}>{`-${roundToTwo(mexProps.data.od)}`}</h1>
            </div>
        </div>
    )
}
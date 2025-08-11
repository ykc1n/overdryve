import { Panel } from '@xyflow/react'

function onDragStart(event: React.DragEvent, type: string) {
  const payload = JSON.stringify({ type });
  event.dataTransfer.setData('application/reactflow', payload);
  event.dataTransfer.effectAllowed = 'move';
}

export default function BuildingsPanel() {
  return (
    <>
      <Panel position="top-center">
        <div className="flex gap-2 bg-neutral-800/60 p-2 rounded-lg">
          <div
            className="bg-neutral-600 p-2 rounded-lg text-lg font-semibold hover:bg-neutral-400 transition-colors duration-300 cursor-grab active:cursor-grabbing"
            draggable
            onDragStart={(e) => onDragStart(e, 'mexNode')}
            title="drag a mex node"
          >
            mex
          </div>
          <div
            className="bg-yellow-700 p-2 rounded-lg text-lg font-semibold hover:bg-yellow-600 transition-colors duration-300 cursor-grab active:cursor-grabbing"
            draggable
            onDragStart={(e) => onDragStart(e, 'energy')}
            title="drag a solar node"
          >
            solar
          </div>
        </div>
      </Panel>
    </>
  )
}
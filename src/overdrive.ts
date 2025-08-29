import { useReactFlow } from "@xyflow/react";
import { type Node } from "@xyflow/react";
export function useSimulateOverdrive() {
  const { getNodes, getIntersectingNodes, setNodes, addNodes } = useReactFlow();
  const nodes = getNodes();

  return {
    simulate: () => { buildOverdriveGrids(nodes.filter(node => node.type != "bg"), getIntersectingNodes, setNodes, addNodes) },
    removeBgNodes: () => { removeBgNodes(nodes, setNodes) }
  }

}

type Grid = {
  name: string;
  energy: number;
  nodes: Node[];
}




function buildOverdriveGrids(nodes: Node[], getIntersectingNodes: (node: Node) => Node[], setNodes: (nodes: Node[]) => void, addNodes: (nodes: Node[]) => void) {
  const od_grids: Grid[] = []
  console.log(nodes)
  const nodes_visited = new Map(nodes.map(node => { return [node.id, false] }));
  let grid_id = 0;
  nodes.forEach((node) => {
    if (nodes_visited.get(node.id)) return;
    const cur_grid: Grid = {
      name: `Grid ${grid_id}`,
      energy: 0,
      nodes: []
    }
    grid_id++;
    const queue = [node];


    for (const curNode of queue) {
      //queue.pop()

      nodes_visited.set(curNode.id, true);
      cur_grid.nodes.push(curNode);
      const intersections = getIntersectingNodes(curNode)//.filter(node => !nodes_visited.get(node.id));
      console.log(`Intersections with ${curNode.id}`, intersections);
      //console.log({curNode, intersections});
      intersections.forEach((intersection) => {
        if (nodes_visited.get(intersection.id)) return;
        nodes_visited.set(intersection.id, true);
        queue.push(intersection);
      })
      
      //queue.shift()
    }
    od_grids.push(cur_grid);

  })
  console.log("OD Grids:", od_grids);
  calculateOverdrive(od_grids, setNodes);
  addBgNodes(nodes, addNodes);
}


function calculateOverdrive(grids: Grid[], setNodes: (nodes: Node[]) => void) {
  const total_energy = grids.reduce((e, grid) => {
    grid.energy = grid.nodes
      .filter((node) => node.type == "energy")
      .reduce((acc, node) => {
        console.log("Node:", node);
        const energy = node.data.energy || 0;
        //@ts-expect-error hello based departpent???
        return acc + energy;
      }, 0)

    return e + grid.energy;
  }, 0);
  const changed_nodes = grids.map(grid => grid.nodes.map(node => {
    let od = grid.energy / grid.nodes.filter(node => node.type != "energy").length;
    console.log(`grid energy: ${grid.energy}, total energy: ${total_energy}, od: ${od}`);
    return { ...node, data: { ...node.data, od: od, connected: true }, selectable: false, deletable: false, draggable: false }
  }))
    .reduce((acc, nodes) => acc.concat(nodes), [])
  //.map(node => {return {...node, data:{od: 2}}})
  console.log("Changed Nodes:", changed_nodes);
  setNodes(changed_nodes);
}


function removeBgNodes(nodes: Node[], setNodes: (nodes: Node[]) => void) {
  const new_nodes = nodes.filter(node => node.type != "bg")
    .map(node => {
      return { ...node, data: { ...node.data, connected: false }, selectable: true, deletable: true, draggable: true }
    });
  console.log("Removing BG Nodes:", new_nodes);
  setNodes(new_nodes);
}

function addBgNodes(nodes: Node[], addNodes: (nodes: Node[]) => void) {
  const bg_nodes = []
  for (const node of nodes) {
    if (node.type == "bg") continue;
    const nodetype = node.type ?? "mexNode";
    const bg_node = {
      id: `bg-${node.id}`,
      type: "bg",
      position: node.position,
      data: { label: "bg", connected: false, od: undefined, energy: 2, node: nodetype },
      draggable: false,
      selectable: false,
      deletable: false,
      zIndex: -1
    }
    bg_nodes.push(bg_node);


  }
  addNodes(bg_nodes);
}


//THE GRID JUST SETS A CAP ON HOW MUCH OD CAN BE SPENT
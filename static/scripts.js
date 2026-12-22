//Canvas Setup
const canvas = typeof document === 'undefined' ? null : document.getElementById('graph-canvas'); //check that the canvas actually exists
const ctx = canvas?.getContext('2d');

//Graph state for browser
const graphState = {
  nodes: [],
  edges: [],
  startId: null,
  targetId: null,
};

// Node & Edge drawing styles
const nodeRadius = 20;
const edgeThickness = 3;
const nodeColor = '#4a9eff';
const startColor = '#4ade80';
const endColor = '#f87171';
const edgeColor = '#6b7280';

// State Management
let mode = 'node'; // 'node' or 'edge'
let nextNodeId = 1
let edgeStart = null;
let edgeEnd = null;

//initialize event listeners
function init() {
    canvas.addEventListener("click", handleMouseClick);

    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointercancel", handlePointerCancel);

    document.getElementById('mode-node').addEventListener('click', setModeNode);
    document.getElementById('mode-edge').addEventListener('click', setModeEdge)
}

//Mouse functions
function handleMouseClick(event){
    //get current position of mouse
    const { x, y } = getMouseCoords(event);

    //Based on state [node || edge], manipulate canvas & update

    if (mode === 'node'){
        //Check if a node was clicked on --> will resolve to undefined if no node was found 
        const clickedOnNode = findNodeAt(x,y)
        if (clickedOnNode){
            updateNodeState(clickedOnNode, graphState)
        }
        else{
            addNode(x, y);
        }
    }

}

export function getMouseCoords(event, rect = canvas.getBoundingClientRect()){
    return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
    }
}

    //Mouse Drag
function handlePointerDown(event) {

    if (mode !== 'edge') return;

    const { x, y } = getMouseCoords(event);

    // Check whether the user started dragging on a node
    const clickedNode = findNodeAt(x, y);

    if (!clickedNode) return;

    // Remember the starting node
    edgeStart = clickedNode;

    // Keep receiving pointer events even outside the canvas
    canvas.setPointerCapture(event.pointerId);
}

function handlePointerUp(event) {

    if (mode !== 'edge') return;
    if (!edgeStart) return;

    const { x, y } = getMouseCoords(event);

    // Find the destination node
    const clickedNode = findNodeAt(x, y);

    if (clickedNode) {
        addEdge(edgeStart, clickedNode);
    }

    // Reset the interaction
    edgeStart = null;
}

function handlePointerCancel() {
    edgeStart = null;
}

function setModeNode() {
    mode = 'node';
    document.getElementById('mode-node').classList.add('active');
    document.getElementById('mode-edge').classList.remove('active');
    edgeStart = null;
}

function setModeEdge() {
    mode = 'edge';
    document.getElementById('mode-edge').classList.add('active');
    document.getElementById('mode-node').classList.remove('active');
    edgeStart = null;
}

// ----- Node Operations -----

// Finds the first node in the graph that is located at or within a certain distance (nodeRadius) from a given point (x, y)
export function findNodeAt(x, y, nodes = graphState.nodes) {
    return nodes.find(node => {
        // Check if distance between node and point (x, y) is within nodeRadius
        return Math.hypot(node.x - x, node.y - y) <= nodeRadius;
    });
}

export function addNode(x, y, state = graphState) {
    const node = {
        node_id: nextNodeId++,
        x,
        y,
        isStart: false,
        isEnd: false,
    };
    state.nodes.push(node);
    return node;
}

export function addEdge(nodeA, nodeB, state = graphState) {

    // Prevent self-loops
    if (nodeA.node_id === nodeB.node_id) {
        return null;
    }

    // Prevent duplicate edges
    const edgeExists = state.edges.some(edge =>
        (edge.from === nodeA.node_id && edge.to === nodeB.node_id) ||
        (edge.from === nodeB.node_id && edge.to === nodeA.node_id)
    );

    if (edgeExists) {
        return null;
    }

    const edge = {
        from: nodeA.node_id,
        to: nodeB.node_id,
        weight: 1
    };

    state.edges.push(edge);

    return edge;
}

export function updateNodeState(clickedOnNode, graphState){
    const nodes = graphState.nodes
    //manipulate node --> set as start, target, or neither
            // Cycle: normal -> start -> end -> normal
            
    if (!clickedOnNode.isStart && !clickedOnNode.isEnd) {
        //All other nodes should have isStart set to False
        nodes.forEach(node => { node.isStart = false; });

        clickedOnNode.isStart = true;
        graphState.startId = clickedOnNode.node_id

    } else if (clickedOnNode.isStart) {
        //All other nodes should have isEnd set to False
        clickedOnNode.isStart = false;
        nodes.forEach(node => { node.isEnd = false; });

        clickedOnNode.isEnd = true;

        graphState.startId =  null
        graphState.targetId = clickedOnNode.node_id

    } else {
        clickedOnNode.isEnd = false;
        graphState.targetId = null

    }
}


//------ Draw functions -----

if (canvas) {
    init();
}

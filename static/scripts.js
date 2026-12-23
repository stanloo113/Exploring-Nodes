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
let edgePointer = null;

//initialize event listeners
function init() {
    canvas.addEventListener("click", handleMouseClick);

    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointercancel", handlePointerCancel);

    document.getElementById('mode-node').addEventListener('click', setModeNode);
    document.getElementById('mode-edge').addEventListener('click', setModeEdge)

    // Don't pass the click event as clearGraph's optional state argument.
    document.getElementById('clear-canvas').addEventListener('click', () => clearGraph());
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
    // The canvas is responsive, so its displayed size may differ from its
    // drawing-buffer size. Convert pointer coordinates into canvas pixels.
    const displayWidth = canvas?.clientWidth || rect.width || canvas?.width || 1;
    const displayHeight = canvas?.clientHeight || rect.height || canvas?.height || 1;
    const borderLeft = canvas?.clientLeft || 0;
    const borderTop = canvas?.clientTop || 0;

    return {
        x: (event.clientX - rect.left - borderLeft) * (canvas?.width || displayWidth) / displayWidth,
        y: (event.clientY - rect.top - borderTop) * (canvas?.height || displayHeight) / displayHeight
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
    edgePointer = { x, y };

    // Keep receiving pointer events even outside the canvas
    canvas.setPointerCapture(event.pointerId);
}

function handlePointerMove(event) {
    if (mode !== 'edge' || !edgeStart) return;

    edgePointer = getMouseCoords(event);
    drawGraph();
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
    edgePointer = null;
    drawGraph();
}

function handlePointerCancel() {
    edgeStart = null;
    edgePointer = null;
    drawGraph();
}

function setModeNode() {
    mode = 'node';
    document.getElementById('mode-node').classList.add('active');
    document.getElementById('mode-edge').classList.remove('active');
    edgeStart = null;
    edgePointer = null;
    drawGraph();
}

function setModeEdge() {
    mode = 'edge';
    document.getElementById('mode-edge').classList.add('active');
    document.getElementById('mode-node').classList.remove('active');
    edgeStart = null;
    edgePointer = null;
    drawGraph();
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
    redrawIfVisibleGraph(state);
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
    redrawIfVisibleGraph(state);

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

    redrawIfVisibleGraph(graphState);
}

export function clearGraph(state = graphState) {

    // Clear all nodes and edges
    state.nodes = [];
    state.edges = [];

    // Reset start and target node references
    state.startId = null;
    state.targetId = null;

    // Reset node ID counter (optional)
    nextNodeId = 1;

    edgeStart = null;
    edgePointer = null;

    // Redraw empty canvas
    redrawIfVisibleGraph(state);
}

//------ Draw functions -----
function drawNode(node){
    if (node.isStart) {
        drawStartEndNode(node, 'start');
    } else if (node.isEnd) {
        drawStartEndNode(node, 'end');
    } else {
        ctx.beginPath();
        ctx.fillStyle = nodeColor;

        ctx.arc(
            node.x,
            node.y,
            nodeRadius,
            0,
            Math.PI * 2
        );

        ctx.fill();
        ctx.closePath();
    }

    // Draw node ID
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(node.node_id, node.x, node.y);

}


function drawEdge(edge) {

    const nodeA = graphState.nodes.find(
        node => node.node_id === edge.from
    );

    const nodeB = graphState.nodes.find(
        node => node.node_id === edge.to
    );

    if (!nodeA || !nodeB) return;

    ctx.beginPath();

    ctx.strokeStyle = edgeColor;
    ctx.lineWidth = edgeThickness;

    ctx.moveTo(nodeA.x, nodeA.y);
    ctx.lineTo(nodeB.x, nodeB.y);

    ctx.stroke();
    ctx.closePath();
}

function drawEdgePreview() {
    if (!edgeStart || !edgePointer || !ctx) return;

    ctx.beginPath();
    ctx.strokeStyle = '#00d9ff';
    ctx.lineWidth = edgeThickness + 1;
    ctx.setLineDash([7, 5]);
    ctx.moveTo(edgeStart.x, edgeStart.y);
    ctx.lineTo(edgePointer.x, edgePointer.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.closePath();

    ctx.beginPath();
    ctx.fillStyle = '#00d9ff';
    ctx.arc(edgePointer.x, edgePointer.y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.closePath();
}

function drawStartEndNode(node, startOrEnd) {
    ctx.beginPath();

    ctx.fillStyle = startOrEnd === 'start' ? startColor : endColor;

    ctx.arc(
        node.x,
        node.y,
        nodeRadius,
        0,
        Math.PI * 2
    );

    ctx.fill();
    ctx.closePath();
}

function drawGraph() {
    if (!canvas || !ctx) return;

    // Clear previous drawing
    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    // Draw edges first
    graphState.edges.forEach(edge => {
        drawEdge(edge);
    });

    // Show the edge being drawn under the nodes.
    drawEdgePreview();

    // Draw nodes afterward
    graphState.nodes.forEach(node => {
        drawNode(node);
    });
}

function redrawIfVisibleGraph(state) {
    if (state === graphState && canvas && ctx) {
        drawGraph();
    }
}

if (canvas) {
    init();
    drawGraph();
}

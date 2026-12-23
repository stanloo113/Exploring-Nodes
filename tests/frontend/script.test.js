import { describe, expect, it } from "vitest";
import {
  addNode,
  addEdge,
  clearGraph,
  findNodeAt,
  getMouseCoords,
  updateNodeState,
} from "../../static/scripts.js";

describe("getMouseCoords", () => {
  it("converts browser coordinates to canvas-relative coordinates", () => {
    const event = { clientX: 150, clientY: 90 };
    const rect = { left: 50, top: 30 };

    expect(getMouseCoords(event, rect)).toEqual({ x: 100, y: 60 });
  });
});

describe("findNodeAt", () => {
  const nodes = [
    { id: 1, x: 100, y: 100 },
    { id: 2, x: 200, y: 150 },
  ];

  it("returns the node when the point is inside its radius", () => {
    expect(findNodeAt(110, 105, nodes)).toBe(nodes[0]);
  });

  it("includes points exactly on the node radius", () => {
    expect(findNodeAt(120, 100, nodes)).toBe(nodes[0]);
  });

  it("returns undefined when the point is outside every node", () => {
    expect(findNodeAt(150, 100, nodes)).toBeUndefined();
  });

  it("returns undefined when there are no nodes", () => {
    expect(findNodeAt(100, 100, [])).toBeUndefined();
  });
});

describe("addNode", () => {
  it("adds a node with the clicked coordinates to the graph", () => {
    const graph = { nodes: [] };

    const addedNode = addNode(125, 80, graph);

    expect(graph.nodes).toHaveLength(1);
    expect(graph.nodes[0]).toBe(addedNode);
    expect(addedNode).toMatchObject({
      x: 125,
      y: 80,
      isStart: false,
      isEnd: false,
    });
    expect(addedNode.node_id).toEqual(expect.any(Number));
  });
});

describe("addEdge", () => {
  it("creates an edge between two nodes and stores it in the graph", () => {
    const state = { nodes: [], edges: [] };
    const firstNode = addNode(40, 50, state);
    const secondNode = addNode(120, 50, state);

    const edge = addEdge(firstNode, secondNode, state);

    expect(edge).toEqual({ from: firstNode.node_id, to: secondNode.node_id, weight: 1 });
    expect(state.edges).toEqual([edge]);
  });

  it("does not create an edge from a node to itself", () => {
    const node = { node_id: 1 };
    const state = { nodes: [node], edges: [] };

    expect(addEdge(node, node, state)).toBeNull();
    expect(state.edges).toEqual([]);
  });

  it("does not create a duplicate edge in either direction", () => {
    const firstNode = { node_id: 1 };
    const secondNode = { node_id: 2 };
    const state = { nodes: [firstNode, secondNode], edges: [] };

    const edge = addEdge(firstNode, secondNode, state);
    const duplicate = addEdge(secondNode, firstNode, state);

    expect(edge).toEqual({ from: firstNode.node_id, to: secondNode.node_id, weight: 1 });
    expect(duplicate).toBeNull();
    expect(state.edges).toEqual([edge]);
  });
});

describe("clearGraph", () => {
  it("removes all nodes and edges and clears the start and target IDs", () => {
    const firstNode = { node_id: 1, x: 40, y: 50, isStart: true };
    const secondNode = { node_id: 2, x: 120, y: 50, isEnd: true };
    const graph = {
      nodes: [firstNode, secondNode],
      edges: [{ from: firstNode.node_id, to: secondNode.node_id, weight: 1 }],
      startId: firstNode.node_id,
      targetId: secondNode.node_id,
    };

    clearGraph(graph);

    expect(graph).toEqual({
      nodes: [],
      edges: [],
      startId: null,
      targetId: null,
    });
  });

  it("resets node IDs after clearing the graph", () => {
    const graph = { nodes: [], edges: [], startId: null, targetId: null };
    addNode(40, 50, graph);

    clearGraph(graph);
    const newNode = addNode(80, 90, graph);

    expect(newNode.node_id).toBe(1);
  });
});


describe("updateNodeState", () => {
  it("cycles a node from normal to start to end to normal", () => {
    const node = { node_id: 1, isStart: false, isEnd: false };
    const graph = { nodes: [node], startId: null, targetId: null };

    updateNodeState(node, graph);
    expect(node).toMatchObject({ isStart: true, isEnd: false });
    expect(graph.startId).toBe(node.node_id);
    expect(graph.targetId).toBeNull();

    updateNodeState(node, graph);
    expect(node).toMatchObject({ isStart: false, isEnd: true });
    expect(graph.startId).toBeNull();
    expect(graph.targetId).toBe(node.node_id);

    updateNodeState(node, graph);
    expect(node).toMatchObject({ isStart: false, isEnd: false });
    expect(graph.targetId).toBeNull();
  });

  it("clears the previous start node when another node becomes start", () => {
    const previousStart = { node_id: 1, isStart: true, isEnd: false };
    const nextStart = { node_id: 2, isStart: false, isEnd: false };
    const graph = {
      nodes: [previousStart, nextStart],
      startId: previousStart.node_id,
      targetId: null,
    };

    updateNodeState(nextStart, graph);

    expect(previousStart.isStart).toBe(false);
    expect(nextStart.isStart).toBe(true);
    expect(graph.startId).toBe(nextStart.node_id);
    expect(graph.nodes.filter((node) => node.isStart)).toHaveLength(1);
  });
});


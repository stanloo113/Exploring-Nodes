# Pathfinding functions for weighted, undirected graphs

from collections import deque
from app.models import GraphData, NodeID

#breadth first search
#return a dict of the path & visited (in order)
    #visited nodes are needed to calculate total # of nodes explored & update graph to show all nodes explored
    #having visited nodes be returned in order of which they are explored will be useful for implementing a step by step visualization
def bfs(graph: GraphData,start: NodeID,target: NodeID,) -> dict  | None :

    #Build an adjacency list: node ID -> neighboring node IDs
    #This will allows to know all of the neighbors for a given node; useful when taking a step in the bfs algorithm
    neighbors = build_neighbors_list(graph)

    #check that start & target are both in the graph -> neighbors is keyed by NodeIDs ~ start & target are both NodeIDs
    if start not in neighbors or target not in neighbors:
        return None

    queue = deque([start])
    parent_links : dict[NodeID, NodeID | None]  = {start : None} #traces the path of previously visited nodes by parent node links; updates at each step of the bfs algorithm
    visited_order: list[NodeID] = []
    while queue:
        current = queue.popleft()
        visited_order.append(current)

        if current == target:
            #reconstruct path & return
            return {
                "path" : reconstruct_path(parent_links, target), 
                "visited" : visited_order
            }

        for neighbor in neighbors[current]:
            if neighbor not in parent_links:
                parent_links[neighbor] = current
                queue.append(neighbor)

    return {
        "path": None,
        "visited": visited_order,
    }


#------ Helper Functions -----

#builds an adjacency list of every node and its neighboring nodes (nodes that have edges connecting to a given node)
def build_neighbors_list(graph: GraphData) -> dict[NodeID, list[NodeID]]:
    neighbors: dict[NodeID, list[NodeID]] = {
        node.node_id: [] for node in graph.nodes
    }

    for edge in graph.edges:
        neighbors[edge.from_node].append(edge.to_node)
        neighbors[edge.to_node].append(edge.from_node)

    return neighbors

#reconstructs a path from start to target by tracing the parent links (only after a search finds the target node after starting from the start node)
def reconstruct_path(
    parent_links: dict[NodeID, NodeID | None], target: NodeID
) -> list[NodeID]:
    path: list[NodeID] = []
    current = target

    while current is not None:
        path.append(current)
        current = parent_links[current]

    return path[::-1]

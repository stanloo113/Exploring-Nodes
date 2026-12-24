# Unit tests for search algorithms
from app.algorithms import bfs, dfs
from app.models import GraphData

def test_bfs_simple_graph():
    graph_data = GraphData(
        nodes=[
            {"node_id": "A", "x": 0, "y": 0},
            {"node_id": "B", "x": 1, "y": 0},
            {"node_id": "C", "x": 2, "y": 0},
        ],
        edges=[{"from": "A", "to": "B"}, {"from": "B", "to": "C"}],
    )
    assert bfs(graph_data, "A", "C") == {
        "path": ["A", "B", "C"],
        "visited": ["A", "B", "C"],
    }


def test_bfs_no_path():
    graph_data = GraphData(
        nodes=[
            {"node_id": "A", "x": 0, "y": 0},
            {"node_id": "B", "x": 1, "y": 0},
        ],
        edges=[],  # No edges → no connection
    )
    assert bfs(graph_data, "A", "B") == {
        "path": None,
        "visited": ["A"],
    }


def test_bfs_not_real_start_node():
    graph_data = GraphData(
        nodes=[
            {"node_id": "A", "x": 0, "y": 0},
            {"node_id": "B", "x": 1, "y": 0},
        ],
        edges=[],  # No edges → no connection
    )
    assert bfs(graph_data, "C", "A") is None

def test_bfs_not_real_end_node():
    graph_data = GraphData(
        nodes=[
            {"node_id": "A", "x": 0, "y": 0},
            {"node_id": "B", "x": 1, "y": 0},
        ],
        edges=[],  # No edges → no connection
    )
    assert bfs(graph_data, "A", "C") is None


def test_dfs_follows_stack_order_and_reconstructs_path():
    graph_data = GraphData(
        nodes=[
            {"node_id": "A", "x": 0, "y": 0},
            {"node_id": "B", "x": 1, "y": 0},
            {"node_id": "C", "x": 1, "y": 1},
            {"node_id": "D", "x": 2, "y": 0},
        ],
        edges=[
            {"from": "A", "to": "B"},
            {"from": "A", "to": "C"},
            {"from": "B", "to": "D"},
            {"from": "C", "to": "D"},
        ],
    )

    assert dfs(graph_data, "A", "D") == {
        "path": ["A", "C", "D"],
        "visited": ["A", "C", "D"],
    }


def test_dfs_unreachable_target_returns_explored_nodes():
    graph_data = GraphData(
        nodes=[
            {"node_id": "A", "x": 0, "y": 0},
            {"node_id": "B", "x": 1, "y": 0},
            {"node_id": "C", "x": 2, "y": 0},
        ],
        edges=[{"from": "A", "to": "B"}],
    )

    assert dfs(graph_data, "A", "C") == {
        "path": None,
        "visited": ["A", "B"],
    }


def test_dfs_missing_start_or_target_returns_none():
    graph_data = GraphData(
        nodes=[
            {"node_id": "A", "x": 0, "y": 0},
            {"node_id": "B", "x": 1, "y": 0},
        ],
        edges=[],
    )

    assert dfs(graph_data, "C", "A") is None
    assert dfs(graph_data, "A", "C") is None

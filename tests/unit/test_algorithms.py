# Unit tests for search algorithms
from app.algorithms import bfs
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
    assert bfs(graph_data, "A", "C") == ["A", "B", "C"]


def test_bfs_no_path():
    graph_data = GraphData(
        nodes=[
            {"node_id": "A", "x": 0, "y": 0},
            {"node_id": "B", "x": 1, "y": 0},
        ],
        edges=[],  # No edges → no connection
    )
    assert bfs(graph_data, "A", "B") is None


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
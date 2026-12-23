# Exploring Nodes

An interactive graph visualizer and pathfinding project inspired by Veritasium's [“Google Maps is Unreasonably Fast. Let Me Explain”](https://youtu.be/kS-CGkiPetQ).

The project currently combines a browser canvas for building small graphs with a FastAPI backend that provides breadth-first search (BFS). The goal is to make graph search easier to explore and understand.

## Current features

- Add nodes to a canvas and mark start and end nodes by clicking them.
- Connect nodes by dragging between them in edge mode. Edges are undirected and currently have a default weight of 1.
- Clear the graph and start over.
- Run BFS through the `POST /api/search` backend endpoint. The response includes the path and the order in which nodes were visited.

The browser UI does not yet call the search endpoint. The “Find Path,” “Random Graph,” and metrics controls are present in the interface, but are not wired up yet.

## Run locally

Python 3 and Node.js are needed to run the backend and frontend tests.

1. Create and activate a virtual environment, then install the Python dependencies:

   ```bash
   python -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
   ```

2. Start the app from the repository root:

   ```bash
   uvicorn app.main:app --reload
   ```

3. Open [http://127.0.0.1:8000](http://127.0.0.1:8000) to use the canvas. FastAPI's interactive API docs are at [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).

The canvas is served as static files by FastAPI. There is no separate frontend build step.

## Search API

Send a graph and start and target node IDs to `POST /api/search`:

```json
{
  "graph": {
    "nodes": [
      { "node_id": "A", "x": 0, "y": 0 },
      { "node_id": "B", "x": 100, "y": 0 },
      { "node_id": "C", "x": 200, "y": 0 }
    ],
    "edges": [
      { "from": "A", "to": "B", "weight": 1 },
      { "from": "B", "to": "C", "weight": 1 }
    ]
  },
  "start": "A",
  "target": "C"
}
```

A successful search returns `path` and `visitedNodes`. If the target is unreachable, `path` is `null` and `visitedNodes` is an empty array. BFS treats edges as unweighted, so the supplied edge weights do not affect the result.

## Tests

Run the Python tests with:

```bash
python -m pytest
```

Install the JavaScript test dependency and run the frontend tests with:

```bash
npm install
npm test
```

## Planned work

- Connect the canvas controls to the BFS endpoint and show the path and visited nodes in the visualization.
- Add DFS, then weighted algorithms such as Dijkstra's and A*.
- Add step-by-step playback, speed controls, and useful search metrics.
- Add adjustable edge weights and heuristic options for weighted search.

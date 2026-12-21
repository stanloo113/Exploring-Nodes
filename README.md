# Exploring-Nodes

## Overview / Goal
Inspired by Veritasium's Video: "Google Maps is unreasonably fast. Let me explain" 
- (link: https://youtu.be/kS-CGkiPetQ?si=x_bQ8Q5vkBw3Thw0)

This project will explore the different types of graph search algorithms and will visualize them.

## Planned Features / Implementation Roadmap
1. Multiple Algorithms
    - Phase 1: BFS, DFS
    - Phase 2: Dijkstra, and A-Star 

2. Interactive playground
    - Draw mazes or custom weighted graphs using the UI

3. Heuristic Tuning
    -  Modify the heuristic function (e.g., Manhattan vs Euclidean distance) to see how "guesswork" affects pathfinding.

4. Performance Metrics
    - See exactly how many nodes were visited before finding the solution.

5. Speed Control
    - Adjust visualizer speed to match thought process while watching the algorithms being performed

## Tech Stack
| Component | Technology |
|-----------|------------|
| Backend | FastAPI (Python) |
| Frontend | HTML5 + JavaScript |
| Visualization | Canvas API |
| Deployment | Uvicorn / Gunicorn |

\* Subject to change as [I] learn throughout the implementation process

## Key Algorithms to be Implemented

- BFS (Breadth-First Search): Expands uniformly layer by layer. Best for grids with uniform weights.
- DFS (Depth-First Search): Prioritizes depth over breadth. Often finds paths but not the shortest distance.
- Dijkstra's Algorithm: Finds the absolute shortest path in weighted graphs. Visits every reachable node eventually.
- A* (A-Star): Optimized pathfinding using a heuristic (h). Combines actual cost (g) + estimated remaining cost (h) to prioritize promising nodes.
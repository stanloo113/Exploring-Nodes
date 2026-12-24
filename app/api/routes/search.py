from fastapi import APIRouter

from app.algorithms import bfs, dfs
from app.models import SearchRequest

router = APIRouter(prefix="/api", tags=["search"])

# TODO: update to handle different search type inputs
@router.post("/search")
def search(request: SearchRequest):
    algorithm = {"bfs": bfs, "dfs": dfs}[request.algorithm]
    result = algorithm(request.graph, request.start, request.target)

    if result is None:
        return {"path": None, "visitedNodes": []}

    return {
        "path": result["path"],
        "visitedNodes": result["visited"],
    }

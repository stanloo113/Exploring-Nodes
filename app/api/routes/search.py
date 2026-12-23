from fastapi import APIRouter

from app.algorithms import bfs
from app.models import SearchRequest

router = APIRouter(prefix="/api", tags=["search"])

# TODO: update to handle different search type inputs
@router.post("/search")
def search(request: SearchRequest):
    result = bfs(request.graph, request.start, request.target)

    if result is None:
        return {"path": None, "visitedNodes": []}

    return {
        "path": result["path"],
        "visitedNodes": result["visited"],
    }
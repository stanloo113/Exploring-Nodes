from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from app.algorithms import bfs
from app.models import SearchRequest, SearchResponse

app = FastAPI(title= "Node-exploration")

@app.post("/api/search")
def search(request: SearchRequest):
    path = bfs (request.graph, request.start, request.target)

    return {"path" : path}

app.mount("/", StaticFiles(directory="static", html=True), name="static")
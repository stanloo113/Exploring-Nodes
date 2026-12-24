from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from app.api.routes.search import router as search_router

app = FastAPI(title="Node-exploration")
app.include_router(search_router)
app.mount("/", StaticFiles(directory="static", html=True), name="static")
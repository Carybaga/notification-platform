from fastapi import FastAPI
from app.config import settings

app = FastAPI(title="Notification Platform API")

@app.get("/health")
def health():
    return {"status": "ok", "port": settings.api_port}
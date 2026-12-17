from fastapi import FastAPI
from app.config import settings
from app.api.notifications import router as notifications_router

app = FastAPI(title="Notification Platform API")

app.include_router(notifications_router)

@app.get("/health")
def health():
    return {"status": "ok", "port": settings.api_port}
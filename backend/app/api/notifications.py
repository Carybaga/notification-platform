from fastapi import APIRouter, Depends, Header, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from app.core.db import get_db
from app.services.notification_service import create_notification

router = APIRouter(prefix="/notifications", tags=["notifications"])

class NotificationCreate(BaseModel):
    recipient_id: str
    channel: str
    template_code: str
    payload: dict = {}

@router.post("")
def post_notification(
    body: NotificationCreate,
    idempotency_key: str = Header(..., alias="Idempotency-Key"),
    db: Session = Depends(get_db),
):
    if body.channel not in ("EMAIL", "SMS", "PUSH"):
        raise HTTPException(status_code=400, detail="Invalid channel")

    result = create_notification(
        db=db,
        idempotency_key=idempotency_key,
        recipient_id=body.recipient_id,
        channel=body.channel,
        template_code=body.template_code,
        payload=body.payload,
    )
    return result
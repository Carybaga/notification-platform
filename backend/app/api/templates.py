from typing import Literal
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from app.core.db import get_db
from app.models import Template

router = APIRouter(prefix="/templates", tags=["templates"])


class TemplateCreate(BaseModel):
    channel: Literal["EMAIL", "SMS", "PUSH"]
    code: str = Field(min_length=1, max_length=100)
    body: str = Field(min_length=1)
    subject: str | None = None


def serialize(t):
    return {"id": str(t.id), "channel": t.channel, "code": t.code,
            "body": t.body, "subject": t.subject, "version": t.version, "active": t.is_active}


@router.get("")
def list_templates(db: Session = Depends(get_db)):
    return [serialize(t) for t in db.query(Template).order_by(Template.code).all()]


@router.post("", status_code=201)
def add_template(body: TemplateCreate, db: Session = Depends(get_db)):
    t = Template(**body.model_dump(), version=1, is_active=True)
    db.add(t)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(409, "A template with this code and channel already exists")
    db.refresh(t)
    return serialize(t)

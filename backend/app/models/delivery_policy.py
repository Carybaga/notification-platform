from sqlalchemy import Column, Integer, String, Boolean
from sqlalchemy.dialects.postgresql import UUID
import uuid
from .base import Base

class DeliveryPolicy(Base):
    __tablename__ = "delivery_policies"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    channel = Column(String(20), nullable=False)
    max_retries = Column(Integer, default=3)
    backoff_seconds = Column(Integer, default=60)
    fallback_channel = Column(String(20), nullable=True)
    is_enabled = Column(Boolean, default=True)
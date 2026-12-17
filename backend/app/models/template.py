from sqlalchemy import Column, String, Integer, Boolean, Text, UniqueConstraint
from sqlalchemy.dialects.postgresql import UUID
import uuid
from .base import Base

class Template(Base):
    __tablename__ = "templates"
    __table_args__ = (UniqueConstraint("channel", "code", "version", name="uq_template"),)

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    channel = Column(String(20), nullable=False)
    code = Column(String(100), nullable=False)
    subject = Column(Text, nullable=True)
    body = Column(Text, nullable=False)
    version = Column(Integer, default=1)
    is_active = Column(Boolean, default=True)
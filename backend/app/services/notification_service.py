from sqlalchemy.orm import Session
from app.models.notification import Notification
from app.core.redis import redis_client
from app.models.recipient import Recipient
import uuid

def create_notification(db: Session, idempotency_key: str, recipient_id: str, channel: str, template_code: str, payload: dict):
    cache_key = f"idem:{idempotency_key}"

    # 1. Проверка идемпотентности
    existing_id = redis_client.get(cache_key)
    if existing_id:
        return {"id": existing_id, "status": "DUPLICATE"}

    # 2. Создание записи в БД
    notification = Notification(
        id=uuid.uuid4(),
        idempotency_key=idempotency_key,
        recipient_id=recipient_id,
        channel=channel,
        template_code=template_code,
        payload=payload,
        status="PENDING",
    )
    db.add(notification)
    db.commit()
    db.refresh(notification)

    # 3. Кэшируем ключ идемпотентности
    redis_client.setex(cache_key, 86400, str(notification.id))

    return {"id": str(notification.id), "status": "PENDING"}
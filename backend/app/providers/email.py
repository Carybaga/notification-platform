from .base import NotificationProvider

class EmailProvider(NotificationProvider):
    def send(self, recipient, subject, body):
        print(f"[EMAIL] to={recipient} subject={subject} body={body}")
        return {"status": "SENT", "provider": "mock-email"}

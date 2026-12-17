from .base import NotificationProvider

class PushProvider(NotificationProvider):
    def send(self, recipient, subject, body):
        print(f"[PUSH] to={recipient} body={body}")
        return {"status": "SENT", "provider": "mock-push"}

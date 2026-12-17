from .base import NotificationProvider

class SmsProvider(NotificationProvider):
    def send(self, recipient, subject, body):
        print(f"[SMS] to={recipient} body={body}")
        return {"status": "SENT", "provider": "mock-sms"}

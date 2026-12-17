from .email import EmailProvider
from .sms import SmsProvider
from .push import PushProvider

PROVIDERS = {
    "EMAIL": EmailProvider(),
    "SMS": SmsProvider(),
    "PUSH": PushProvider(),
}

def get_provider(channel: str):
    if channel not in PROVIDERS:
        raise ValueError(f"Unknown channel: {channel}")
    return PROVIDERS[channel]

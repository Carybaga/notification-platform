import time

def send_with_retry(provider, recipient, subject, body, max_retries=3, backoff_seconds=1):
    attempt = 0
    while attempt < max_retries:
        try:
            result = provider.send(recipient, subject, body)
            return {"status": "SENT", "attempts": attempt + 1, "result": result}
        except Exception as e:
            attempt += 1
            if attempt >= max_retries:
                return {"status": "DLQ", "attempts": attempt, "error": str(e)}
            time.sleep(backoff_seconds * (2 ** attempt))
    return {"status": "DLQ", "attempts": attempt}

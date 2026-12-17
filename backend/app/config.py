from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    api_port: int = 8000
    secret_key: str = "change-me"
    database_url: str = "postgresql://notif:notif@localhost:5432/notifications"
    redis_url: str = "redis://localhost:6379/0"

    class Config:
        env_file = ".env"

settings = Settings()
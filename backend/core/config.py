from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    # Token config
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 15
    refresh_token_expire_days: int = 7

    # Database
    database_url: str

    # Storage
    storage_backend: str = "local"
    s3_bucket_name: str = ""

    # AWS
    aws_access_key_id: str = ""
    aws_secret_access_key: str = ""
    aws_region: str = "eu-central-1"

    # Origins & routing
    frontend_origin: str

    # Secrets Manager (absent in local dev)
    secrets_manager_arn: str | None = None

    # Injected by load_secrets_into_env() in prod; read from .env in local dev
    secret_key: str
    admin_username: str
    admin_password: str


settings = Settings()

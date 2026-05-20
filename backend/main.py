from core.secrets import load_secrets_into_env

load_secrets_into_env()

from fastapi import FastAPI

app = FastAPI()

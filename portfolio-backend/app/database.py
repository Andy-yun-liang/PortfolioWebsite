from contextlib import asynccontextmanager
from sqlmodel import create_engine, Session
from fastapi import FastAPI, Request
import os

def env(key: str, default: str | None = None) -> str:
    val = os.getenv(key, default)
    if val is None:
        raise RuntimeError(f"Missing required env var: {key}")
    return val

DB_USER = env("DB_USER", "app")
DB_PASSWORD = env("DB_PASSWORD", "app_password")
DB_HOST = env("DB_HOST", "db")          # <-- IMPORTANT: default to docker service name
DB_PORT = env("DB_PORT", "3306")
DB_NAME = env("DB_NAME", "app_db")

DB_URL = f"mysql+pymysql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.engine = create_engine(DB_URL, echo=True, pool_pre_ping=True)
    yield
    app.state.engine.dispose()

def get_session(request: Request):
    with Session(request.app.state.engine) as session:
        yield session

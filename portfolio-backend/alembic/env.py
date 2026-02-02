from logging.config import fileConfig
from pathlib import Path
import sys
import os

from sqlalchemy import create_engine, pool
from alembic import context
from sqlmodel import SQLModel

# Ensure "app.*" imports work when running alembic from repo root
sys.path.append(str(Path(__file__).resolve().parent.parent))

# Import models so SQLModel.metadata is populated
from app import models  # noqa: F401

# Load .env only for local dev. In Docker, rely on real env vars from compose.
if os.getenv("ENV", "dev") == "dev":
    try:
        from dotenv import load_dotenv
        load_dotenv()
    except Exception:
        pass


from app.database import DB_URL  

config = context.config

if config.config_file_name is not None:
    fileConfig(config.config_file_name)

target_metadata = SQLModel.metadata


def run_migrations_offline() -> None:
    """Run migrations in 'offline' mode."""
    context.configure(
        url=DB_URL,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
        compare_type=True,
    )

    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    """Run migrations in 'online' mode."""
    connectable = create_engine(DB_URL, poolclass=pool.NullPool)

    with connectable.connect() as connection:
        context.configure(
            connection=connection,
            target_metadata=target_metadata,
            compare_type=True,
        )

        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()

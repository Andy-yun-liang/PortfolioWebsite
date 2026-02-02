"""add created_at to contacts

Revision ID: 2f766eb48eaa
Revises: 5df5d1b3b143
Create Date: 2025-12-30 14:59:07.381903
"""

from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = "2f766eb48eaa"
down_revision: Union[str, Sequence[str], None] = "5df5d1b3b143"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        "contacts",
        sa.Column(
            "created_at",
            sa.DateTime(),
            server_default=sa.text("CURRENT_TIMESTAMP"),
            nullable=False,
        ),
    )


def downgrade() -> None:
    op.drop_column("contacts", "created_at")


"""corrected created_at

Revision ID: 7cdf150c876d
Revises: 2f766eb48eaa
Create Date: 2025-12-30 15:14:50.767026

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
import sqlmodel



# revision identifiers, used by Alembic.
revision: str = '7cdf150c876d'
down_revision: Union[str, Sequence[str], None] = '2f766eb48eaa'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass

from sqlmodel import SQLModel, Field 
from typing import Optional
from datetime import datetime
from sqlalchemy import Column, DateTime, func 


class Contact(SQLModel, table = True):
    __tablename__ = "contacts" # pyright: ignore[reportGeneralTypeIssues]

    id: Optional[int] = Field(default = None, primary_key=True)
    firstName: str 
    lastName: str 
    email: str 
    phone: Optional[str] = None 
    message: Optional[str] = None 
    service: Optional[str] = None
    created_at: datetime = Field(
        sa_column=Column(
            DateTime(timezone=True),
            server_default=func.current_timestamp(),
            nullable=False,
        )
    )

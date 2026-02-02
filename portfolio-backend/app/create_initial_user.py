from sqlmodel import SQLModel, Field, create_engine, Session, select
from passlib.context import CryptContext
from dotenv import load_dotenv
import os
import getpass
from typing import Optional

load_dotenv()  # Load DB credentials from environment

class User(SQLModel, table=True):
    __tablename__ = "users"
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str = Field(index=True, unique=True)
    hashed_pass: str

# Hashing setup (matches your app)
pwd_context = CryptContext(
    schemes=["argon2"],
    argon2__time_cost=10,
    deprecated="auto"
)

def hash_password(password: str) -> str:
    return pwd_context.hash(password)

DB_URL = (
    f"mysql+pymysql://{os.environ['DB_USER']}:"
    f"{os.environ['DB_PASSWORD']}@"
    f"{os.environ['DB_HOST']}:{os.environ['DB_PORT']}/"
    f"{os.environ['DB_NAME']}"
)

engine = create_engine(DB_URL)

def main():
    username = input("Enter bootstrap username: ")
    password = getpass.getpass("Enter bootstrap password: ")
    hashed_password = hash_password(password)

    with Session(engine) as session:
        user = User(username=username, hashed_pass=hashed_password)
        session.add(user)
        session.commit()
        session.refresh(user)

    print(f"Bootstrap user '{username}' created successfully.")

if __name__ == "__main__":
    main()


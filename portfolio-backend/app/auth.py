from datetime import datetime, timedelta, timezone
from typing import Optional
from jose import jwt,JWTError
from sqlmodel import Session, select
from fastapi.security import OAuth2PasswordBearer
from fastapi import Cookie, Depends,HTTPException
from passlib.context import CryptContext
from dotenv import load_dotenv
import os
from .models import User
from .database import  get_session


load_dotenv()

pwd_context = CryptContext(schemes=["argon2"],
                           argon2__time_cost=3,
                           deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    user_info_to_encode = data.copy()
    expire = datetime.now(timezone.utc) + (expires_delta or timedelta(minutes=int(os.environ["ACCESS_TOKEN_EXPIRE_MINUTES"])))
    user_info_to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(user_info_to_encode, os.environ["SECRET_KEY"], algorithm=os.environ["ALGORITHM"])
    return encoded_jwt



def authorize_user_cookie(
    session: Session = Depends(get_session),
    access_token: str | None = Cookie(default=None),
):
    if not access_token:
        raise HTTPException(status_code=401, detail="Missing token")

    try:
        payload = jwt.decode(
            access_token,
            os.environ["SECRET_KEY"],
            algorithms=[os.environ["ALGORITHM"]],
        )
        user_name = payload.get("sub")
        if user_name is None:
            raise HTTPException(status_code=401, detail="Invalid token")
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

    user = session.exec(select(User).where(User.username == user_name)).first()
    if not user:
        raise HTTPException(status_code=401, detail="User Not Found")

    return user


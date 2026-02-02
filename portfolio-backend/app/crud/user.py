from fastapi import Depends, HTTPException
from sqlmodel import select, Session
from app.models.user import User
from app.schema.user import UserInput
from app.auth import pwd_context, oauth2_scheme
from app.database import get_session
from jose import JWTError, jwt
from dotenv import load_dotenv
import os 

load_dotenv()


def authorize_user(session: Session = Depends(get_session),token: str = Depends(oauth2_scheme)):
    try: 
        payload = jwt.decode(token,os.environ["SECRET_KEY"],algorithms=[os.environ["ALGORITHM"]])
        user_name : str | None = payload.get("sub")
        if user_name is None: 
               raise HTTPException(status_code=401,detail="Invalid Token")
    except JWTError:
        raise HTTPException(status_code=401,detail="Invalid Token")
    user = session.exec(select(User).where(User.username == user_name)).first()
    if not user:
        raise HTTPException(status_code=401,detail="User Not Found")
    return user
                


def authenticate_user(session: Session, user_input: UserInput):
    user = session.exec(select(User).where(User.username == user_input.username)).first()
    if not user:
        return None
    if not pwd_context.verify(user_input.password, user.hashed_pass):
        return None
    return user


#def create_user(session: Session, new_user: UserInput):
#    hashed_password = pwd_context.hash(new_user.password)
#    user_to_db = User(username = new_user.username, hashed_pass= hashed_password)
#    session.add(user_to_db)
#    session.commit()
#    session.refresh(user_to_db)
#    return user_to_db



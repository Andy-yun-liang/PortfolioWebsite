from pydantic import BaseModel

class UserOutput(BaseModel):
    id: str
    username: str 


class UserInput(BaseModel):
    username: str
    password: str


class ChangePassword(BaseModel):
    current_password: str 
    new_password: str 

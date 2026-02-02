# Self Reminders


## Setting up venv and installing packages

```python3
uv venv .venv
# Creates a new virtual environment in the folder named ".venv".

source .venv/bin/activate
# Activate .venv

uv pip install -e .
# It also installs dependencies declared for the project from pyproject.toml.
```



## Starting Development Server: 

`uv run uvicorn app.main:app --reload`

## Project Structure:

```
myapp/
├─ app/
│   ├─ __init__.py
│   ├─ database.py        # DB connection
│   ├─ models/            # SQLModel tables
│   │   └─ contact.py
│   ├─ schemas/           # Pydantic schemas for FastAPI
│   │   └─ contact.py
│   ├─ routes/            # Routes with CRUD inside
│   │   └─ contact.py
│   └─ main.py            # FastAPI app
├─ alembic/               # migrations folder
├─ alembic.ini
└─ requirements.txt
└─ mysql/                 # Docker-compose and mysql data

```
## DATA THAT NEED TO BE FILL IN WHEN SWAPPING ENVIRONMENTS (.env) 

```
DB_USER=DB_USER
DB_PASSWORD=DB_PASSWORD
DB_NAME=DB_NAME
DB_HOST=DB_HOST
DB_PORT=DB_HOST

SECRET_KEY=SECRET_KEY
ALGORITHM=AlGORITHM 
ACCESS_TOKEN_EXPIRE_MINUTES
```


## How the application runs (unprotected routes)

1. Application starts with at main.py, the fastAPI app instance starts.
2. The lifespan function gets called during startup which in turn creates the engine ("connection manager")
3. **Note: The engine is attached to app.state**
4. When a request for an endpoint comes in, fastAPI helps run get_session for the endpoint function because it has the following parameter **session: Depends(get_session)**
5. This get_session function essentially retrieves the engine with `request.app.state.engine` then opens a new session/transaction for that request 
6. The yield in the get_session function passes back the session back to the endpoint for it to do whatever it needs.
7. After the endpoint is done, the with block closes the connection to the database which ensure proper cleanup.

## How the application runs (protected routes)

1. When a request comes in for a protected endpoint, the endpoint function runs the authorize_user function
2. The function takes the user's JWT from their browser and decodes it with the SECRET_KEY and Algorithm. 
3. After decoding the secret, we get some values back that we can compare with the database to see if the user contains (i.e is_admin).
4. If the user has is_admin = True in their record, they are given authorization to that respective endpoint, if not they are denied.

## How authentication works (atm)
1. The user enters their credemtials in the OAuth2BearerForm, I take that payload and check if their username exists if not deny 
2. If the username is correct we proceed to check if the password checksout with the hashed password, if that proceeds we give them a JWT.
3. **Note: I do not tell them specifically whether their username or password is incorrect even tho user and password is checked sequentially**

## Work in progress
1. Bootup script for creating the first user, I need to transition from an endpoint to a startup script independent of the repository
2. Create an endpoint to let users change their passwords 
3. Change dependency on OAuth2BearerForm as it's only for testing purposes, I believe that I need to switch it to a dictionary???








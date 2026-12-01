import os
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

load_dotenv()
load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), "..", "..", ".env"))

app = FastAPI()

origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_STORE = []
LOG_QUERIES = []

class Data(BaseModel):
    key: str
    value: str

class LogQuery(BaseModel):
    query: str

@app.post("/reset")
def reset_data():
    global DATA_STORE
    global LOG_QUERIES
    DATA_STORE = []
    LOG_QUERIES = []
    return {"message": "Data reset successfully"}

@app.post("/submit_data")
def submit_data(data: Data):
    global DATA_STORE
    DATA_STORE.append(data.dict())
    return {"message": "Data submitted successfully"}

@app.get("/get_data")
def get_data():
    global DATA_STORE
    return DATA_STORE

@app.get("/get_stats")
def get_stats():
    global DATA_STORE
    return {"count": len(DATA_STORE)}

@app.post("/log_query")
def log_query(query: LogQuery):
    global LOG_QUERIES
    if not query.query:
        raise HTTPException(status_code=422, detail="Query is required")
    LOG_QUERIES.append(query.dict())
    return {"message": "Query logged successfully"}

@app.get("/get_log_queries")
def get_log_queries():
    global LOG_QUERIES
    return LOG_QUERIES
import random
from contextlib import asynccontextmanager

import asyncpg
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

DATABASE_URL = "postgresql://timma@host.docker.internal:5432/showdown"


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.pool = await asyncpg.create_pool(DATABASE_URL)
    yield
    await app.state.pool.close()


app = FastAPI(lifespan=lifespan)


class PostResponse(BaseModel):
    id: int
    userid: int
    date: str
    title: str
    body: str


query = "SELECT id, userid, date, title, body FROM posts WHERE id = $1"


@app.get("/", response_model=PostResponse)
async def read_root():
    user_id: int = random.randint(1, 100)
    async with app.state.pool.acquire() as connection:
        # fetchrow() returns a single asyncpg.Record object or None
        row = await connection.fetchrow(query, user_id)

    if row is None:
        raise HTTPException(status_code=404, detail="Post not found")

    return dict(row)

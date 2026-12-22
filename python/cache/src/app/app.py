import json
import logging
from datetime import date

import asyncpg
import redis.asyncio as redis
from granian.rsgi import Scope

logging.basicConfig(level=logging.INFO, force=True)
logger = logging.getLogger("cache")


def is_int(s: str) -> bool:
    try:
        int(s)
        return True
    except ValueError, TypeError:
        return False


class App:
    def __rsgi_init__(self, loop):
        loop.run_until_complete(self.startup())

    async def startup(self):
        try:
            logger.info("startup: running...")

            self.dssCp = redis.BlockingConnectionPool(
                host="host.docker.internal",
                port=6379,
                db=0,
                max_connections=20,
                timeout=5,
            )
            self.dss = await redis.Redis(connection_pool=self.dssCp)
            logger.info("startup: data structure server initialized")

            self.db_pool = await asyncpg.create_pool(
                "postgresql://timma@host.docker.internal:5432/showdown",
                max_size=40,
                min_size=40,
            )
            logger.info(
                f"startup: database connection pool ready ({self.db_pool.get_size()})"
            )

            logger.info("startup: done")

        except Exception as e:
            logger.error(f"startup: critical error: {e}")
            raise

    def __rsgi_del__(self, loop):
        loop.run_until_complete(self.shutdown())

    async def shutdown(self):
        logger.info("shutdown: running...")

        await self.db_pool.close()
        logger.info("shutdown: database connection pool closed...")

        await self.dss.aclose(True)
        await self.dssCp.aclose()
        logger.info("shutdown: data structure server closed...")

        logger.info("shutdown: done")

    async def __rsgi__(self, scope, proto):
        if scope.proto == "http":
            await self.handle_http(scope, proto)

    def jsonb(self, proto, b: bytes, status=200):
        proto.response_bytes(
            status=status,
            headers=[("content-type", "application/json; charset=utf-8")],
            body=b,
        )

    def jsons(self, proto, s: str, status=200):
        self.jsonb(proto, s.encode("utf-8"), status)

    def json(self, proto, data: dict, status=200):
        self.jsons(proto, json.dumps(data), status)

    def not_found(self, proto):
        self.json(proto, {"message": "Not found"}, 404)

    async def handle_http(self, scope: Scope, proto):
        steps = scope.path.split("/")

        if steps[1] == "post":
            await self.handle_post(proto, steps)
        else:
            self.not_found(proto)

    async def handle_post(self, proto, steps: list[str]):
        if steps[2] == "latest":
            await self.list_posts(proto)
        elif steps[2] == "create":
            await self.create_post(
                proto, 1, date.today(), "Lorem ipsum", "Dolor sit amet."
            )
        elif is_int(steps[2]):
            id = int(steps[2])
            await self.get_post(proto, id)
        else:
            self.not_found(proto)

    async def list_posts(self, proto):
        expireAfterSeconds = 1
        cacheKey = "posts:latest"

        async with self.dss as dss:
            bytes = await dss.get(cacheKey)

            if bytes is not None:
                self.jsonb(proto, bytes)
                return

            async with self.db_pool.acquire() as connection:
                rows = await connection.fetch(
                    "SELECT id, user_id, date, title FROM posts ORDER BY date DESC LIMIT 10"
                )

                bytes = json.dumps([dict(r) for r in rows], default=str).encode("utf-8")

            await dss.setex(cacheKey, expireAfterSeconds, bytes)

        self.jsonb(proto, bytes)

    async def create_post(self, proto, user_id: int, date: date, title: str, body: str):
        async with self.db_pool.acquire() as connection:
            inserted = await connection.fetchrow(
                "INSERT INTO posts ( user_id, date, title, body ) values ($1, $2, $3, $4) RETURNING id",
                user_id,
                date,
                title,
                body,
            )
            self.json(proto, dict(inserted))

    async def get_post(self, proto, id: int):
        expireAfterSeconds = 600

        cacheKey = f"post:{id}"

        async with self.dss as dss:
            body = await dss.getex(cacheKey, ex=expireAfterSeconds)

            if body is not None:
                self.jsonb(proto, body)
                return

            async with self.db_pool.acquire() as connection:
                row = await connection.fetchrow(
                    "SELECT id, user_id, date, title, body FROM posts WHERE id = $1", id
                )

                if row is None:
                    self.not_found(proto)
                    return

                bytes = json.dumps(dict(row), default=str).encode("utf-8")

            await dss.setex(cacheKey, expireAfterSeconds, bytes)

        self.jsonb(proto, bytes)

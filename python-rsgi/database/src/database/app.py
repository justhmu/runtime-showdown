import json
import logging
import random

import asyncpg

logging.basicConfig(level=logging.INFO, force=True)
logger = logging.getLogger("database")


class DatabaseApp:
    def __rsgi_init__(self, loop):
        loop.run_until_complete(self.startup())

    async def startup(self):
        try:
            logger.info("startup: running...")

            self.db_pool = await asyncpg.create_pool(
                "postgresql://timma@host.docker.internal:5432/showdown",
                max_size=25,
            )
            logger.info("startup: database connection pool ready")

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

        logger.info("shutdown: done")

    async def __rsgi__(self, scope, proto):
        if scope.proto == "http":
            await self.handle_http(scope, proto)

    async def handle_http(self, scope, proto):
        method = scope.method
        path = scope.path

        if method == "GET" and path == "/":
            await self.get_post(proto)

    async def get_post(self, proto):
        query = "SELECT id, userid, date, title, body FROM posts WHERE id = $1"

        id: int = random.randint(1, 100)

        async with self.db_pool.acquire() as connection:
            row = await connection.fetchrow(query, id)

            if row is None:
                proto.response_str(
                    status=404,
                    headers=[("content-type", "application/json; charset=utf-8")],
                    body='{"message":"Not found"}',
                )
                return

            body = json.dumps(dict(row), default=str)

        proto.response_str(
            status=200,
            headers=[("content-type", "application/json; charset=utf-8")],
            body=body,
        )

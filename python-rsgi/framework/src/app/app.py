import json
import logging
from datetime import datetime

from granian._granian import RSGIHTTPProtocol
from granian.rsgi import Scope

logging.basicConfig(level=logging.INFO, force=True)
logger = logging.getLogger("app")

genericPost = {"id": 1, "date": datetime.now(), "user_id": 1, "title": "Lorem ipsum"}


def is_int(s: str) -> bool:
    try:
        int(s)
        return True
    except ValueError:
        return False


class App:
    def __rsgi_init__(self, loop):
        loop.run_until_complete(self.startup())

    async def startup(self):
        try:
            logger.info("startup: running...")

            logger.info("startup: done")

        except Exception as e:
            logger.error(f"startup: critical error: {e}")
            raise

    def __rsgi_del__(self, loop):
        loop.run_until_complete(self.shutdown())

    async def shutdown(self):
        logger.info("shutdown: running...")

        logger.info("shutdown: done")

    async def __rsgi__(self, scope, proto):
        if scope.proto == "http":
            await self.handle_http(scope, proto)

    async def handle_post_latest(self):
        return [
            genericPost,
            genericPost,
            genericPost,
            genericPost,
            genericPost,
            genericPost,
            genericPost,
            genericPost,
            genericPost,
            genericPost,
        ]

    async def handle_post_create(self):
        return {"id": 1}

    async def handle_post_get(self, id: int):
        return {
            **genericPost,
            "id": id,
        }

    async def handle_post(self, s2: str, proto: RSGIHTTPProtocol):
        if s2 == "latest":
            return await self.handle_post_latest()

        if s2 == "create":
            return await self.handle_post_create()

        if is_int(s2):
            id = int(s2)
            return await self.handle_post_get(id)

    async def handle_http(self, scope: Scope, proto: RSGIHTTPProtocol):
        steps = [s.lower() for s in scope.path.split("/") if s]
        if scope.method == "GET" and len(steps) == 2:
            s1, s2 = steps
            if s1 == "post":
                output = await self.handle_post(s2, proto)
                proto.response_str(
                    status=200,
                    headers=[("content-type", "application/json; charset=utf-8")],
                    body=json.dumps(output, default=str),
                )

        proto.response_str(
            status=404,
            headers=[("content-type", "text/plain; charset=utf-8")],
            body="404 Not Found",
        )

    async def hello_world(self, proto):
        proto.response_str(
            status=200,
            headers=[("content-type", "text/plain; charset=utf-8")],
            body="Hello World",
        )

import json
import logging
from datetime import date

from granian.rsgi import Scope

logging.basicConfig(level=logging.INFO, force=True)
logger = logging.getLogger("framework")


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
        self.jsons(
            proto,
            json.dumps(
                [
                    {
                        "id": 101,
                        "user_id": 1,
                        "date": "2026-12-22 00:00:00+00:00",
                        "title": "Lorem ipsum",
                    },
                    {
                        "id": 60,
                        "user_id": 6,
                        "date": "2026-12-21 22:47:33.288000+00:00",
                        "title": "consequatur placeat omnis quisquam quia reprehenderit fugit veritatis facere",
                    },
                    {
                        "id": 71,
                        "user_id": 8,
                        "date": "2026-12-21 18:58:47.808000+00:00",
                        "title": "et iusto veniam et illum aut fuga",
                    },
                    {
                        "id": 16,
                        "user_id": 2,
                        "date": "2026-12-21 13:33:47.868000+00:00",
                        "title": "sint suscipit perspiciatis velit dolorum rerum ipsa laboriosam odio",
                    },
                    {
                        "id": 11,
                        "user_id": 2,
                        "date": "2026-12-21 10:32:57.608000+00:00",
                        "title": "et ea vero quia laudantium autem",
                    },
                    {
                        "id": 35,
                        "user_id": 4,
                        "date": "2026-12-21 04:23:24.932000+00:00",
                        "title": "id nihil consequatur molestias animi provident",
                    },
                    {
                        "id": 85,
                        "user_id": 9,
                        "date": "2026-12-21 00:15:47.357000+00:00",
                        "title": "dolore veritatis porro provident adipisci blanditiis et sunt",
                    },
                    {
                        "id": 46,
                        "user_id": 5,
                        "date": "2026-12-20 23:24:20.434000+00:00",
                        "title": "aut quo modi neque nostrum ducimus",
                    },
                    {
                        "id": 10,
                        "user_id": 1,
                        "date": "2026-12-20 20:20:26.204000+00:00",
                        "title": "optio molestias id quia eum",
                    },
                    {
                        "id": 2,
                        "user_id": 1,
                        "date": "2026-12-20 04:32:38.776000+00:00",
                        "title": "qui est esse",
                    },
                ]
            ),
        )

    async def create_post(self, proto, user_id: int, date: date, title: str, body: str):
        self.jsons(proto, json.dumps({"id": 1}))

    async def get_post(self, proto, id: int):
        self.jsons(
            proto,
            json.dumps(
                {
                    "id": 1,
                    "user_id": 1,
                    "date": "2026-11-27 22:00:03.004000+00:00",
                    "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
                    "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
                }
            ),
        )

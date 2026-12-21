import logging

logging.basicConfig(level=logging.INFO, force=True)
logger = logging.getLogger("app")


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

    async def handle_http(self, scope, proto):
        method = scope.method
        path = scope.path

        if method == "GET" and path == "/":
            await self.hello_world(proto)

    async def hello_world(self, proto):
        proto.response_str(
            status=200,
            headers=[("content-type", "text/plain; charset=utf-8")],
            body="Hello World",
        )

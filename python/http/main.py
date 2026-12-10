async def app(scope, receive, send):
    assert scope["type"] == "http"
    body = b"Hello World"

    await send(
        {
            "type": "http.response.start",
            "status": 200,
            "headers": [
                (b"content-type", b"text/plain"),
                (b"content-length", str(len(body)).encode("latin-1")),
            ],
        }
    )

    await send(
        {
            "type": "http.response.body",
            "body": body,
        }
    )

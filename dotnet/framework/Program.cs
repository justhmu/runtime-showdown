var builder = WebApplication.CreateBuilder(args);

var app = builder.Build();

app.MapGet("/", () =>
{
  return new HelloWorldResponse("Hello World");
})
.WithName("HelloWorld");

app.Run();

public record HelloWorldResponse(string Message);

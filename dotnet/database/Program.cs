using System.Data;
using Npgsql;
using Microsoft.AspNetCore.Http.HttpResults;

var builder = WebApplication.CreateBuilder(args);

var app = builder.Build();

var connString = "Host=host.docker.internal;Username=timma;Database=showdown;Maximum Pool Size=100;";
await using var dataSource = NpgsqlDataSource.Create(connString);

app.MapGet("/", async Task<Results<Ok<GetPostResponse>, NotFound>> () =>
{
  await using var cmd = dataSource.CreateCommand("SELECT id, userid, date, title, body FROM posts WHERE id = $1");
  int id = Random.Shared.Next(1, 101);
  cmd.Parameters.AddWithValue(id);

  await using var reader = await cmd.ExecuteReaderAsync(CommandBehavior.SingleRow);

  if (await reader.ReadAsync())
  {
    int userid = reader.GetInt32(1);
    string date = reader.GetString(2);
    string title = reader.GetString(3);
    string body = reader.GetString(4);

    return TypedResults.Ok(new GetPostResponse(id, userid, date, title, body));
  }

  return TypedResults.NotFound();
})
.WithName("GetPost");

app.Run();

public record GetPostResponse(int Id, int UserId, string Date, string Title, string Body);

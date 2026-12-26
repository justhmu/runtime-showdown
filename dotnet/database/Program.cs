using System.Data;
using Microsoft.AspNetCore.Http.HttpResults;
using JustHMU.RuntimeShowdown;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
var db = Database.Init();

try
{
  await Database.Ping(db);
}
catch (Exception ex)
{
  Environment.FailFast("Critical database failure. Terminating immediately.", ex);
}

app.Lifetime.ApplicationStopped.Register(async () =>
{
  await db.DisposeAsync();
});

var pdb = new Posts(db);

app.MapGet("/post/create", async Task<Results<Ok<Entity>, NotFound>> () =>
{
  return TypedResults.Ok(await pdb.Create());
}).WithName("CreatePost");

app.MapGet("/post/{postId:int}", async Task<Results<Ok<Post>, NotFound>> (int postId) =>
{
  var post = await pdb.Get(postId);

  if (post == null)
  {
    return TypedResults.NotFound();
  }

  return TypedResults.Ok(post);
}).WithName("SinglePost");

app.MapGet("/post/latest", async Task<Ok<PostPreview[]>> () =>
{
  var rows = await pdb.GetLatestPosts();
  return TypedResults.Ok(rows);
})
.WithName("LatestPosts");

app.Run();

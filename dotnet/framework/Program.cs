namespace JustHMU.RuntimeShowdown;

public class Program
{
  static void Main(string[] args)
  {
    var builder = WebApplication.CreateBuilder(args);

    var app = builder.Build();

    app.MapGet("/post/create", () =>
    {
      return new Entity { Id = 1 };
    }).WithName("CreatePost");

    app.MapGet("/post/{postId:int}", (int postId) =>
    {
      return new Post { Id = 1, UserId = 1, Date = DateTime.Now, Title = "Lorem ipsum", Body = "Dolor sit amet" };
    }).WithName("Post");

    app.MapGet("/post/latest", () =>
    {
      return new PostPreview[] {
        new() { Id = 1, UserId = 1, Date = DateTime.Now, Title = "Lorem ipsum" },
        new() { Id = 1, UserId = 1, Date = DateTime.Now, Title = "Lorem ipsum" },
        new() { Id = 1, UserId = 1, Date = DateTime.Now, Title = "Lorem ipsum" },
        new() { Id = 1, UserId = 1, Date = DateTime.Now, Title = "Lorem ipsum" },
        new() { Id = 1, UserId = 1, Date = DateTime.Now, Title = "Lorem ipsum" },
        new() { Id = 1, UserId = 1, Date = DateTime.Now, Title = "Lorem ipsum" },
        new() { Id = 1, UserId = 1, Date = DateTime.Now, Title = "Lorem ipsum" },
        new() { Id = 1, UserId = 1, Date = DateTime.Now, Title = "Lorem ipsum" },
        new() { Id = 1, UserId = 1, Date = DateTime.Now, Title = "Lorem ipsum" },
        new() { Id = 1, UserId = 1, Date = DateTime.Now, Title = "Lorem ipsum" }
      };
    })
    .WithName("PostLatest");

    app.Run();
  }
}
public record HelloWorldResponse(string Message);

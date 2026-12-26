namespace JustHMU.RuntimeShowdown;

using System.Data;
using Npgsql;
using NpgsqlTypes;

public class Posts(NpgsqlDataSource db)
{
  private readonly NpgsqlDataSource Db = db;

  public async Task<Entity> Create()
  {
    await using var cmd = Db.CreateCommand("INSERT INTO posts (user_id, date, title, body) values (@user_id, @date, @title, @body) RETURNING id");
    cmd.Parameters.Add("user_id", NpgsqlDbType.Integer).Value = 1;
    cmd.Parameters.Add("date", NpgsqlDbType.Date).Value = DateTime.Now;
    cmd.Parameters.Add("title", NpgsqlDbType.Varchar).Value = "Lorem ipsum";
    cmd.Parameters.Add("body", NpgsqlDbType.Varchar).Value = "Dolor sit amet";

    await using var reader = await cmd.ExecuteReaderAsync();
    if (!await reader.ReadAsync())
    {
      throw new Exception("An unexpected error occurred while creating post.");
    }

    return new Entity
    {
      Id = reader.GetInt32(0),
    };
  }

  public async Task<Post> Get(int postId)
  {
    await using var cmd = Db.CreateCommand("SELECT user_id, date, title, body FROM posts WHERE id = @post_id");
    cmd.Parameters.Add("post_id", NpgsqlDbType.Integer).Value = postId;
    await using var reader = await cmd.ExecuteReaderAsync(CommandBehavior.SingleRow);

    if (!await reader.ReadAsync())
    {
      throw new Exception("Post not found.");
    }

    return new Post
    {
      Id = postId,
      UserId = reader.GetInt32(0),
      Date = reader.GetDateTime(1),
      Title = reader.GetString(2),
      Body = reader.GetString(3)
    };
  }


  public async Task<PostPreview[]> GetLatestPosts()
  {
    await using var cmd = Db.CreateCommand("SELECT id, user_id, date, title FROM posts ORDER BY date DESC LIMIT 10");

    await using var reader = await cmd.ExecuteReaderAsync();

    var rows = new List<PostPreview>();
    while (await reader.ReadAsync())
    {
      rows.Add(new PostPreview
      {
        Id = reader.GetInt32(0),
        UserId = reader.GetInt32(1),
        Date = reader.GetDateTime(2),
        Title = reader.GetString(3)
      });
    }

    return [.. rows];
  }
}

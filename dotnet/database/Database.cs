namespace JustHMU.RuntimeShowdown;

using Npgsql;

public class Database
{
  public static async Task Ping(NpgsqlDataSource dataSource)
  {
    await using var cmd = dataSource.CreateCommand("SELECT 1;");
    await cmd.ExecuteScalarAsync();
  }

  public static NpgsqlDataSource Init()
  {
    var builder = new NpgsqlConnectionStringBuilder
    {
      Host = "host.docker.internal",
      Database = "showdown",
      Username = "timma",
      MinPoolSize = 50,
      MaxPoolSize = 50,
      Timeout = 30
    };
    return NpgsqlDataSource.Create(builder.ConnectionString);
  }
}

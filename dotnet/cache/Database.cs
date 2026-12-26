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
    var connString = "Host=host.docker.internal;Username=timma;Database=showdown;Maximum Pool Size=22;Keepalive=30;Tcp Keepalive=true";
    return NpgsqlDataSource.Create(connString);
  }
}

namespace JustHMU.RuntimeShowdown;

using StackExchange.Redis;

public class DataStructure
{
  public static async Task Ping(IDatabase dss)
  {
    await dss.PingAsync();
  }

  public static async Task<IDatabase> Init()
  {
    var muxer = await ConnectionMultiplexer.ConnectAsync("host.docker.internal:6379");
    var dss = muxer.GetDatabase();
    return dss;
  }
}

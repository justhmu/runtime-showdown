namespace JustHMU.RuntimeShowdown;

public record Entity
{
  public int Id { get; init; }
}

public record PostPreview : Entity
{
  public int UserId { get; init; }
  public DateTime Date { get; init; }
  public string Title { get; init; } = "";
}

public record Post : PostPreview
{
  public string Body { get; init; } = "";
}

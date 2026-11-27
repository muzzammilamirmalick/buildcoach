namespace BuildCoach.Api.Models;

// Every tool's request body inherits from this, so they all handle the API key the same way.
// These are classes and not records because a record prints all its values in ToString(),
// and we never want the user's API key to end up in a log by accident.
public abstract class ToolRequest
{
    public string? UserApiKey { get; set; }

    public bool HasOwnApiKey => !string.IsNullOrWhiteSpace(UserApiKey);

    // Returns a message that explains what is wrong, or null if the request is fine.
    public abstract string? FindProblem();

    // The text we send to the model as the user's message.
    public abstract string BuildUserMessage();
}

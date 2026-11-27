namespace BuildCoach.Api.Models;

// The JSON body sent to POST /api/plan.
// This is a class and not a record because a record prints all its values in ToString(),
// and we never want the user's API key to end up in a log by accident.
public class PlanRequest
{
    public static readonly string[] AllowedLevels = ["beginner", "some experience", "confident"];

    public const int MaxIdeaLength = 2000;

    public string? Idea { get; set; }
    public string? Stack { get; set; }
    public string? Level { get; set; }
    public string? UserApiKey { get; set; }

    public bool HasOwnApiKey => !string.IsNullOrWhiteSpace(UserApiKey);

    // Returns a message that explains what is wrong, or null if the request is fine.
    public string? FindProblem()
    {
        if (string.IsNullOrWhiteSpace(Idea))
        {
            return "Please describe what you want to build.";
        }

        if (Idea.Length > MaxIdeaLength)
        {
            return $"Please keep your idea under {MaxIdeaLength} characters.";
        }

        if (string.IsNullOrWhiteSpace(Stack))
        {
            return "Please pick a stack.";
        }

        if (string.IsNullOrWhiteSpace(Level) || !AllowedLevels.Contains(Level))
        {
            return "Please pick a skill level.";
        }

        return null;
    }
}

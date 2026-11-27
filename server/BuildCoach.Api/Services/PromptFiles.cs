namespace BuildCoach.Api.Services;

// The name of each tool's prompt file, kept in one place so they are easy to find.
public static class PromptFiles
{
    public const string Plan = "CoachPrompt.txt";
    public const string Explain = "ExplainPrompt.txt";
    public const string Translate = "TranslatePrompt.txt";
    public const string Improve = "ImprovePrompt.txt";
    public const string Debug = "DebugPrompt.txt";
    public const string Comment = "CommentPrompt.txt";

    public static readonly string[] All = [Plan, Explain, Translate, Improve, Debug, Comment];
}

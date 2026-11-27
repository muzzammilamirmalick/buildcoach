using System.Text;

namespace BuildCoach.Api.Models;

// Body for POST /api/plan (Build a project).
public class PlanRequest : ToolRequest
{
    public static readonly string[] AllowedLevels = ["beginner", "some experience", "confident"];

    public string? Idea { get; set; }
    public string? Stack { get; set; }
    public string? Level { get; set; }

    public override string? FindProblem()
    {
        return InputRules.FirstProblem(
            InputRules.RequireText(Idea, "Please describe what you want to build.", InputRules.MaxTextLength),
            InputRules.RequireText(Stack, "Please pick a stack.", InputRules.MaxShortLength),
            CheckLevel());
    }

    private string? CheckLevel()
    {
        if (string.IsNullOrWhiteSpace(Level) || !AllowedLevels.Contains(Level))
        {
            return "Please pick a skill level.";
        }

        return null;
    }

    public override string BuildUserMessage()
    {
        StringBuilder message = new();
        message.AppendLine($"What I want to build: {Idea}");
        message.AppendLine($"Stack: {Stack}");
        message.AppendLine($"My level: {Level}");
        return message.ToString();
    }
}

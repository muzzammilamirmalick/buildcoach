using System.Text;

namespace BuildCoach.Api.Models;

// Body for POST /api/translate (Turn an idea into code).
public class TranslateRequest : ToolRequest
{
    public string? Description { get; set; }
    public string? Stack { get; set; }

    public override string? FindProblem()
    {
        return InputRules.FirstProblem(
            InputRules.RequireText(Description, "Please describe what you want it to do.", InputRules.MaxTextLength),
            InputRules.RequireText(Stack, "Please pick a stack.", InputRules.MaxShortLength));
    }

    public override string BuildUserMessage()
    {
        StringBuilder message = new();
        message.AppendLine($"What I want it to do: {Description}");
        message.AppendLine($"Stack: {Stack}");
        return message.ToString();
    }
}

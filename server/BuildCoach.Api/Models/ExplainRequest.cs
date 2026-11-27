using System.Text;

namespace BuildCoach.Api.Models;

// Body for POST /api/explain (Explain code).
public class ExplainRequest : ToolRequest
{
    public string? Code { get; set; }
    public string? Selection { get; set; }
    public string? Language { get; set; }

    public bool HasSelection => !string.IsNullOrWhiteSpace(Selection);

    public override string? FindProblem()
    {
        return InputRules.FirstProblem(
            InputRules.RequireText(Code, "Please paste some code to explain.", InputRules.MaxCodeLength),
            InputRules.LimitLength(Selection, InputRules.MaxCodeLength),
            InputRules.LimitLength(Language, InputRules.MaxShortLength));
    }

    public override string BuildUserMessage()
    {
        StringBuilder message = new();
        message.AppendLine($"Language: {InputRules.DescribeLanguage(Language)}");
        message.AppendLine();
        message.AppendLine("<code>");
        message.AppendLine(Code);
        message.AppendLine("</code>");
        message.AppendLine();

        if (HasSelection)
        {
            message.AppendLine("Please explain only this selected part:");
            message.AppendLine("<selection>");
            message.AppendLine(Selection);
            message.AppendLine("</selection>");
        }
        else
        {
            message.AppendLine("Nothing is selected, so please explain the whole thing.");
        }

        return message.ToString();
    }
}

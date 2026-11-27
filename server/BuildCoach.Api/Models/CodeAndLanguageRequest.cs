using System.Text;

namespace BuildCoach.Api.Models;

// Body for POST /api/improve and POST /api/comment.
// Both tools only need the code and its language, so they share this class.
public class CodeAndLanguageRequest : ToolRequest
{
    public string? Code { get; set; }
    public string? Language { get; set; }

    public override string? FindProblem()
    {
        return InputRules.FirstProblem(
            InputRules.RequireText(Code, "Please paste some code.", InputRules.MaxCodeLength),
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
        return message.ToString();
    }
}

using System.Text;

namespace BuildCoach.Api.Models;

// Body for POST /api/debug (Debug).
public class DebugRequest : ToolRequest
{
    public string? Code { get; set; }
    public string? Error { get; set; }
    public string? Expected { get; set; }

    public override string? FindProblem()
    {
        return InputRules.FirstProblem(
            InputRules.RequireText(Code, "Please paste the code that has the bug.", InputRules.MaxCodeLength),
            InputRules.LimitLength(Error, InputRules.MaxCodeLength),
            InputRules.LimitLength(Expected, InputRules.MaxTextLength),
            CheckErrorOrExpected());
    }

    // Some bugs give no error message, so we only need one of the two fields.
    private string? CheckErrorOrExpected()
    {
        if (string.IsNullOrWhiteSpace(Error) && string.IsNullOrWhiteSpace(Expected))
        {
            return "Please add the error message, what you expected to happen, or both.";
        }

        return null;
    }

    public override string BuildUserMessage()
    {
        StringBuilder message = new();
        message.AppendLine("<code>");
        message.AppendLine(Code);
        message.AppendLine("</code>");
        message.AppendLine();
        message.AppendLine($"Error message: {DescribeOrNone(Error)}");
        message.AppendLine($"What I expected to happen: {DescribeOrNone(Expected)}");
        return message.ToString();
    }

    private static string DescribeOrNone(string? value)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return "not given";
        }

        return value;
    }
}

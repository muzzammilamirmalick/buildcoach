namespace BuildCoach.Api.Models;

// Small checks shared by all the request classes.
public static class InputRules
{
    // Limits keep one request from sending a huge amount of text to the model.
    public const int MaxCodeLength = 20000;
    public const int MaxTextLength = 2000;
    public const int MaxShortLength = 100;

    // Returns the first problem found, or null if every check passed.
    public static string? FirstProblem(params string?[] problems)
    {
        foreach (string? problem in problems)
        {
            if (problem != null)
            {
                return problem;
            }
        }

        return null;
    }

    // For fields the user has to fill in.
    public static string? RequireText(string? value, string missingMessage, int maxLength)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return missingMessage;
        }

        return LimitLength(value, maxLength);
    }

    // For fields the user can leave empty.
    public static string? LimitLength(string? value, int maxLength)
    {
        if (value != null && value.Length > maxLength)
        {
            return $"That is too long. Please keep it under {maxLength} characters.";
        }

        return null;
    }

    // The language dropdown can be left on "not sure", so we tell the model to work it out.
    public static string DescribeLanguage(string? language)
    {
        if (string.IsNullOrWhiteSpace(language))
        {
            return "not given, please work it out from the code";
        }

        return language;
    }
}

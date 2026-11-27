using System.Text.Json;

namespace BuildCoach.Api.Services;

// Helpers for turning the model's reply into clean JSON for the frontend.
public static class ModelJson
{
    // Models sometimes wrap JSON in ```json fences even when asked not to, so we strip them.
    public static string RemoveCodeFences(string text)
    {
        string trimmed = text.Trim();

        if (!trimmed.StartsWith("```"))
        {
            return trimmed;
        }

        int firstLineEnd = trimmed.IndexOf('\n');
        int closingFence = trimmed.LastIndexOf("```");

        if (firstLineEnd < 0 || closingFence <= firstLineEnd)
        {
            return trimmed;
        }

        return trimmed.Substring(firstLineEnd + 1, closingFence - firstLineEnd - 1).Trim();
    }

    // We only pass the reply on if it really is JSON. Otherwise the frontend would crash on it.
    public static bool IsValidJson(string text)
    {
        try
        {
            using JsonDocument document = JsonDocument.Parse(text);
            return true;
        }
        catch (JsonException)
        {
            return false;
        }
    }
}

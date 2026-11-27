namespace BuildCoach.Api.Settings;

// Filled from the "Llm" section of appsettings.json.
// The API key is NOT here on purpose. It comes from an environment variable or user secrets.
public class LlmSettings
{
    public string BaseUrl { get; set; } = "https://api.anthropic.com";
    public string Model { get; set; } = "claude-sonnet-5-5";
    public int MaxTokens { get; set; } = 16000;
}

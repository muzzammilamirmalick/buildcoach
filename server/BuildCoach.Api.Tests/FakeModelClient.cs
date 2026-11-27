using BuildCoach.Api.Models;
using BuildCoach.Api.Services;

namespace BuildCoach.Api.Tests;

// Stands in for the real model so tests are fast, free, and do not need a key.
// It picks a sample reply based on which tool's prompt was asked for.
public class FakeModelClient : IModelClient
{
    private static readonly Dictionary<string, string> RepliesByPrompt = new()
    {
        [PromptFiles.Plan] = FakeReplies.Plan,
        [PromptFiles.Explain] = FakeReplies.Explain,
        [PromptFiles.Translate] = FakeReplies.Translate,
        [PromptFiles.Improve] = FakeReplies.Improve,
        [PromptFiles.Debug] = FakeReplies.Debug,
        [PromptFiles.Comment] = FakeReplies.Comment,
    };

    public string? LastApiKeyUsed { get; private set; }
    public string? LastUserMessage { get; private set; }

    public Task<ModelResult> AskAsync(string promptFileName, string userMessage, string apiKey)
    {
        LastApiKeyUsed = apiKey;
        LastUserMessage = userMessage;
        return Task.FromResult(ModelResult.Success(RepliesByPrompt[promptFileName]));
    }
}

using System.Text;
using Anthropic;
using Anthropic.Exceptions;
using Anthropic.Models.Messages;
using BuildCoach.Api.Models;
using BuildCoach.Api.Settings;
using Microsoft.Extensions.Options;

namespace BuildCoach.Api.Services;

// Sends a tool's prompt and the user's input to Claude and returns the JSON reply.
public class ClaudeModelClient : IModelClient
{
    private readonly LlmSettings settings;
    private readonly PromptLibrary prompts;
    private readonly ILogger<ClaudeModelClient> logger;

    public ClaudeModelClient(IOptions<LlmSettings> options, PromptLibrary prompts, ILogger<ClaudeModelClient> logger)
    {
        this.settings = options.Value;
        this.prompts = prompts;
        this.logger = logger;
    }

    public async Task<ModelResult> AskAsync(string promptFileName, string userMessage, string apiKey)
    {
        try
        {
            Message response = await SendToModel(prompts.Read(promptFileName), userMessage, apiKey);
            return ReadJsonFromResponse(response);
        }
        catch (AnthropicUnauthorizedException)
        {
            return ModelResult.Failure(401, "That API key was not accepted. Check it and try again.");
        }
        catch (AnthropicRateLimitException)
        {
            return ModelResult.Failure(429, "The model is busy right now. Wait a minute and try again.");
        }
        catch (Exception error) when (error is AnthropicApiException or HttpRequestException)
        {
            // Only log the error type. The message could contain request details we do not want in logs.
            logger.LogWarning("Model call failed with {ErrorType}", error.GetType().Name);
            return ModelResult.Failure(502, "Something went wrong on our side. Please try again.");
        }
    }

    private async Task<Message> SendToModel(string systemPrompt, string userMessage, string apiKey)
    {
        // A new client per request, because each request might use a different key.
        AnthropicClient client = new()
        {
            ApiKey = apiKey,
            BaseUrl = settings.BaseUrl,
        };

        return await client.Messages.Create(new MessageCreateParams
        {
            Model = settings.Model,
            MaxTokens = settings.MaxTokens,
            System = systemPrompt,
            Messages = [new UserMessageParam { Content = userMessage }],
        });
    }

    private static ModelResult ReadJsonFromResponse(Message response)
    {
        if (response.StopReason == "refusal")
        {
            return ModelResult.Failure(422, "The coach could not help with that one. Try wording it another way.");
        }

        if (response.StopReason == "max_tokens")
        {
            return ModelResult.Failure(502, "The answer was too long and got cut off. Try sending less at once.");
        }

        string json = ModelJson.RemoveCodeFences(GetReplyText(response));

        if (!ModelJson.IsValidJson(json))
        {
            return ModelResult.Failure(502, "The answer came back in the wrong format. Please try again.");
        }

        return ModelResult.Success(json);
    }

    // The reply can have several content blocks. We only want the text ones.
    private static string GetReplyText(Message response)
    {
        StringBuilder text = new();

        foreach (ContentBlock block in response.Content)
        {
            if (block.TryPickText(out TextBlock? textBlock))
            {
                text.Append(textBlock.Text);
            }
        }

        return text.ToString();
    }
}

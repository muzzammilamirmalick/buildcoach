using System.Text;
using Anthropic;
using Anthropic.Exceptions;
using Anthropic.Models.Messages;
using BuildCoach.Api.Models;
using BuildCoach.Api.Settings;
using Microsoft.Extensions.Options;

namespace BuildCoach.Api.Services;

// Sends the coach prompt and the user's idea to Claude and returns the plan JSON.
public class ClaudePlanGenerator : IPlanGenerator
{
    private readonly LlmSettings settings;
    private readonly string coachPrompt;
    private readonly ILogger<ClaudePlanGenerator> logger;

    public ClaudePlanGenerator(IOptions<LlmSettings> options, ILogger<ClaudePlanGenerator> logger)
    {
        this.settings = options.Value;
        this.logger = logger;

        // Read once at startup. Restart the API after editing CoachPrompt.txt.
        string promptPath = Path.Combine(AppContext.BaseDirectory, "CoachPrompt.txt");
        this.coachPrompt = File.ReadAllText(promptPath);
    }

    public async Task<PlanResult> GeneratePlanAsync(PlanRequest request, string apiKey)
    {
        try
        {
            Message response = await SendToModel(request, apiKey);
            return ReadPlanFromResponse(response);
        }
        catch (AnthropicUnauthorizedException)
        {
            return PlanResult.Failure(401, "That API key was not accepted. Check it and try again.");
        }
        catch (AnthropicRateLimitException)
        {
            return PlanResult.Failure(429, "The model is busy right now. Wait a minute and try again.");
        }
        catch (Exception error) when (error is AnthropicApiException or HttpRequestException)
        {
            // Only log the error type. The message could contain request details we do not want in logs.
            logger.LogWarning("Model call failed with {ErrorType}", error.GetType().Name);
            return PlanResult.Failure(502, "Something went wrong while making your plan. Please try again.");
        }
    }

    private async Task<Message> SendToModel(PlanRequest request, string apiKey)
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
            System = coachPrompt,
            Messages = [new UserMessageParam { Content = BuildUserMessage(request) }],
        });
    }

    private static string BuildUserMessage(PlanRequest request)
    {
        StringBuilder message = new();
        message.AppendLine($"What I want to build: {request.Idea}");
        message.AppendLine($"Stack: {request.Stack}");
        message.AppendLine($"My level: {request.Level}");
        return message.ToString();
    }

    private static PlanResult ReadPlanFromResponse(Message response)
    {
        if (response.StopReason == "refusal")
        {
            return PlanResult.Failure(422, "The coach could not make a plan for that idea. Try describing it another way.");
        }

        if (response.StopReason == "max_tokens")
        {
            return PlanResult.Failure(502, "The plan was too long and got cut off. Try a smaller idea.");
        }

        string replyText = GetReplyText(response);
        string json = PlanJson.RemoveCodeFences(replyText);

        if (!PlanJson.IsValidJson(json))
        {
            return PlanResult.Failure(502, "The plan came back in the wrong format. Please try again.");
        }

        return PlanResult.Success(json);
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

using BuildCoach.Api.Models;

namespace BuildCoach.Api.Services;

// The steps every tool endpoint follows: check the input, pick the key, check the free limit,
// ask the model, and send back its JSON. Keeping it here means all six tools behave the same.
public class ToolRunner
{
    private readonly IModelClient modelClient;
    private readonly IConfiguration configuration;

    public ToolRunner(IModelClient modelClient, IConfiguration configuration)
    {
        this.modelClient = modelClient;
        this.configuration = configuration;
    }

    public async Task<IResult> RunAsync(HttpContext context, ToolRequest request, string promptFileName)
    {
        string? problem = request.FindProblem();
        if (problem != null)
        {
            return ErrorResult(400, problem);
        }

        string apiKey;

        if (request.HasOwnApiKey)
        {
            // The user's key is only used for this one call. It is never saved or logged.
            apiKey = request.UserApiKey!.Trim();
        }
        else
        {
            string? serverKey = configuration["ANTHROPIC_API_KEY"];

            if (string.IsNullOrWhiteSpace(serverKey))
            {
                return ErrorResult(503, "This server has no API key set up. Add your own key in the form to continue.");
            }

            if (!FreeUseLimit.HasUsesLeft(context.Session))
            {
                return ErrorResult(429,
                    $"You have used all {FreeUseLimit.FreeUsesPerSession} free tries. Add your own API key to keep going.");
            }

            // Count the use before calling the model, since a failed call can still cost money.
            FreeUseLimit.SpendOneUse(context.Session);
            apiKey = serverKey;
        }

        ModelResult result = await modelClient.AskAsync(promptFileName, request.BuildUserMessage(), apiKey);

        if (!result.Succeeded)
        {
            return ErrorResult(result.ErrorStatusCode, result.ErrorMessage);
        }

        // Send the model's JSON straight through without changing it.
        return Results.Content(result.Json, "application/json");
    }

    private static IResult ErrorResult(int statusCode, string message)
    {
        return Results.Json(new { error = message }, statusCode: statusCode);
    }
}

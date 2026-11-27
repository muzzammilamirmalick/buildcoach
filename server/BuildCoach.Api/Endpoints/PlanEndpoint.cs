using BuildCoach.Api.Models;
using BuildCoach.Api.Services;

namespace BuildCoach.Api.Endpoints;

public static class PlanEndpoint
{
    public static void MapPlanEndpoint(this WebApplication app)
    {
        app.MapPost("/api/plan", HandlePlanRequest);
    }

    private static async Task<IResult> HandlePlanRequest(
        PlanRequest request,
        HttpContext context,
        IPlanGenerator planGenerator,
        IConfiguration configuration)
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

            if (!FreePlanLimit.HasPlansLeft(context.Session))
            {
                return ErrorResult(429,
                    $"You have used all {FreePlanLimit.FreePlansPerSession} free plans. Add your own API key to keep going.");
            }

            // Count the plan before calling the model, since a failed call can still cost money.
            FreePlanLimit.UseOnePlan(context.Session);
            apiKey = serverKey;
        }

        PlanResult result = await planGenerator.GeneratePlanAsync(request, apiKey);

        if (!result.Succeeded)
        {
            return ErrorResult(result.ErrorStatusCode, result.ErrorMessage);
        }

        // Send the model's JSON straight through without changing it.
        return Results.Content(result.PlanJson, "application/json");
    }

    private static IResult ErrorResult(int statusCode, string message)
    {
        return Results.Json(new { error = message }, statusCode: statusCode);
    }
}

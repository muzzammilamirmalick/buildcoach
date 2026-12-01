using BuildCoach.Api.Models;
using BuildCoach.Api.Services;

namespace BuildCoach.Api.Endpoints;

// One line per tool. Each endpoint reads its own request body, then hands off to the ToolRunner.
public static class ToolEndpoints
{
    public const string RateLimitPolicy = "tools";

    public static void MapToolEndpoints(this WebApplication app)
    {
        // Tells the page whether this server has its own key, so it knows if free tries are on offer.
        app.MapGet("/api/status", (IConfiguration configuration) => new
        {
            freeTries = !string.IsNullOrWhiteSpace(configuration["ANTHROPIC_API_KEY"]),
            freeUses = FreeUseLimit.FreeUsesPerSession,
        });

        RouteGroupBuilder tools = app.MapGroup("/api").RequireRateLimiting(RateLimitPolicy);

        tools.MapPost("/plan", (PlanRequest request, HttpContext context, ToolRunner runner) =>
            runner.RunAsync(context, request, PromptFiles.Plan));

        tools.MapPost("/explain", (ExplainRequest request, HttpContext context, ToolRunner runner) =>
            runner.RunAsync(context, request, PromptFiles.Explain));

        tools.MapPost("/translate", (TranslateRequest request, HttpContext context, ToolRunner runner) =>
            runner.RunAsync(context, request, PromptFiles.Translate));

        tools.MapPost("/improve", (CodeAndLanguageRequest request, HttpContext context, ToolRunner runner) =>
            runner.RunAsync(context, request, PromptFiles.Improve));

        tools.MapPost("/debug", (DebugRequest request, HttpContext context, ToolRunner runner) =>
            runner.RunAsync(context, request, PromptFiles.Debug));

        tools.MapPost("/comment", (CodeAndLanguageRequest request, HttpContext context, ToolRunner runner) =>
            runner.RunAsync(context, request, PromptFiles.Comment));
    }
}

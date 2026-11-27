using BuildCoach.Api.Models;
using BuildCoach.Api.Services;

namespace BuildCoach.Api.Endpoints;

// One line per tool. Each endpoint reads its own request body, then hands off to the ToolRunner.
public static class ToolEndpoints
{
    public static void MapToolEndpoints(this WebApplication app)
    {
        app.MapPost("/api/plan", (PlanRequest request, HttpContext context, ToolRunner runner) =>
            runner.RunAsync(context, request, PromptFiles.Plan));

        app.MapPost("/api/explain", (ExplainRequest request, HttpContext context, ToolRunner runner) =>
            runner.RunAsync(context, request, PromptFiles.Explain));

        app.MapPost("/api/translate", (TranslateRequest request, HttpContext context, ToolRunner runner) =>
            runner.RunAsync(context, request, PromptFiles.Translate));

        app.MapPost("/api/improve", (CodeAndLanguageRequest request, HttpContext context, ToolRunner runner) =>
            runner.RunAsync(context, request, PromptFiles.Improve));

        app.MapPost("/api/debug", (DebugRequest request, HttpContext context, ToolRunner runner) =>
            runner.RunAsync(context, request, PromptFiles.Debug));

        app.MapPost("/api/comment", (CodeAndLanguageRequest request, HttpContext context, ToolRunner runner) =>
            runner.RunAsync(context, request, PromptFiles.Comment));
    }
}

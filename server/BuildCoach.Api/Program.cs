using System.Threading.RateLimiting;
using BuildCoach.Api.Endpoints;
using BuildCoach.Api.Services;
using BuildCoach.Api.Settings;
using Microsoft.AspNetCore.HttpOverrides;

var builder = WebApplication.CreateBuilder(args);

// Model name, base URL and token limit live in appsettings.json under "Llm".
builder.Services.Configure<LlmSettings>(builder.Configuration.GetSection("Llm"));
builder.Services.AddSingleton<PromptLibrary>();
builder.Services.AddSingleton<IModelClient, ClaudeModelClient>();
builder.Services.AddSingleton<ToolRunner>();

// A session cookie lets us count free uses per visitor without needing a database.
builder.Services.AddDistributedMemoryCache();
builder.Services.AddSession(options =>
{
    options.IdleTimeout = TimeSpan.FromDays(1);
    options.Cookie.HttpOnly = true;
    options.Cookie.IsEssential = true;
});

// The hosting service sits in front of the app, so the visitor's real address arrives in a header.
// The rate limit below needs that address to tell visitors apart.
builder.Services.Configure<ForwardedHeadersOptions>(options =>
{
    options.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
    options.KnownIPNetworks.Clear();
    options.KnownProxies.Clear();
});

// Stops one visitor from flooding the tools. The limit is in appsettings.json under "RateLimit".
int requestsPerMinute = builder.Configuration.GetValue("RateLimit:RequestsPerMinute", 20);
builder.Services.AddRateLimiter(options =>
{
    options.AddPolicy(ToolEndpoints.RateLimitPolicy, context =>
        RateLimitPartition.GetFixedWindowLimiter(
            context.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions { PermitLimit = requestsPerMinute, Window = TimeSpan.FromMinutes(1) }));

    // Answer in the same { error } shape as every other error, so the page can show it.
    options.OnRejected = async (context, cancellationToken) =>
    {
        context.HttpContext.Response.StatusCode = StatusCodes.Status429TooManyRequests;
        await context.HttpContext.Response.WriteAsJsonAsync(
            new { error = "Slow down a little. Wait a minute and try again." }, cancellationToken);
    };
});

var app = builder.Build();

// Load the prompts now, so a missing prompt file stops the app at startup with a clear error.
app.Services.GetRequiredService<PromptLibrary>();

app.UseForwardedHeaders();

// In production the built React app sits in wwwroot, so one server hosts the page and the API.
// While developing, Vite serves the page instead and this folder does not exist.
app.UseDefaultFiles();
app.UseStaticFiles();

app.UseRateLimiter();
app.UseSession();
app.MapToolEndpoints();

app.Run();

// The test project needs this to start the app in memory.
public partial class Program { }

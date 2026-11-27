using BuildCoach.Api.Endpoints;
using BuildCoach.Api.Services;
using BuildCoach.Api.Settings;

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

var app = builder.Build();

// Load the prompts now, so a missing prompt file stops the app at startup with a clear error.
app.Services.GetRequiredService<PromptLibrary>();

app.UseSession();
app.MapToolEndpoints();

app.Run();

// The test project needs this to start the app in memory.
public partial class Program { }

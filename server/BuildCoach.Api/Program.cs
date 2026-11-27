using BuildCoach.Api.Endpoints;
using BuildCoach.Api.Services;
using BuildCoach.Api.Settings;

var builder = WebApplication.CreateBuilder(args);

// Model name, base URL and token limit live in appsettings.json under "Llm".
builder.Services.Configure<LlmSettings>(builder.Configuration.GetSection("Llm"));
builder.Services.AddSingleton<IPlanGenerator, ClaudePlanGenerator>();

// A session cookie lets us count free plans per visitor without needing a database.
builder.Services.AddDistributedMemoryCache();
builder.Services.AddSession(options =>
{
    options.IdleTimeout = TimeSpan.FromDays(1);
    options.Cookie.HttpOnly = true;
    options.Cookie.IsEssential = true;
});

var app = builder.Build();

app.UseSession();
app.MapPlanEndpoint();

app.Run();

// The test project needs this to start the app in memory.
public partial class Program { }

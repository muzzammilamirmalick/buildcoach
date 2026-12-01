using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using BuildCoach.Api.Services;

namespace BuildCoach.Api.Tests;

// Starts the API in memory with the fake model and a pretend server key.
// Each test makes its own TestApp, so each one starts with a fresh free limit and rate limit.
// Pass null as the server key to start it like the public site, where visitors bring their own key.
public class TestApp
{
    public const string ServerKey = "test-server-key";

    private readonly string? serverKey;

    public TestApp(string? serverKey = ServerKey)
    {
        this.serverKey = serverKey;
    }

    public FakeModelClient FakeModel { get; } = new();

    public HttpClient CreateClient()
    {
        WebApplicationFactory<Program> factory = new WebApplicationFactory<Program>().WithWebHostBuilder(builder =>
        {
            builder.ConfigureAppConfiguration((_, config) =>
            {
                config.AddInMemoryCollection(new Dictionary<string, string?>
                {
                    ["ANTHROPIC_API_KEY"] = serverKey,
                });
            });

            builder.ConfigureTestServices(services =>
            {
                services.AddSingleton<IModelClient>(FakeModel);
            });
        });

        return factory.CreateClient();
    }
}

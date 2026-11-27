using System.Net;
using System.Net.Http.Json;
using BuildCoach.Api.Services;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace BuildCoach.Api.Tests;

public class PlanEndpointTests
{
    private const string ServerKey = "test-server-key";

    private readonly FakePlanGenerator fakeGenerator = new();

    // Starts the API in memory with the fake generator and a pretend server key.
    private HttpClient CreateClient()
    {
        WebApplicationFactory<Program> factory = new WebApplicationFactory<Program>().WithWebHostBuilder(builder =>
        {
            builder.ConfigureAppConfiguration((_, config) =>
            {
                config.AddInMemoryCollection(new Dictionary<string, string?>
                {
                    ["ANTHROPIC_API_KEY"] = ServerKey,
                });
            });

            builder.ConfigureTestServices(services =>
            {
                services.AddSingleton<IPlanGenerator>(fakeGenerator);
            });
        });

        return factory.CreateClient();
    }

    private static object ValidRequest(string? userApiKey = null)
    {
        return new
        {
            idea = "A to-do list app",
            stack = "React (JavaScript)",
            level = "beginner",
            userApiKey,
        };
    }

    [Fact]
    public async Task Missing_idea_returns_bad_request()
    {
        HttpClient client = CreateClient();

        HttpResponseMessage response = await client.PostAsJsonAsync("/api/plan",
            new { idea = "", stack = "Python", level = "beginner" });

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Valid_request_returns_the_model_json_unchanged()
    {
        HttpClient client = CreateClient();

        HttpResponseMessage response = await client.PostAsJsonAsync("/api/plan", ValidRequest());
        string body = await response.Content.ReadAsStringAsync();

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal(FakePlanGenerator.FakePlanJson, body);
        Assert.Equal(ServerKey, fakeGenerator.LastApiKeyUsed);
    }

    [Fact]
    public async Task Free_plans_stop_after_the_limit()
    {
        HttpClient client = CreateClient();

        for (int i = 0; i < FreePlanLimit.FreePlansPerSession; i++)
        {
            HttpResponseMessage allowed = await client.PostAsJsonAsync("/api/plan", ValidRequest());
            Assert.Equal(HttpStatusCode.OK, allowed.StatusCode);
        }

        HttpResponseMessage blocked = await client.PostAsJsonAsync("/api/plan", ValidRequest());

        Assert.Equal(HttpStatusCode.TooManyRequests, blocked.StatusCode);
    }

    [Fact]
    public async Task Own_key_is_used_and_skips_the_free_limit()
    {
        HttpClient client = CreateClient();

        for (int i = 0; i < FreePlanLimit.FreePlansPerSession + 2; i++)
        {
            HttpResponseMessage response = await client.PostAsJsonAsync("/api/plan", ValidRequest("my-own-key"));
            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        }

        Assert.Equal("my-own-key", fakeGenerator.LastApiKeyUsed);
    }
}

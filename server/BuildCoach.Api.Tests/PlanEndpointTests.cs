using System.Net;
using System.Net.Http.Json;
using BuildCoach.Api.Services;

namespace BuildCoach.Api.Tests;

// Tests for /api/plan, plus the key and free limit rules that every tool shares.
public class PlanEndpointTests
{
    private readonly TestApp app = new();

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
        HttpClient client = app.CreateClient();

        HttpResponseMessage response = await client.PostAsJsonAsync("/api/plan",
            new { idea = "", stack = "Python", level = "beginner" });

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Valid_request_returns_the_model_json_unchanged()
    {
        HttpClient client = app.CreateClient();

        HttpResponseMessage response = await client.PostAsJsonAsync("/api/plan", ValidRequest());
        string body = await response.Content.ReadAsStringAsync();

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal(FakeReplies.Plan, body);
        Assert.Equal(TestApp.ServerKey, app.FakeModel.LastApiKeyUsed);
    }

    [Fact]
    public async Task Free_uses_stop_after_the_limit()
    {
        HttpClient client = app.CreateClient();

        for (int i = 0; i < FreeUseLimit.FreeUsesPerSession; i++)
        {
            HttpResponseMessage allowed = await client.PostAsJsonAsync("/api/plan", ValidRequest());
            Assert.Equal(HttpStatusCode.OK, allowed.StatusCode);
        }

        HttpResponseMessage blocked = await client.PostAsJsonAsync("/api/plan", ValidRequest());

        Assert.Equal(HttpStatusCode.TooManyRequests, blocked.StatusCode);
    }

    [Fact]
    public async Task Free_limit_is_shared_across_tools()
    {
        HttpClient client = app.CreateClient();

        // Use up the free tries on two different tools.
        for (int i = 0; i < FreeUseLimit.FreeUsesPerSession; i++)
        {
            string path = i % 2 == 0 ? "/api/plan" : "/api/comment";
            object body = i % 2 == 0 ? ValidRequest() : new { code = "print('hi')", language = "Python" };

            HttpResponseMessage allowed = await client.PostAsJsonAsync(path, body);
            Assert.Equal(HttpStatusCode.OK, allowed.StatusCode);
        }

        // A third tool should now be blocked too.
        HttpResponseMessage blocked = await client.PostAsJsonAsync("/api/improve",
            new { code = "print('hi')", language = "Python" });

        Assert.Equal(HttpStatusCode.TooManyRequests, blocked.StatusCode);
    }

    [Fact]
    public async Task Own_key_is_used_and_skips_the_free_limit()
    {
        HttpClient client = app.CreateClient();

        for (int i = 0; i < FreeUseLimit.FreeUsesPerSession + 2; i++)
        {
            HttpResponseMessage response = await client.PostAsJsonAsync("/api/plan", ValidRequest("my-own-key"));
            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        }

        Assert.Equal("my-own-key", app.FakeModel.LastApiKeyUsed);
    }
}

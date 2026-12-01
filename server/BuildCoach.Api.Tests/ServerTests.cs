using System.Net;
using System.Net.Http.Json;
using System.Text.Json;

namespace BuildCoach.Api.Tests;

// Tests for the parts that matter once the site is public: the status check, no server key, and the rate limit.
public class ServerTests
{
    [Fact]
    public async Task Status_says_free_tries_are_on_when_the_server_has_a_key()
    {
        HttpClient client = new TestApp().CreateClient();

        JsonElement status = await client.GetFromJsonAsync<JsonElement>("/api/status");

        Assert.True(status.GetProperty("freeTries").GetBoolean());
        Assert.Equal(5, status.GetProperty("freeUses").GetInt32());
    }

    [Fact]
    public async Task Status_says_free_tries_are_off_without_a_server_key()
    {
        HttpClient client = new TestApp(serverKey: null).CreateClient();

        JsonElement status = await client.GetFromJsonAsync<JsonElement>("/api/status");

        Assert.False(status.GetProperty("freeTries").GetBoolean());
    }

    [Fact]
    public async Task Without_a_server_key_a_request_needs_the_users_own_key()
    {
        TestApp app = new(serverKey: null);
        HttpClient client = app.CreateClient();
        object body = new { code = "print('hi')", language = "Python" };

        HttpResponseMessage withoutKey = await client.PostAsJsonAsync("/api/improve", body);
        Assert.Equal(HttpStatusCode.ServiceUnavailable, withoutKey.StatusCode);

        HttpResponseMessage withKey = await client.PostAsJsonAsync("/api/improve",
            new { code = "print('hi')", language = "Python", userApiKey = "user-key" });
        Assert.Equal(HttpStatusCode.OK, withKey.StatusCode);
        Assert.Equal("user-key", app.FakeModel.LastApiKeyUsed);
    }

    [Fact]
    public async Task Too_many_requests_in_a_minute_are_turned_away()
    {
        HttpClient client = new TestApp().CreateClient();
        HttpResponseMessage? response = null;

        // The limit is 20 a minute, so the 21st request should be refused.
        for (int i = 0; i < 21; i++)
        {
            response = await client.PostAsJsonAsync("/api/explain", new { code = "" });
        }

        Assert.Equal(HttpStatusCode.TooManyRequests, response!.StatusCode);
        JsonElement error = await response.Content.ReadFromJsonAsync<JsonElement>();
        Assert.Contains("Slow down", error.GetProperty("error").GetString());
    }
}

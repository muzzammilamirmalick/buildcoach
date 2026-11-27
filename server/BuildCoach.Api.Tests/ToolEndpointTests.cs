using System.Net;
using System.Net.Http.Json;
using System.Text.Json;

namespace BuildCoach.Api.Tests;

// One basic test per tool: a good request returns the model's JSON in the right shape.
public class ToolEndpointTests
{
    private readonly TestApp app = new();

    // Posts the body and checks the reply came back unchanged and has the field the page needs.
    private async Task AssertReturnsReply(string path, object body, string expectedReply, string fieldToCheck)
    {
        HttpClient client = app.CreateClient();

        HttpResponseMessage response = await client.PostAsJsonAsync(path, body);
        string json = await response.Content.ReadAsStringAsync();

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal(expectedReply, json);

        using JsonDocument document = JsonDocument.Parse(json);
        Assert.True(document.RootElement.TryGetProperty(fieldToCheck, out _));
    }

    [Fact]
    public async Task Explain_returns_blocks()
    {
        object body = new { code = "let total = a + b;", selection = "a + b", language = "JavaScript" };

        await AssertReturnsReply("/api/explain", body, FakeReplies.Explain, "blocks");

        // The selected part should be passed on so the model can focus on it.
        Assert.Contains("<selection>", app.FakeModel.LastUserMessage);
    }

    [Fact]
    public async Task Explain_without_code_returns_bad_request()
    {
        HttpClient client = app.CreateClient();

        HttpResponseMessage response = await client.PostAsJsonAsync("/api/explain", new { code = "", language = "" });

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Translate_returns_steps()
    {
        object body = new { description = "A button that counts how many times it was clicked", stack = "React (JavaScript)" };

        await AssertReturnsReply("/api/translate", body, FakeReplies.Translate, "steps");
    }

    [Fact]
    public async Task Improve_returns_a_score()
    {
        object body = new { code = "def f(x): return x*2", language = "Python" };

        await AssertReturnsReply("/api/improve", body, FakeReplies.Improve, "score");
    }

    [Fact]
    public async Task Debug_returns_the_fix()
    {
        object body = new { code = "for i in range(len(a) + 1): print(a[i])", error = "IndexError", expected = "Print every item" };

        await AssertReturnsReply("/api/debug", body, FakeReplies.Debug, "the_fix");
    }

    [Fact]
    public async Task Debug_needs_an_error_or_what_was_expected()
    {
        HttpClient client = app.CreateClient();

        HttpResponseMessage response = await client.PostAsJsonAsync("/api/debug", new { code = "print(x)", error = "", expected = "" });

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Comment_returns_commented_code()
    {
        object body = new { code = "print('hi')", language = "Python" };

        await AssertReturnsReply("/api/comment", body, FakeReplies.Comment, "commented_code");
    }
}

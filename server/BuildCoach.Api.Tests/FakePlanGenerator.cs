using BuildCoach.Api.Models;
using BuildCoach.Api.Services;

namespace BuildCoach.Api.Tests;

// Stands in for the real model so tests are fast, free, and do not need a key.
public class FakePlanGenerator : IPlanGenerator
{
    public const string FakePlanJson = """{"projectTitle":"Test","overview":"A test plan","steps":[]}""";

    public string? LastApiKeyUsed { get; private set; }

    public Task<PlanResult> GeneratePlanAsync(PlanRequest request, string apiKey)
    {
        LastApiKeyUsed = apiKey;
        return Task.FromResult(PlanResult.Success(FakePlanJson));
    }
}

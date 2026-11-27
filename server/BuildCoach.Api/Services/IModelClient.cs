using BuildCoach.Api.Models;

namespace BuildCoach.Api.Services;

// An interface so the tests can swap in a fake and never call the real model.
public interface IModelClient
{
    Task<ModelResult> AskAsync(string promptFileName, string userMessage, string apiKey);
}

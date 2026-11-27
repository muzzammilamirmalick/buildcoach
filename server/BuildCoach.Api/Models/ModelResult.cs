namespace BuildCoach.Api.Models;

// What the model client hands back: either the JSON reply, or an error to show the user.
public class ModelResult
{
    public bool Succeeded { get; private init; }
    public string Json { get; private init; } = "";
    public int ErrorStatusCode { get; private init; }
    public string ErrorMessage { get; private init; } = "";

    public static ModelResult Success(string json)
    {
        return new ModelResult { Succeeded = true, Json = json };
    }

    public static ModelResult Failure(int statusCode, string message)
    {
        return new ModelResult { Succeeded = false, ErrorStatusCode = statusCode, ErrorMessage = message };
    }
}

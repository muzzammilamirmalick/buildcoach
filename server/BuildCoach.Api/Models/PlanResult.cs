namespace BuildCoach.Api.Models;

// What a plan generator hands back: either the plan JSON, or an error to show the user.
public class PlanResult
{
    public bool Succeeded { get; private init; }
    public string PlanJson { get; private init; } = "";
    public int ErrorStatusCode { get; private init; }
    public string ErrorMessage { get; private init; } = "";

    public static PlanResult Success(string planJson)
    {
        return new PlanResult { Succeeded = true, PlanJson = planJson };
    }

    public static PlanResult Failure(int statusCode, string message)
    {
        return new PlanResult { Succeeded = false, ErrorStatusCode = statusCode, ErrorMessage = message };
    }
}

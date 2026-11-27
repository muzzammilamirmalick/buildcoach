namespace BuildCoach.Api.Services;

// Keeps track of how many free plans one visitor has used with the server's key.
// The count lives in the visitor's session, so it resets if they clear their cookies.
// That is fine for a small project. It only needs to stop casual overuse.
public static class FreePlanLimit
{
    public const int FreePlansPerSession = 5;

    private const string SessionKey = "FreePlansUsed";

    public static bool HasPlansLeft(ISession session)
    {
        return GetPlansUsed(session) < FreePlansPerSession;
    }

    public static void UseOnePlan(ISession session)
    {
        session.SetInt32(SessionKey, GetPlansUsed(session) + 1);
    }

    private static int GetPlansUsed(ISession session)
    {
        return session.GetInt32(SessionKey) ?? 0;
    }
}

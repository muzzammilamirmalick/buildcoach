namespace BuildCoach.Api.Services;

// Keeps track of how many free requests one visitor has made with the server's key.
// The count is shared by every tool, so 5 free uses means 5 in total, not 5 per tool.
// It lives in the visitor's session, so it resets if they clear their cookies.
// That is fine for a small project. It only needs to stop casual overuse.
public static class FreeUseLimit
{
    public const int FreeUsesPerSession = 5;

    private const string SessionKey = "FreeUsesSpent";

    public static bool HasUsesLeft(ISession session)
    {
        return GetUsesSpent(session) < FreeUsesPerSession;
    }

    public static void SpendOneUse(ISession session)
    {
        session.SetInt32(SessionKey, GetUsesSpent(session) + 1);
    }

    private static int GetUsesSpent(ISession session)
    {
        return session.GetInt32(SessionKey) ?? 0;
    }
}

namespace BuildCoach.Api.Tests;

// Sample model replies, one per tool, in the same JSON shape each prompt file asks for.
public static class FakeReplies
{
    public const string Plan = """
        {"project":"To-do list","summary":"A small to-do app.","stack":["React"],"prerequisites":["Node.js"],
         "steps":[{"id":1,"title":"Set up","concept":"c","why":"w","code":"x","code_explained":"e","your_turn":"t","check":"k"}],
         "next_ideas":["Add due dates"]}
        """;

    public const string Explain = """
        {"summary":"Adds two numbers.",
         "blocks":[{"code":"a + b","plain":"Adds them.","terms":[{"word":"operator","meaning":"a symbol that does something"}]}],
         "beginner_note":"Watch the types."}
        """;

    public const string Translate = """
        {"summary":"A button that counts clicks.","stack":["React"],
         "steps":[{"id":1,"title":"Add state","concept":"c","why":"w","code":"x","code_explained":"e","your_turn":"t","check":"k"}],
         "note":"Try a reset button next."}
        """;

    public const string Improve = """
        {"score":7,"score_reason":"Mostly clear.","overall":"Easy to follow.",
         "suggestions":[{"issue":"Short names","why":"Hard to read","before":"x","after":"total","plain":"Use clear names."}],
         "keep":["Small functions"]}
        """;

    public const string Debug = """
        {"likely_cause":"Off by one.","how_it_happens":"The loop goes one too far.",
         "find_it":["Print the index each time"],
         "the_fix":{"explain":"Stop one earlier.","hint":"The loop condition","your_turn":"Change the comparison"},
         "prevent":"Check loop ends."}
        """;

    public const string Comment = """
        {"language":"Python","commented_code":"# Say hello\nprint('hi')"}
        """;
}

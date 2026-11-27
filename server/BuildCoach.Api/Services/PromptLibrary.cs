namespace BuildCoach.Api.Services;

// Reads the prompt text files that sit in the project folder.
public class PromptLibrary
{
    private readonly string promptFolder;

    public PromptLibrary(IWebHostEnvironment environment)
    {
        promptFolder = environment.ContentRootPath;
        CheckAllPromptsExist();
    }

    // Read fresh on every call, so edits to a prompt file apply without restarting the API.
    public string Read(string fileName)
    {
        return File.ReadAllText(Path.Combine(promptFolder, fileName));
    }

    // Better to fail at startup with a clear message than on someone's first request.
    private void CheckAllPromptsExist()
    {
        foreach (string fileName in PromptFiles.All)
        {
            string path = Path.Combine(promptFolder, fileName);

            if (!File.Exists(path))
            {
                throw new FileNotFoundException($"Missing prompt file: {path}");
            }
        }
    }
}

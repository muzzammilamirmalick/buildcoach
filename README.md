# buildcoach

buildcoach helps you learn to code by building and understanding things yourself, instead of having AI do it for you.

You could ask any AI chat to write the code, and it would. But then you have code you cannot explain. buildcoach explains things in plain, beginner friendly words, one small piece at a time, and leaves the actual building to you.

![The buildcoach home page, with Pip the guide and the six tools](docs/screenshots/home.webp)

**Try it live:** https://buildcoach.azurewebsites.net. You need your own Anthropic API key, which you can get at https://console.anthropic.com. The site is on Azure's free tier, so the first visit after a quiet spell can take a few seconds to wake up.

**Tech stack:** React and Vite on the front end, a C# ASP.NET Core minimal API on .NET 10, the Claude API, xUnit tests and a GitHub Actions pipeline.

## The six tools

| Tool | What it does | Endpoint | Prompt file |
| --- | --- | --- | --- |
| Build a project | Turns a project idea into small steps you build yourself | `POST /api/plan` | `CoachPrompt.txt` |
| Explain code | Explains pasted code block by block, or just the part you highlight | `POST /api/explain` | `ExplainPrompt.txt` |
| Turn an idea into code | Shows you how to write one feature you describe in plain words | `POST /api/translate` | `TranslatePrompt.txt` |
| Improve code | Gives a readability score and small suggestions with before and after | `POST /api/improve` | `ImprovePrompt.txt` |
| Debug | Helps you find the cause of a bug and fix it yourself | `POST /api/debug` | `DebugPrompt.txt` |
| Add comments | Returns your code with short, helpful comments added | `POST /api/comment` | `CommentPrompt.txt` |

## How it is put together

```
buildcoach/
  client/                          React app built with Vite
    src/pages/                     One page per tool, plus the home page
    src/results/                   Shows each tool's answer
    src/components/                Pieces shared by the pages (nav, forms, steps, spinner)
  server/
    BuildCoach.Api/                ASP.NET Core minimal API
      *Prompt.txt                  One prompt per tool. Edit these freely.
      appsettings.json             Model name, base URL and token limit
      Endpoints/ToolEndpoints.cs   All six endpoints
      Services/ToolRunner.cs       The steps every endpoint shares (key, free limit, model call)
      Models/                      One request class per tool, with its input checks
    BuildCoach.Api.Tests/          Tests for every endpoint, the status check and the rate limit
```

The backend has one job: it holds the API key and calls the model. The frontend never sees the server key.

## What you need

- .NET 10 SDK (`dotnet --version` to check)
- Node.js and npm (`node --version` to check)

On a Mac with Homebrew:

```
brew install --cask dotnet-sdk
brew install node
```

On Windows, install the .NET SDK from https://dotnet.microsoft.com/download and Node.js (the LTS version) from https://nodejs.org.

## Setting the API key on a new machine

The server uses an Anthropic API key. You can get one at https://console.anthropic.com. The key is never stored in the code or in git. Pick one of these:

**Option 1: user secrets (good for your own computer)**

```
cd server/BuildCoach.Api
dotnet user-secrets set "ANTHROPIC_API_KEY" "sk-ant-your-key-here"
```

User secrets are kept in your user folder, outside the project, so they can never be committed. They only load when the app runs in Development, which is the default for `dotnet run`.

**Option 2: an environment variable**

Mac or Linux:

```
export ANTHROPIC_API_KEY="sk-ant-your-key-here"
```

Windows (PowerShell):

```
$env:ANTHROPIC_API_KEY = "sk-ant-your-key-here"
```

If no server key is set, the app still works for anyone who types their own key into a form.

## Running it locally

You need two terminals.

**Terminal 1, the API:**

```
cd server/BuildCoach.Api
dotnet run
```

It runs at http://localhost:5080.

**Terminal 2, the frontend:**

```
cd client
npm install
npm run dev
```

Open http://localhost:5173. Vite forwards every `/api` call to the backend, so you do not need to set up CORS.

## Trying each tool

Use the nav at the top to switch tools.

- **Build a project:** describe an app, for example "a to-do list where I can tick off tasks", pick a stack and level, then click "Make my plan". Work through the steps with "Show code" and "I did this, next step". Your place is saved if you refresh.
- **Explain code:** paste some code and click "Explain my code". To explain only part of it, highlight that part in the box first. The button changes to "Explain the highlighted part".
- **Turn an idea into code:** describe one thing you want, for example "when I click a button, show how many times it has been clicked", pick a stack, then click "Show me how".
- **Improve code:** paste some code and click "Check my code". You get a score out of 10, suggestions with before and after, and a list of what to keep doing.
- **Debug:** paste the broken code, then add the error message, what you expected to happen, or both. Click "Help me find the bug".
- **Add comments:** paste some code and click "Add comments". Use "Copy code" to copy the result.

## The fun parts

- **Pip** is the little guide who cheers you on when you finish a step or a plan, and keeps you company when something goes wrong.
- **Points, levels, streaks and badges** are saved in your browser. Click the ⭐ Lv 🔥 chip in the top bar to see your achievements. You earn points for finishing steps and plans, and for using the other tools.
- **While you wait** for an answer, you get rotating fun facts and things to try, plus a quick mini game: either "Catch the bug" or "Guess the output". When the answer is ready, a "Your result is ready" button appears, so you can finish your round first.
- **Light and dark mode** with the 🌙 / ☀️ button. **Sound effects** are off until you turn them on with the 🔇 button.
- Press **Ctrl + Enter** (or Cmd + Enter on a Mac) to send any form.
- Big animations and confetti turn off if your device is set to reduce motion, and when printing.

Where things live in `client/src/`:

| Folder | What is in it |
| --- | --- |
| `content/` | Fun facts, suggestions, home page tips and Pip's lines. Add your own. |
| `game/` | Points, levels, streaks and badges |
| `minigames/` | The two mini games and the quiz questions |
| `sound/` | The sound effects, made in the browser, no audio files |

## Running the tests

```
cd server/BuildCoach.Api.Tests
dotnet test
```

The tests use a fake model, so they do not need an API key and do not cost anything.

## How the key and free tries work

- If the user types their own key into a form, the server uses it for that one request only. It is not logged or saved anywhere, on the server or in the browser. The key is kept in the page's memory while the tab is open, so it only has to be typed once.
- Without their own key, the server key is used, and each visitor gets 5 free tries in total across all six tools. The count is kept in a session cookie, so clearing cookies resets it. That is enough to stop casual overuse, but it is not a hard limit.
- If the server has no key, like the live site, every visitor brings their own. The page asks `GET /api/status` whether free tries are on offer and changes the key field to match.
- Each visitor can send 20 requests a minute. Change it under `RateLimit` in `appsettings.json`.

## Deploying

The live site is one Azure App Service (Linux, free F1 tier, .NET 10). The API serves the built React app from `wwwroot`, so the page and the API share one address. HTTPS only is turned on, and no server key is set, so visitors use their own.

To deploy a new version, sign in with `az login`, then from the repo root:

```
cd client && npm ci && npm run build && cd ..
rm -rf server/BuildCoach.Api/wwwroot && cp -r client/dist server/BuildCoach.Api/wwwroot
dotnet publish server/BuildCoach.Api -c Release -o publish
cd publish && zip -r ../buildcoach.zip . && cd ..
az webapp deploy -g buildcoach-rg -n buildcoach --src-path buildcoach.zip --type zip
```

`wwwroot/`, `publish/` and the zip are ignored by git.

## Changing the model or the prompts

- To use a different model or base URL, edit the `Llm` section in `server/BuildCoach.Api/appsettings.json`. It is set to `claude-sonnet-5-5`.
- To change how a tool behaves, edit its prompt file in `server/BuildCoach.Api/`. The API reads the file on every request, so changes apply right away. Keep the JSON shape at the bottom of each prompt the same, because the page for that tool expects it. If you do change a shape, update the matching file in `client/src/results/` and the sample in `server/BuildCoach.Api.Tests/FakeReplies.cs`.

## Saved progress

Your current "Build a project" plan and step are saved in the browser's localStorage, so a refresh does not lose them. Click "Start a new project" to clear them. The other tools do not save anything.

## What I learned

- **Keeping a secret on the server.** The API key only ever lives in user secrets or an environment variable. The browser never sees it, and request classes are plain classes instead of records so a key can never end up in a log through `ToString()`.
- **One shared path for six endpoints.** Every tool goes through the same `ToolRunner`: check the input, pick the key, check the free limit, call the model, return the JSON. Adding a tool is one request class, one prompt file and one line in `ToolEndpoints.cs`.
- **Not trusting the model's output.** Replies are checked for refusals, cut off answers, stray code fences and invalid JSON before they reach the page, so the frontend never crashes on a bad answer.
- **Testing without paying for it.** The model sits behind an `IModelClient` interface, so the tests swap in a fake and run every endpoint without an API key.
- **Designing for beginners.** Plain words, one small step at a time, and small rewards (points, streaks, a mini game while you wait) to keep people building instead of copying.

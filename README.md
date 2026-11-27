# buildcoach

buildcoach helps you learn to build your own coding project step by step, instead of having AI write it for you.

You describe what you want to build, pick a stack and your skill level, and get a plan split into small steps. Each step explains the idea and why it matters first. You only see the code when you ask for it, and you move on once you have done the step yourself.

## How it is put together

```
buildcoach/
  client/                      React app built with Vite
  server/
    BuildCoach.Api/            ASP.NET Core minimal API
      CoachPrompt.txt          The system prompt for the coach. Edit this freely.
      appsettings.json         Model name, base URL and token limit
    BuildCoach.Api.Tests/      Tests for the /api/plan endpoint
```

The backend has one job: it holds the API key and calls the model. The frontend never sees the server key.

## What you need

- .NET SDK (`dotnet --version` to check)
- Node.js and npm (`node --version` to check)

On a Mac with Homebrew:

```
brew install --cask dotnet-sdk
brew install node
```

## Setting the API key on a new machine

The server uses an Anthropic API key. You can get one at https://console.anthropic.com. The key is never stored in the code or in git. Pick one of these:

**Option 1: user secrets (good for your own laptop)**

```
cd server/BuildCoach.Api
dotnet user-secrets set "ANTHROPIC_API_KEY" "sk-ant-your-key-here"
```

User secrets are kept in your home folder (`~/.microsoft/usersecrets/`), outside the project, so they can never be committed. They only load when the app runs in Development, which is the default for `dotnet run`.

**Option 2: an environment variable**

```
export ANTHROPIC_API_KEY="sk-ant-your-key-here"
```

Add that line to `~/.zshrc` if you want it to stick.

If no server key is set, the app still works for anyone who types their own key into the form.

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

Open the address Vite prints, usually http://localhost:5173. Vite forwards every `/api` call to the backend, so you do not need to set up CORS.

## Running the tests

```
cd server/BuildCoach.Api.Tests
dotnet test
```

The tests use a fake plan generator, so they do not need an API key and do not cost anything.

## How the key and free plans work

- If the user types their own key in the form, the server uses it for that one request only. It is not logged or saved anywhere, on the server or in the browser.
- Without their own key, the server key is used, and each visitor gets 5 free plans. The count is kept in a session cookie, so clearing cookies resets it. That is enough to stop casual overuse, but it is not a hard limit.

## Changing the model or the prompt

- To use a different model or base URL, edit the `Llm` section in `server/BuildCoach.Api/appsettings.json`.
- To change how the coach behaves, edit `server/BuildCoach.Api/CoachPrompt.txt` and restart the API. Keep the JSON format part of the prompt the same, because the frontend expects that shape:

```json
{
  "project": "...",
  "summary": "...",
  "stack": ["..."],
  "prerequisites": ["..."],
  "steps": [
    {
      "id": 1,
      "title": "...",
      "concept": "...",
      "why": "...",
      "code": "...",
      "code_explained": "...",
      "your_turn": "...",
      "check": "..."
    }
  ],
  "next_ideas": ["..."]
}
```

## Saved progress

Your current plan and step are saved in the browser's localStorage, so a refresh does not lose them. Click "Start a new project" to clear them.

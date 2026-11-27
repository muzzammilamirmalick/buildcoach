// Asks the backend for a plan. Throws an Error with a readable message if it fails.
export async function requestPlan({ idea, stack, level, userApiKey }) {
  const body = { idea, stack, level };

  // Only send the key field when the user actually typed one.
  if (userApiKey.trim() !== "") {
    body.userApiKey = userApiKey.trim();
  }

  let response;
  try {
    response = await fetch("/api/plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("Could not reach the server. Is the API running?");
  }

  const data = await readJson(response);

  if (!response.ok) {
    throw new Error(data?.error ?? "Something went wrong. Please try again.");
  }

  if (!isUsablePlan(data)) {
    throw new Error("The plan came back in a shape this app does not understand. Check CoachPrompt.txt.");
  }

  return data;
}

async function readJson(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

// The app needs at least one step to work with.
function isUsablePlan(plan) {
  return plan !== null && Array.isArray(plan.steps) && plan.steps.length > 0;
}

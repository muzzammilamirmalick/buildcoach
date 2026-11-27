// Sends a request to one of the backend tools. Throws an Error with a readable message if it fails.
export async function postToApi(path, body, userApiKey) {
  const fullBody = { ...body };

  // Only send the key field when the user actually typed one.
  if (userApiKey.trim() !== "") {
    fullBody.userApiKey = userApiKey.trim();
  }

  let response;
  try {
    response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fullBody),
    });
  } catch {
    throw new Error("Could not reach the server. Is the API running?");
  }

  const data = await readJson(response);

  if (!response.ok) {
    throw new Error(data?.error ?? "Something went wrong. Please try again.");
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

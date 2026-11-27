import { useState } from "react";
import { postToApi } from "../api/apiClient.js";

// Handles the loading, error and result state that every tool page needs.
// isUsableResult checks the reply has the fields the page is about to show,
// so a badly shaped reply shows an error instead of crashing the page.
export default function useToolRequest(path, isUsableResult) {
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function run(body, userApiKey) {
    setIsLoading(true);
    setErrorMessage("");
    setResult(null);

    try {
      const data = await postToApi(path, body, userApiKey);

      if (!isUsableResult(data)) {
        throw new Error("The answer came back in a shape this page does not understand. Please try again.");
      }

      setResult(data);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  return { result, isLoading, errorMessage, run };
}

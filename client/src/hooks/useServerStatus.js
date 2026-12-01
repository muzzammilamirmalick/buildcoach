import { useEffect, useState } from "react";

// Asks the server once whether it has its own API key, and shares the answer with every page.
// The public site has no server key, so visitors are asked for their own.
let statusRequest = null;

function fetchStatus() {
  statusRequest ??= fetch("/api/status")
    .then((response) => (response.ok ? response.json() : null))
    .catch(() => null);
  return statusRequest;
}

export default function useServerStatus() {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    let stillShowing = true;
    fetchStatus().then((result) => {
      if (stillShowing) {
        setStatus(result);
      }
    });
    return () => {
      stillShowing = false;
    };
  }, []);

  return status;
}

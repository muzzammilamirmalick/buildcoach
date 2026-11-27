import { useEffect, useState } from "react";

// Pages live in the address after "#/", like #/explain. Using the hash means
// we need no router library, and refreshing the browser keeps you on the same page.
function readPageFromAddress() {
  return window.location.hash.replace("#/", "").replace("#", "");
}

export default function useCurrentPage() {
  const [page, setPage] = useState(readPageFromAddress);

  useEffect(() => {
    function handleAddressChange() {
      setPage(readPageFromAddress());
      window.scrollTo(0, 0);
    }

    window.addEventListener("hashchange", handleAddressChange);
    return () => window.removeEventListener("hashchange", handleAddressChange);
  }, []);

  return page;
}

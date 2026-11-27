import { useState } from "react";
import NavBar from "./components/NavBar.jsx";
import useCurrentPage from "./hooks/useCurrentPage.js";
import HomePage from "./pages/HomePage.jsx";
import BuildPage from "./pages/BuildPage.jsx";
import ExplainPage from "./pages/ExplainPage.jsx";
import TranslatePage from "./pages/TranslatePage.jsx";
import ImprovePage from "./pages/ImprovePage.jsx";
import DebugPage from "./pages/DebugPage.jsx";
import CommentPage from "./pages/CommentPage.jsx";

const pagesByName = {
  build: BuildPage,
  explain: ExplainPage,
  translate: TranslatePage,
  improve: ImprovePage,
  debug: DebugPage,
  comment: CommentPage,
};

export default function App() {
  const currentPage = useCurrentPage();

  // Kept here so the user types their key once and every tool can use it.
  // It lives in memory only and is gone when the tab closes.
  const [userApiKey, setUserApiKey] = useState("");

  const Page = pagesByName[currentPage] ?? HomePage;

  return (
    <>
      <NavBar currentPage={currentPage} />
      <Page userApiKey={userApiKey} onApiKeyChange={setUserApiKey} />
    </>
  );
}

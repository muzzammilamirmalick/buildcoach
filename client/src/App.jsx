import { useState } from "react";
import NavBar from "./components/NavBar.jsx";
import Toaster from "./components/Toaster.jsx";
import useCurrentPage from "./hooks/useCurrentPage.js";
import AchievementsPage from "./pages/AchievementsPage.jsx";
import BuildPage from "./pages/BuildPage.jsx";
import CommentPage from "./pages/CommentPage.jsx";
import DebugPage from "./pages/DebugPage.jsx";
import ExplainPage from "./pages/ExplainPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import ImprovePage from "./pages/ImprovePage.jsx";
import TranslatePage from "./pages/TranslatePage.jsx";

const pagesByName = {
  build: BuildPage,
  explain: ExplainPage,
  translate: TranslatePage,
  improve: ImprovePage,
  debug: DebugPage,
  comment: CommentPage,
  achievements: AchievementsPage,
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

      {/* The key makes the page fade in fresh every time you switch tools. */}
      <div key={currentPage} className="page-enter">
        <Page userApiKey={userApiKey} onApiKeyChange={setUserApiKey} />
      </div>

      <Toaster />
    </>
  );
}

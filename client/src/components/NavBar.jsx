import { tools } from "../tools.js";
import GameStatus from "./GameStatus.jsx";
import PipFace from "./PipFace.jsx";
import SoundToggle from "./SoundToggle.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

export default function NavBar({ currentPage }) {
  return (
    <nav className="nav">
      <div className="nav-top">
        <a className="nav-home" href="#/">
          <PipFace />
          buildcoach
        </a>
        <div className="nav-controls">
          <GameStatus />
          <SoundToggle />
          <ThemeToggle />
        </div>
      </div>

      <div className="nav-links">
        {tools.map((tool) => (
          <a
            key={tool.page}
            href={`#/${tool.page}`}
            className={tool.page === currentPage ? "nav-link active" : "nav-link"}
            aria-current={tool.page === currentPage ? "page" : undefined}
          >
            {tool.name}
          </a>
        ))}
      </div>
    </nav>
  );
}

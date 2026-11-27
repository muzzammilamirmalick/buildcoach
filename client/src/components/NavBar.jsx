import { tools } from "../tools.js";

export default function NavBar({ currentPage }) {
  return (
    <nav className="nav">
      <a className="nav-home" href="#/">
        buildcoach
      </a>
      <div className="nav-links">
        {tools.map((tool) => (
          <a
            key={tool.page}
            href={`#/${tool.page}`}
            className={tool.page === currentPage ? "nav-link active" : "nav-link"}
          >
            {tool.name}
          </a>
        ))}
      </div>
    </nav>
  );
}

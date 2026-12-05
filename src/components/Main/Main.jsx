import React, { useEffect, useMemo, useRef, useState } from "react";
import "./Main.css";
import ProjectItem from "../ProjectItem/ProjectItem";

const projects = [
  {
    name: "MileMemo",
    subtitle: "Travel & Flight Tracking",
    category: "Frontend",
    status: "Live",
    link: "https://github.com/roeibaram/MileMemo",
    live: "https://roeibaram.github.io/MileMemo/",
    description:
      "Search flights by route/date, save personal trips, and persist travel data in localStorage with a clean interactive UI.",
    stack: ["React", "JavaScript", "API Integration", "BEM CSS"],
    points: [
      "Responsive component-based frontend with real-time state updates.",
      "Structured create/edit/manage flow for saved flight entries.",
      "Modular code organization for maintainability and reuse.",
    ],
  },
  {
    name: "WTWR",
    subtitle: "Weather-Based Clothing App",
    category: "Full Stack",
    status: "Live",
    link: "https://github.com/roeibaram/se_project_react",
    live: "https://roeibaram.github.io/se_project_react/",
    description:
      "Full-stack app that recommends clothing by current weather and lets users manage clothing cards with auth-enabled interactions.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    points: [
      "Backend APIs for users/items with full CRUD operations.",
      "Authentication, likes, and dynamic data-driven card rendering.",
      "Responsive UX with modal-based interactions and smooth flow.",
    ],
  },
  {
    name: "PetMatch",
    subtitle: "Pet Adoption Search",
    category: "Frontend",
    status: "Live",
    link: "https://github.com/roeibaram/petmatch",
    live: "https://roeibaram.github.io/petmatch/",
    description:
      "Browse and filter adoptable pets through API-powered search with a lightweight, user-friendly frontend experience.",
    stack: ["React", "External API", "Filtering", "State Management"],
    points: [
      "Third-party API integration for live pet data retrieval.",
      "Client-side filters by breed/location for better discovery.",
      "Realtime UI updates based on user interaction and search changes.",
    ],
  },
  {
    name: "Uleadz Call Listener",
    subtitle: "Consent-Based Call Transcription Prototype",
    category: "Full Stack",
    status: "In Development",
    link: "https://github.com/roeibaram/uleadz-call-listener",
    description:
      "A Chrome extension and local Node.js bridge that transcribes manually selected phone-tab and microphone audio with Groq Whisper.",
    stack: ["Chrome Extension", "Manifest V3", "Node.js", "WebSockets", "Groq Whisper"],
    points: [
      "Streams short speech segments through an authenticated loopback-only bridge.",
      "Keeps a bounded transcript history in the browser without writing data back to Uleadz.",
      "Includes a synthetic-audio test flow and explicit consent and privacy guidance.",
    ],
  },
  {
    name: "Spots",
    subtitle: "Photo Sharing UI",
    category: "Frontend",
    status: "Live",
    link: "https://github.com/roeibaram/se_project_spots",
    live: "https://roeibaram.github.io/se_project_spots/",
    description:
      "Responsive photo-sharing interface with profile editing, content actions, and scalable layout behavior across devices.",
    stack: ["JavaScript", "Responsive Design", "Grid Layout"],
    points: [
      "Fluid layout adaptation across desktop and mobile viewports.",
      "Clean profile/card interaction patterns with reusable styles.",
      "Simple, robust architecture focused on user clarity.",
    ],
  },
];

function Main() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortMode, setSortMode] = useState("manual");
  const [compactMode, setCompactMode] = useState(false);
  const [copyStatus, setCopyStatus] = useState("idle");
  const searchInputRef = useRef(null);

  useEffect(() => {
    function handleSearchShortcut(event) {
      const target = event.target;
      const isTyping = target instanceof HTMLElement
        && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

      if (event.key === "/" && !isTyping && !event.altKey && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleSearchShortcut);
    return () => window.removeEventListener("keydown", handleSearchShortcut);
  }, []);

  const filters = useMemo(
    () => ["All", ...new Set(projects.map((project) => project.category))],
    []
  );

  const filterCounts = useMemo(() => {
    return projects.reduce(
      (result, project) => {
        result[project.category] = (result[project.category] || 0) + 1;
        return result;
      },
      { All: projects.length }
    );
  }, []);

  const filteredProjects = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    const result = projects.filter((project) => {
      const matchesCategory =
        activeFilter === "All" || project.category === activeFilter;

      if (!matchesCategory) {
        return false;
      }

      if (!normalizedSearch) {
        return true;
      }

      const searchValue = [
        project.name,
        project.subtitle,
        project.category,
        project.status,
        project.description,
        project.stack.join(" "),
        project.points.join(" "),
      ]
        .join(" ")
        .toLowerCase();

      return searchValue.includes(normalizedSearch);
    });

    if (sortMode === "name") {
      return [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortMode === "stack") {
      return [...result].sort((a, b) => b.stack.length - a.stack.length);
    }

    return result;
  }, [activeFilter, searchQuery, sortMode]);

  const stackSummary = useMemo(() => {
    const stackCountMap = {};

    filteredProjects.forEach((project) => {
      project.stack.forEach((tech) => {
        stackCountMap[tech] = (stackCountMap[tech] || 0) + 1;
      });
    });

    return Object.entries(stackCountMap)
      .map(([tech, count]) => ({ tech, count }))
      .sort((a, b) => {
        if (b.count === a.count) {
          return a.tech.localeCompare(b.tech);
        }

        return b.count - a.count;
      })
      .slice(0, 8);
  }, [filteredProjects]);

  const hasActiveControls =
    activeFilter !== "All" ||
    searchQuery.trim() !== "" ||
    sortMode !== "manual" ||
    compactMode;

  const activeViewLabels = useMemo(() => {
    const labels = [
      activeFilter === "All" ? "All categories" : activeFilter,
      sortMode === "manual"
        ? "Default order"
        : sortMode === "name"
        ? "Name A-Z"
        : "Largest stack first",
      compactMode ? "Compact cards" : "Detailed cards",
    ];

    if (searchQuery.trim()) {
      labels.splice(1, 0, `Search: ${searchQuery.trim()}`);
    }

    return labels;
  }, [activeFilter, compactMode, searchQuery, sortMode]);

  const viewMetrics = useMemo(() => {
    const liveCount = filteredProjects.filter(
      (project) => project.status === "Live"
    ).length;
    const frontendCount = filteredProjects.filter(
      (project) => project.category === "Frontend"
    ).length;
    const fullStackCount = filteredProjects.filter(
      (project) => project.category === "Full Stack"
    ).length;

    return [
      { label: "Live in view", value: liveCount },
      { label: "Frontend", value: frontendCount },
      { label: "Full Stack", value: fullStackCount },
    ];
  }, [filteredProjects]);

  const handleResetView = () => {
    setActiveFilter("All");
    setSearchQuery("");
    setSortMode("manual");
    setCompactMode(false);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("roeibaram37@gmail.com");
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }

    window.setTimeout(() => setCopyStatus("idle"), 2000);
  };

  return (
    <main className="main" id="main-content" tabIndex="-1">
      <section id="projects" className="main__section main__section--projects">
        <div className="main__section-head">
          <h2 className="main__title">Featured Projects</h2>

          <div className="main__tools">
            <ul className="main__filters" aria-label="Project category filters">
              {filters.map((filter) => (
                <li key={filter}>
                  <button
                    type="button"
                    aria-pressed={activeFilter === filter}
                    className={
                      activeFilter === filter
                        ? "main__filter-btn main__filter-btn_active"
                        : "main__filter-btn"
                    }
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter} ({filterCounts[filter] || 0})
                  </button>
                </li>
              ))}
            </ul>

            <div className="main__search-wrap">
              <input
                ref={searchInputRef}
                type="search"
                className="main__search-input"
                aria-label="Search projects by name, category, status, description, features, or technology stack"
                placeholder="Search projects... (press /)"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
              {searchQuery ? (
                <button
                  type="button"
                  className="main__search-clear"
                  onClick={() => setSearchQuery("")}
                >
                  Clear
                </button>
              ) : null}
            </div>

            <div className="main__view-row">
              <label className="main__sort-label">
                Sort:
                <select
                  className="main__sort-select"
                  value={sortMode}
                  onChange={(event) => setSortMode(event.target.value)}
                >
                  <option value="manual">Default</option>
                  <option value="name">Name (A-Z)</option>
                  <option value="stack">Largest Stack</option>
                </select>
              </label>

              <label className="main__compact-toggle">
                <input
                  type="checkbox"
                  checked={compactMode}
                  onChange={(event) => setCompactMode(event.target.checked)}
                />
                Compact cards
              </label>

              {hasActiveControls ? (
                <button
                  type="button"
                  className="main__reset-btn"
                  onClick={handleResetView}
                >
                  Reset view
                </button>
              ) : null}
            </div>
          </div>
        </div>

        <p className="main__results" role="status">
          Showing {filteredProjects.length} of {projects.length} projects.
        </p>

        <ul className="main__active-view" aria-label="Active project view settings">
          {activeViewLabels.map((label) => (
            <li key={label}>{label}</li>
          ))}
        </ul>

        <ul className="main__metrics" aria-label="Current project metrics">
          {viewMetrics.map((metric) => (
            <li key={metric.label}>
              <span>{metric.value}</span>
              {metric.label}
            </li>
          ))}
        </ul>

        {stackSummary.length ? (
          <div className="main__stack-summary">
            <p>Top stack in this view:</p>
            <ul>
              {stackSummary.map((item) => (
                <li key={item.tech}>
                  {item.tech}
                  <span>{item.count}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {filteredProjects.length ? (
          <ul className="main__projects">
            {filteredProjects.map((project, index) => (
              <ProjectItem
                key={project.name}
                project={project}
                index={index}
                compactMode={compactMode}
              />
            ))}
          </ul>
        ) : (
          <p className="main__empty">No matching projects found. Try a different keyword.</p>
        )}
      </section>

      <section id="contact" className="main__section main__section--contact">
        <h2 className="main__title">Contact</h2>
        <ul className="main__contact-list">
          <li className="main__contact-email">
            <a href="mailto:roeibaram37@gmail.com">roeibaram37@gmail.com</a>
            <button
              type="button"
              className="main__copy-btn"
              onClick={handleCopyEmail}
            >
              {copyStatus === "copied" ? "Copied" : copyStatus === "failed" ? "Retry" : "Copy"}
            </button>
          </li>
          <li>
            <a href="tel:+14709072448">470-907-2448</a>
          </li>
          <li>
            <a href="https://github.com/roeibaram" target="_blank" rel="noreferrer">
              github.com/roeibaram
            </a>
          </li>
        </ul>
        <p className="main__copy-status" aria-live="polite">
          {copyStatus === "copied"
            ? "Email copied to clipboard."
            : copyStatus === "failed"
            ? "Could not copy automatically. Select the email address to copy it manually."
            : ""}
        </p>
      </section>
    </main>
  );
}

export default Main;

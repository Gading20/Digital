"use client";

import { useState } from "react";
import { projects } from "../lib/site";
import ProjectCard from "./project-card";

const categories = ["Semua", ...Array.from(new Set(projects.map((project) => project.category)))];

export default function PortfolioGrid() {
  const [active, setActive] = useState("Semua");
  const shown = active === "Semua" ? projects : projects.filter((project) => project.category === active);

  return (
    <>
      <div className="filter-row" role="group" aria-label="Filter kategori portofolio">
        {categories.map((category) => {
          const count =
            category === "Semua"
              ? projects.length
              : projects.filter((project) => project.category === category).length;
          return (
            <button
              key={category}
              type="button"
              className={`chip${active === category ? " chip-active" : ""}`}
              aria-pressed={active === category}
              onClick={() => setActive(category)}
            >
              {category} <small>{count}</small>
            </button>
          );
        })}
      </div>
      <div className={`portfolio-grid${active === "Semua" ? " portfolio-grid-all" : ""}`}>
        {shown.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            featured={active === "Semua" && index === 0}
          />
        ))}
      </div>
    </>
  );
}

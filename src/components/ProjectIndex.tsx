"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { Category, Project, SortDirection, SortField } from "@/types";
import { formatCategories, projectHasCategory } from "@/types";
import { CategoryFilter } from "./CategoryFilter";
import { ProjectDetail } from "./ProjectDetail";
import { useColorTheme } from "./ColorThemeProvider";
import { compareTags, getColorForTag } from "@/lib/colors";

interface Props {
  projects: Project[];
  categories: Category[];
}

function SortArrow({
  field,
  activeField,
  direction,
}: {
  field: SortField;
  activeField: SortField;
  direction: SortDirection;
}) {
  if (field !== activeField) return <span className="sort-arrow inactive">↑</span>;
  return (
    <span className="sort-arrow">{direction === "asc" ? "↑" : "↓"}</span>
  );
}

function compareProjects(
  a: Project,
  b: Project,
  field: SortField,
  direction: SortDirection,
): number {
  let result = 0;

  switch (field) {
    case "tag":
      result = compareTags(a.tag, b.tag);
      break;
    case "title":
      result = a.title.localeCompare(b.title);
      break;
    case "year":
      result = a.year.localeCompare(b.year);
      break;
  }

  return direction === "asc" ? result : -result;
}

const DETAIL_TRANSITION_MS = 250;

function useCollapse(open: boolean, duration = DETAIL_TRANSITION_MS) {
  const [rendered, setRendered] = useState(open);
  const [expanded, setExpanded] = useState(open);

  useEffect(() => {
    if (open) {
      setRendered(true);
      const frame = requestAnimationFrame(() => {
        requestAnimationFrame(() => setExpanded(true));
      });
      return () => cancelAnimationFrame(frame);
    }

    setExpanded(false);
  }, [open]);

  useEffect(() => {
    if (open || !rendered) return;

    const timer = window.setTimeout(() => setRendered(false), duration);
    return () => window.clearTimeout(timer);
  }, [open, rendered, duration]);

  return { rendered, expanded };
}

function CollapsibleDetailPanel({
  open,
  children,
}: {
  open: boolean;
  children: ReactNode;
}) {
  const { rendered, expanded } = useCollapse(open);

  if (!rendered) return null;

  return (
    <div className={`detail-panel ${expanded ? "open" : ""}`}>
      <div className="detail-panel-inner">{children}</div>

      <style jsx>{`
        .detail-panel {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          transform: translateY(-4px);
          transition:
            grid-template-rows 0.25s ease,
            opacity 0.25s ease,
            transform 0.25s ease;
        }

        .detail-panel.open {
          grid-template-rows: 1fr;
          opacity: 1;
          transform: translateY(0);
        }

        .detail-panel-inner {
          overflow: hidden;
          min-height: 0;
        }
      `}</style>
    </div>
  );
}

export function ProjectIndex({ projects, categories }: Props) {
  const { pack } = useColorTheme();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [sortField, setSortField] = useState<SortField>("tag");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);

  const filteredProjects = useMemo(() => {
    if (!selectedCategoryId) return projects;
    return projects.filter((p) => projectHasCategory(p, selectedCategoryId));
  }, [projects, selectedCategoryId]);

  const sortedProjects = useMemo(
    () =>
      [...filteredProjects].sort((a, b) =>
        compareProjects(a, b, sortField, sortDirection),
      ),
    [filteredProjects, sortField, sortDirection],
  );

  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const toggleProject = (id: string) => {
    setActiveId((current) => (current === id ? null : id));
  };

  const handleCategorySelect = (id: string | null) => {
    setSelectedCategoryId(id);
    setFilterOpen(false);
    setActiveId(null);
  };

  return (
    <div className="project-index">
      <div className="table-header">
        <button className="col col-tag" onClick={() => handleSort("tag")}>
          tag <SortArrow field="tag" activeField={sortField} direction={sortDirection} />
        </button>
        <button className="col col-title" onClick={() => handleSort("title")}>
          projects{" "}
          <SortArrow field="title" activeField={sortField} direction={sortDirection} />
        </button>
        <button className="col col-year" onClick={() => handleSort("year")}>
          year <SortArrow field="year" activeField={sortField} direction={sortDirection} />
        </button>
        <div className="col col-categories">
          <CategoryFilter
            categories={categories}
            selectedId={selectedCategoryId}
            isOpen={filterOpen}
            onToggle={() => setFilterOpen((open) => !open)}
            onSelect={handleCategorySelect}
            onClose={() => setFilterOpen(false)}
          />
        </div>
      </div>

      <div className="table-body">
        {sortedProjects.map((project) => {
          const isActive = activeId === project._id;
          const isDimmed = activeId !== null && !isActive;
          const tagColor = getColorForTag(project.tag, pack);

          return (
            <div key={project._id} className="table-row-wrapper">
              <button
                className={`table-row ${isActive ? "active" : ""} ${isDimmed ? "dimmed" : ""}`}
                style={
                  !isDimmed && tagColor ? { color: tagColor } : undefined
                }
                onClick={() => toggleProject(project._id)}
                aria-expanded={isActive}
              >
                <span className="col col-tag">{project.tag}</span>
                <span className="col col-title">
                  {project.title}
                  {project.subtitle && (
                    <>
                      {" "}
                      <span className="subtitle">| {project.subtitle}</span>
                    </>
                  )}
                </span>
                <span className="col col-year">{project.year}</span>
                <span className="col col-categories">
                  {formatCategories(project.categories)}
                </span>
              </button>

              <CollapsibleDetailPanel open={isActive}>
                <ProjectDetail project={project} />
              </CollapsibleDetailPanel>
            </div>
          );
        })}
      </div>

      <style jsx>{`
        .project-index {
          width: 100%;
        }

        .table-header,
        .table-row {
          display: grid;
          grid-template-columns:
            var(--table-col-tag)
            var(--table-col-projects)
            var(--table-col-year)
            var(--table-col-categories);
          gap: var(--table-gap);
          align-items: baseline;
          text-align: left;
          width: 100%;
        }

        .table-header {
          padding-top: 4px;
          padding-bottom: 6px;
          border-top: 1px solid var(--color-border);
          border-bottom: 1px solid var(--color-border);
          margin-bottom: 4px;
        }

        .table-header .col {
          font-size: 16px;
        }

        .table-header button.col {
          text-align: left;
          justify-self: start;
          width: auto;
        }

        .table-header .col-categories {
          justify-self: stretch;
        }

        .table-row {
          padding: 3px 0;
          transition: color 0.2s ease;
        }

        .table-row:hover:not(.dimmed) {
          opacity: 0.7;
        }

        .table-row.active {
          color: inherit;
        }

        .table-row.dimmed {
          color: var(--color-text-muted);
        }

        .col-tag {
          min-width: 64px;
          text-align: left;
          justify-self: start;
        }

        .col-year {
          text-align: left;
          min-width: 0;
        }

        .col-categories {
          text-align: right;
          min-width: 0;
        }

        .table-header .col-categories {
          overflow: visible;
        }

        .table-row .col-categories {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .subtitle {
          font-weight: normal;
        }

        .sort-arrow {
          display: inline-block;
          margin-left: 2px;
        }

        .sort-arrow.inactive {
          opacity: 0.3;
        }

        .table-row-wrapper {
          border-bottom: none;
          width: 100%;
        }

        @media (max-width: 768px) {
          .table-header,
          .table-row {
            width: 100%;
          }

          .table-header {
            padding-top: 0;
          }

          .col-tag {
            min-width: 0;
          }

          .table-row .col-categories {
            overflow: visible;
            text-overflow: unset;
            white-space: normal;
            word-break: break-word;
          }
        }
      `}</style>
    </div>
  );
}

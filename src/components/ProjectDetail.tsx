"use client";

import type { Project, ProjectDetailRow } from "@/types";
import { ProjectImages } from "./ProjectImages";
import { RichText } from "./RichText";

interface Props {
  project: Project;
}

function getDetailRows(project: Project): ProjectDetailRow[] {
  if (project.details?.length) return project.details;

  if (project.url) {
    return [
      {
        label: "url",
        value: project.url.replace(/^https?:\/\//, ""),
        link: project.url,
      },
    ];
  }

  return [];
}

function DetailValue({ row }: { row: ProjectDetailRow }) {
  if (row.link) {
    return (
      <a href={row.link} target="_blank" rel="noopener noreferrer">
        {row.value}
      </a>
    );
  }

  return <>{row.value}</>;
}

export function ProjectDetail({ project }: Props) {
  const detailRows = getDetailRows(project);

  return (
    <div className="project-detail">
      <div className="detail-grid">
        {project.description?.length ? (
          <div className="detail-description">
            <RichText value={project.description} />
          </div>
        ) : null}

        {detailRows.length > 0 ? (
          <div className="detail-meta">
            {detailRows.map((row) => (
              <div key={row._key || row.label} className="detail-row">
                <span className="detail-label">{row.label}</span>
                <span className="detail-value">
                  <DetailValue row={row} />
                </span>
              </div>
            ))}
          </div>
        ) : null}

        {project.images?.length ? (
          <div className="detail-images">
            <ProjectImages images={project.images} />
          </div>
        ) : null}
      </div>

      <style jsx>{`
        .project-detail {
          padding: 8px 0 32px;
        }

        .detail-grid {
          display: grid;
          grid-template-columns:
            var(--table-col-tag)
            var(--table-col-projects)
            var(--table-col-year)
            var(--table-col-categories);
          gap: 8px var(--table-gap);
          align-items: start;
        }

        .detail-description {
          grid-column: 2;
          grid-row: 1;
          align-self: start;
          width: 100%;
          min-width: 0;
        }

        .detail-meta {
          grid-column: 3 / -1;
          grid-row: 1;
          display: grid;
          grid-template-columns: subgrid;
          gap: 4px var(--table-gap);
          align-content: start;
          align-self: start;
        }

        .detail-row {
          display: contents;
        }

        .detail-label {
          grid-column: 1;
          font-size: 16px;
          line-height: var(--line-height);
        }

        .detail-value {
          grid-column: 2;
          font-size: 16px;
          line-height: var(--line-height);
          text-align: right;
        }

        .detail-value :global(a) {
          color: inherit;
          text-decoration: underline;
          text-underline-offset: 2px;
        }

        .detail-images {
          grid-column: 2 / -1;
          grid-row: 2;
        }

        @media (max-width: 768px) {
          .project-detail {
            padding: 8px 0 24px;
          }

          .detail-grid {
            display: flex;
            flex-direction: column;
            gap: 16px;
            width: 100%;
          }

          .detail-description,
          .detail-meta,
          .detail-images {
            width: 100%;
          }

          .detail-meta {
            display: grid;
            grid-template-columns: auto 1fr;
            gap: 4px 12px;
            align-content: start;
          }

          .detail-row {
            display: contents;
          }

          .detail-label {
            text-align: left;
          }

          .detail-value {
            text-align: right;
          }
        }
      `}</style>
    </div>
  );
}

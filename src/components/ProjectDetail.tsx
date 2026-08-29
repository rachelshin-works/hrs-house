"use client";

import { RichText } from "./RichText";
import { ProjectImages } from "./ProjectImages";
import type { Project } from "@/types";

interface Props {
  project: Project;
}

export function ProjectDetail({ project }: Props) {
  return (
    <div className="project-detail">
      <RichText value={project.description} />

      {project.url && (
        <p className="project-url">
          <a href={project.url} target="_blank" rel="noopener noreferrer">
            {project.url.replace(/^https?:\/\//, "")}
          </a>
        </p>
      )}

      <ProjectImages images={project.images} />

      <style jsx>{`
        .project-detail {
          padding: 16px 0 32px;
          animation: fadeIn 0.25s ease;
        }

        .project-url {
          margin: 12px 0 0;
          font-size: 16px;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

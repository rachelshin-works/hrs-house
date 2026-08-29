"use client";

import { Fragment, type ReactNode } from "react";
import {
  resolveSidebarLinks,
  sortLinksForInsertion,
  type ResolvedSidebarLink,
} from "@/lib/sidebarLinks";
import type { SiteSettings } from "@/types";
import { ClockLogo } from "./ClockLogo";
import { LinkPreview } from "./LinkPreview";

const DEFAULT_TEXT =
  "this clock synchronizes with the real clock, and it's been surveilled like a coffee pot which was the inspiration of the webcam. you can check its existence in here.";

function insertLinks(text: string, links: ResolvedSidebarLink[]): ReactNode {
  if (!links.length) return text;

  const [current, ...rest] = links;
  const parts = text.split(current.label);

  return parts.map((part, index) => (
    <Fragment key={`${current.label}-${index}`}>
      {insertLinks(part, rest)}
      {index < parts.length - 1 ? (
        <LinkPreview
          href={current.url}
          previewImageUrl={current.previewImageUrl}
        >
          {current.label}
        </LinkPreview>
      ) : null}
    </Fragment>
  ));
}

interface SidebarProps {
  settings?: SiteSettings | null;
}

export function Sidebar({ settings }: SidebarProps) {
  const text = settings?.sidebarText || DEFAULT_TEXT;
  const links = sortLinksForInsertion(resolveSidebarLinks(settings));

  return (
    <aside className="sidebar">
      <div className="sidebar-logo" aria-hidden="true">
        <ClockLogo />
      </div>
      <p className="sidebar-text">{insertLinks(text, links)}</p>

      <style jsx>{`
        .sidebar {
          position: fixed;
          top: 0;
          left: 0;
          width: var(--sidebar-width);
          height: 100vh;
          padding: 16px 24px 24px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .sidebar-logo {
          width: 200px;
          height: 200px;
        }

        .sidebar-text {
          margin: 0;
          font-size: 13px;
          line-height: 1.2;
          color: var(--color-text-muted);
          width: 200px;
        }

        .sidebar-text :global(a) {
          color: inherit;
          text-decoration: underline;
          text-underline-offset: 2px;
        }

        @media (max-width: 768px) {
          .sidebar {
            position: relative;
            width: 100%;
            height: auto;
            padding: 20px 20px 16px;
            align-items: center;
            gap: 8px;
          }

          .sidebar-logo {
            width: 120px;
            height: 120px;
          }

          .sidebar-text {
            width: 100%;
            max-width: 100%;
            text-align: left;
          }
        }
      `}</style>
    </aside>
  );
}

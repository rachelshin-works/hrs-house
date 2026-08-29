"use client";

import type { SiteSettings } from "@/types";
import { ClockLogo } from "./ClockLogo";

const DEFAULT_TEXT =
  "this clock runs based on the real clock, and it's been surveilled like a coffee pot which was the inspiration of the webcam. you can check its existence in here.";

interface SidebarProps {
  settings?: SiteSettings | null;
}

export function Sidebar({ settings }: SidebarProps) {
  const text = settings?.sidebarText || DEFAULT_TEXT;
  const linkLabel = settings?.sidebarLinkLabel || "in here";
  const link = settings?.sidebarLink;

  const renderText = () => {
    if (!link) {
      return text;
    }

    const parts = text.split(linkLabel);
    if (parts.length === 1) {
      return (
        <>
          {text}{" "}
          <a href={link} target="_blank" rel="noopener noreferrer">
            {linkLabel}
          </a>
        </>
      );
    }

    return (
      <>
        {parts[0]}
        <a href={link} target="_blank" rel="noopener noreferrer">
          {linkLabel}
        </a>
        {parts.slice(1).join(linkLabel)}
      </>
    );
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo" aria-hidden="true">
        <ClockLogo />
      </div>
      <p className="sidebar-text">{renderText()}</p>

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
      `}</style>
    </aside>
  );
}

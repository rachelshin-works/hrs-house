"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

interface Props {
  href: string;
  previewImageUrl?: string;
  children: ReactNode;
}

const SHOW_DELAY_MS = 200;
const PREVIEW_WIDTH = 220;
const OFFSET = 14;

export function LinkPreview({ href, previewImageUrl, children }: Props) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const showTimer = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (showTimer.current) window.clearTimeout(showTimer.current);
    };
  }, []);

  const updatePosition = useCallback((x: number, y: number) => {
    const nextX = Math.min(x + OFFSET, window.innerWidth - PREVIEW_WIDTH - 12);
    const nextY = Math.min(y + OFFSET, window.innerHeight - 260);

    setPosition({ x: Math.max(12, nextX), y: Math.max(12, nextY) });
  }, []);

  const showPreview = () => {
    if (!previewImageUrl) return;
    setVisible(true);
  };

  const handleEnter = (event: MouseEvent<HTMLAnchorElement>) => {
    updatePosition(event.clientX, event.clientY);
    if (!previewImageUrl) return;

    if (showTimer.current) window.clearTimeout(showTimer.current);
    showTimer.current = window.setTimeout(showPreview, SHOW_DELAY_MS);
  };

  const handleMove = (event: MouseEvent<HTMLAnchorElement>) => {
    updatePosition(event.clientX, event.clientY);
  };

  const handleFocus = (event: FocusEvent<HTMLAnchorElement>) => {
    if (!previewImageUrl) return;
    const rect = event.currentTarget.getBoundingClientRect();
    updatePosition(rect.right, rect.top);
    showPreview();
  };

  const handleLeave = () => {
    if (showTimer.current) window.clearTimeout(showTimer.current);
    setVisible(false);
  };

  const card =
    visible && mounted && previewImageUrl ? (
      <div
        className="link-preview-card"
        style={{ left: position.x, top: position.y }}
        role="tooltip"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={previewImageUrl} alt="" className="link-preview-image" />

        <style jsx>{`
          .link-preview-card {
            position: fixed;
            z-index: 1000;
            width: ${PREVIEW_WIDTH}px;
            border: none;
            border-radius: 12px;
            overflow: hidden;
            opacity: 0.88;
            box-shadow: 0 10px 28px rgba(0, 0, 0, 0.12);
            pointer-events: none;
            background: transparent;
          }

          .link-preview-image {
            display: block;
            width: 100%;
            height: auto;
          }
        `}</style>
      </div>
    ) : null;

  return (
    <>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={handleEnter}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onFocus={handleFocus}
        onBlur={handleLeave}
      >
        {children}
      </a>
      {mounted && card ? createPortal(card, document.body) : null}
    </>
  );
}

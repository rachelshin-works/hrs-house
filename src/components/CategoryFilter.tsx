"use client";

import { useEffect, useRef } from "react";
import type { Category } from "@/types";

interface Props {
  categories: Category[];
  selectedId: string | null;
  isOpen: boolean;
  onToggle: () => void;
  onSelect: (id: string | null) => void;
  onClose: () => void;
}

export function CategoryFilter({
  categories,
  selectedId,
  isOpen,
  onToggle,
  onSelect,
  onClose,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  const selectedTitle = (categories ?? []).find((c) => c._id === selectedId)?.title;

  return (
    <div className="category-filter" ref={ref}>
      <button
        type="button"
        className={`filter-trigger ${selectedId ? "active" : ""}`}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        categories{" "}
        {selectedTitle ? (
          <span className="filter-selected">({selectedTitle})</span>
        ) : null}{" "}
        <span className="filter-arrow">{isOpen ? "▴" : "▾"}</span>
      </button>

      {isOpen && (
        <ul className="filter-menu" role="listbox">
          <li>
            <button
              type="button"
              className={`filter-option ${selectedId === null ? "selected" : ""}`}
              onClick={() => onSelect(null)}
              role="option"
              aria-selected={selectedId === null}
            >
              all
            </button>
          </li>
          {categories.map((category) => (
            <li key={category._id}>
              <button
                type="button"
                className={`filter-option ${selectedId === category._id ? "selected" : ""}`}
                onClick={() => onSelect(category._id)}
                role="option"
                aria-selected={selectedId === category._id}
              >
                {category.title}
              </button>
            </li>
          ))}
        </ul>
      )}

      <style jsx>{`
        .category-filter {
          position: relative;
          text-align: right;
          width: 100%;
        }

        .filter-trigger {
          font-size: 16px;
          text-align: right;
          width: 100%;
          white-space: nowrap;
        }

        .filter-trigger.active {
          font-weight: normal;
        }

        .filter-selected {
          color: var(--color-text-muted);
        }

        .filter-arrow {
          display: inline-block;
        }

        .filter-menu {
          position: absolute;
          top: calc(100% + 6px);
          right: 0;
          min-width: 180px;
          margin: 0;
          padding: 4px 0;
          list-style: none;
          background: #fff;
          border: 1px solid var(--color-border);
          z-index: 10;
        }

        .filter-option {
          display: block;
          width: 100%;
          padding: 4px 12px;
          text-align: left;
          font-size: 16px;
          line-height: var(--line-height);
        }

        .filter-option:hover {
          background: #f5f5f5;
        }

        .filter-option.selected {
          font-weight: normal;
          text-decoration: underline;
          text-underline-offset: 2px;
        }

        @media (max-width: 768px) {
          .filter-selected {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

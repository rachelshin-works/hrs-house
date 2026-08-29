"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import type { ProjectImage } from "@/types";
import { urlFor } from "../../sanity/lib/image";

interface Props {
  images?: ProjectImage[];
}

function sortImages(images: ProjectImage[]) {
  const hasManualOrder = images.some((image) => (image.order ?? 0) > 0);

  if (!hasManualOrder) return images;

  return [...images].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

function isHalfLayout(image: ProjectImage) {
  return image.layout === "half";
}

function HalfRow({ images }: { images: ProjectImage[] }) {
  return (
    <div className="image-row">
      {images.map((image) => (
        <div
          key={image._key || image.asset._ref}
          className="image-half"
        >
          <Image
            src={urlFor(image).width(700).url()}
            alt={image.alt || ""}
            width={700}
            height={500}
            className="image"
          />
        </div>
      ))}
    </div>
  );
}

function FullImage({ image }: { image: ProjectImage }) {
  return (
    <div className="image-full">
      <Image
        src={urlFor(image).width(1400).url()}
        alt={image.alt || ""}
        width={1400}
        height={900}
        className="image"
      />
    </div>
  );
}

export function ProjectImages({ images }: Props) {
  if (!images?.length) return null;

  const ordered = sortImages(images);
  const nodes: ReactNode[] = [];
  let halfPair: ProjectImage[] = [];

  const flushHalfPair = () => {
    if (!halfPair.length) return;

    nodes.push(
      <HalfRow
        key={`row-${halfPair[0]._key || halfPair[0].asset._ref}`}
        images={halfPair}
      />,
    );
    halfPair = [];
  };

  for (const image of ordered) {
    if (isHalfLayout(image)) {
      halfPair.push(image);
      if (halfPair.length === 2) flushHalfPair();
      continue;
    }

    flushHalfPair();
    nodes.push(
      <FullImage key={image._key || image.asset._ref} image={image} />,
    );
  }

  flushHalfPair();

  return (
    <div className="project-images">
      {nodes}

      <style jsx>{`
        .project-images {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-top: 8px;
        }

        .project-images :global(.image-full) {
          width: 100%;
        }

        .project-images :global(.image-row) {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
          width: 100%;
        }

        .project-images :global(.image-half) {
          min-width: 0;
        }

        .project-images :global(.image) {
          width: 100%;
          height: auto;
          display: block;
        }

        @media (max-width: 768px) {
          .project-images :global(.image-row) {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

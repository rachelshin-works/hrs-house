"use client";

import Image from "next/image";
import type { ProjectImage } from "@/types";
import { urlFor } from "../../sanity/lib/image";

interface Props {
  images?: ProjectImage[];
}

export function ProjectImages({ images }: Props) {
  if (!images?.length) return null;

  const fullImages = images.filter((img) => img.layout !== "half");
  const halfImages = images.filter((img) => img.layout === "half");

  return (
    <div className="project-images">
      {fullImages.map((image, i) => (
        <div key={`full-${i}`} className="image-full">
          <Image
            src={urlFor(image).width(1400).url()}
            alt={image.alt || ""}
            width={1400}
            height={900}
            className="image"
          />
        </div>
      ))}

      {halfImages.length > 0 && (
        <div className="image-row">
          {halfImages.map((image, i) => (
            <div key={`half-${i}`} className="image-half">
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
      )}

      <style jsx>{`
        .project-images {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-top: 24px;
        }

        .image-full,
        .image-half {
          width: 100%;
        }

        .image-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .project-images :global(.image) {
          width: 100%;
          height: auto;
          display: block;
        }
      `}</style>
    </div>
  );
}

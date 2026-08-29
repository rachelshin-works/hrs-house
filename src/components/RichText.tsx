import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="detail-paragraph">{children}</p>,
  },
  marks: {
    link: ({ value, children }) => (
      <a href={value?.href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
  },
};

interface Props {
  value?: PortableTextBlock[];
}

export function RichText({ value }: Props) {
  if (!value || value.length === 0) return null;
  return (
    <div className="rich-text">
      <PortableText value={value} components={components} />
      <style jsx>{`
        .rich-text {
          width: 100%;
        }

        .rich-text :global(.detail-paragraph) {
          margin: 0 0 1em;
          font-size: 16px;
          line-height: 1.35;
          max-width: 100%;
        }
        .rich-text :global(.detail-paragraph:last-child) {
          margin-bottom: 0;
        }
      `}</style>
    </div>
  );
}

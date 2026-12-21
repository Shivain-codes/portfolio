import { createElement } from "react";
export function RichContent({
  blocks,
}: {
  blocks: { tag: string; text: string }[];
}) {
  return (
    <div className="prose">
      {blocks.map((b, i) =>
        createElement(
          ["h2", "h3", "h4", "p", "li"].includes(b.tag) ? b.tag : "p",
          { key: i },
          b.text,
        ),
      )}
    </div>
  );
}

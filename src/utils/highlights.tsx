import { ReactNode } from "react";

export interface Highlight {
  phrase: string;
  color: "plum" | "pink";
}

type Colors = Record<Highlight["color"], string>;

const lightBg: Colors = {
  plum: "var(--color-plum)",
  pink: "var(--color-pink-vibrant)",
};

// Sobre fondo oscuro (hero) el plum no contrasta: se usa el rosa pastel.
export const darkBg: Colors = {
  plum: "var(--color-pink-pastel)",
  pink: "var(--color-pink-vibrant)",
};

// Resalta la primera aparición de cada frase. Una frase que no aparece o que
// se traslapa con otra ya resaltada se ignora.
export function renderWithHighlights(
  text: string,
  highlights: Highlight[] = [],
  className = "font-medium",
  colors: Colors = lightBg,
): ReactNode {
  const hits = highlights
    .map(({ phrase, color }) => ({
      start: text.indexOf(phrase),
      end: text.indexOf(phrase) + phrase.length,
      color: colors[color],
    }))
    .filter((h) => h.start !== -1)
    .sort((a, b) => a.start - b.start);
  if (!hits.length) return text;

  const parts: ReactNode[] = [];
  let cursor = 0;
  hits.forEach((h, i) => {
    if (h.start < cursor) return;
    if (h.start > cursor) parts.push(text.slice(cursor, h.start));
    parts.push(
      <span key={i} className={className} style={{ color: h.color }}>
        {text.slice(h.start, h.end)}
      </span>,
    );
    cursor = h.end;
  });
  if (cursor < text.length) parts.push(text.slice(cursor));
  return parts;
}

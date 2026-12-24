import type { SVGProps } from "react";

/**
 * Drawn icon set: 24px grid, 2px stroke, square caps and mitered joins.
 * Tool icons are keyed by tool slug.
 */
const paths: Record<string, React.ReactNode> = {
  "qr-code-generator": (
    <>
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <path d="M14 14h3v3h-3zM20 14v3M14 20h3M20 20h1" />
    </>
  ),
  "url-encoder-decoder": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3.5 3.2 3.5 14.8 0 18M12 3c-3.5 3.2-3.5 14.8 0 18" />
    </>
  ),
  base64: <path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4" />,
  "html-entities": <path d="M8 3L6.5 21M17.5 3L16 21M4 9h16M3.5 15h16" />,
  "jwt-decoder": (
    <>
      <path d="M12 2.5l8 3v6.5c0 5-3.4 8.2-8 9.5-4.6-1.3-8-4.5-8-9.5V5.5z" />
      <circle cx="12" cy="10.5" r="2.2" />
      <path d="M12 12.7V17" />
    </>
  ),
  "json-formatter": (
    <path d="M9 3H7.5C6 3 5 4 5 5.5V9c0 1.3-.8 2-2 3 1.2 1 2 1.7 2 3v3.5C5 20 6 21 7.5 21H9M15 3h1.5C18 3 19 4 19 5.5V9c0 1.3.8 2 2 3-1.2 1-2 1.7-2 3v3.5c0 1.5-1 2.5-2.5 2.5H15" />
  ),
  "regex-tester": (
    <>
      <path d="M12 3v11M6.8 6l10.4 6M17.2 6L6.8 12" />
      <rect x="5" y="17" width="3.5" height="3.5" />
    </>
  ),
  "hash-generator": (
    <>
      <rect x="6" y="6" width="12" height="12" />
      <path d="M9 6V3M15 6V3M9 21v-3M15 21v-3M6 9H3M6 15H3M21 9h-3M21 15h-3M10 10.5h4M10 13.5h4" />
    </>
  ),
  "timestamp-converter": (
    <>
      <circle cx="12" cy="13" r="8" />
      <path d="M12 8.5V13l3 2M9 2.5h6" />
    </>
  ),
  "color-palette-extractor": (
    <>
      <path d="M12 2.5c4 4.7 6.5 8 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10.5 8 7.2 12 2.5z" />
      <path d="M9 15a3 3 0 0 0 3 3" />
    </>
  ),
  "text-diff": (
    <>
      <rect x="3" y="4" width="8" height="16" />
      <rect x="13" y="4" width="8" height="16" />
      <path d="M5.5 9h3M5.5 13h3M15.5 9h3M17 7.5v3M15.5 15h3" />
    </>
  ),
  "markdown-editor": (
    <>
      <rect x="2.5" y="5" width="19" height="14" />
      <path d="M6 15V9l3 3.5L12 9v6M17 9v6M14.5 12.5L17 15l2.5-2.5" />
    </>
  ),
  "word-counter": (
    <>
      <path d="M4 5h16M4 9.5h16M4 14h10M4 18.5h6" />
      <path d="M17 17l2 2 3-4" />
    </>
  ),
  "case-converter": (
    <path d="M2.5 18L7.5 5.5 12.5 18M4.5 13.5h6M21 11v7M21 14.5a3 3 0 1 0-3 3.5 3 3 0 0 0 3-3z" />
  ),
  "slug-generator": <path d="M6 4H3v16h3M18 4h3v16h-3M8 12h8" />,
  "lorem-ipsum": <path d="M14 4v16M18 4v16M14 4H9.5a4.5 4.5 0 0 0 0 9H14" />,
  "css-box-shadow": (
    <>
      <rect x="3.5" y="3.5" width="12" height="12" />
      <path d="M19 8v11.5H8" />
    </>
  ),
  "css-border-radius": (
    <>
      <path d="M4 21V12a8 8 0 0 1 8-8h9" />
      <path d="M8 21h.01M13 21h.01M18 21h.01M21 8v.01M21 13v.01M21 18v.01" strokeWidth="3" />
    </>
  ),
  "percentage-calculator": (
    <>
      <path d="M19 4.5L5 19.5" />
      <circle cx="7" cy="7" r="3" />
      <circle cx="17" cy="17" r="3" />
    </>
  ),
  "unit-converter": (
    <>
      <rect x="2" y="8" width="20" height="9" />
      <path d="M6 8v4M10 8v3M14 8v4M18 8v3" />
    </>
  ),
  // interface glyphs
  home: (
    <>
      <rect x="3" y="3" width="7.5" height="7.5" />
      <rect x="13.5" y="3" width="7.5" height="7.5" />
      <rect x="3" y="13.5" width="7.5" height="7.5" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L21 21" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3l9 5-9 5-9-5z" />
      <path d="M3 12.5l9 5 9-5M3 17l9 5 9-5" />
    </>
  ),
  list: <path d="M4 6h16M4 12h16M4 18h16" />,
  arrow: <path d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5" />,
  back: <path d="M20 12H5M11 5.5L4.5 12l6.5 6.5" />,
  empty: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M5.5 18.5l13-13" />
    </>
  ),
  fallback: <rect x="4" y="4" width="16" height="16" />,
};

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: string;
}

export function Icon({ name, className, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={`h-[1em] w-[1em] shrink-0 ${className ?? ""}`}
      {...rest}
    >
      {paths[name] ?? paths.fallback}
    </svg>
  );
}

import DOMPurify from "dompurify";
import { marked } from "marked";

export function renderMarkdown(markdown: string): string {
  const raw = marked.parse(markdown, { async: false }) as string;
  return DOMPurify.sanitize(raw, {
    FORBID_TAGS: ["form", "input", "button", "textarea", "select"],
    FORBID_ATTR: ["style"],
  });
}

// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderMarkdown } from "./markdown";

describe("renderMarkdown", () => {
  it("removes script tags", () => {
    const out = renderMarkdown("hi\n\n<script>alert(1)</script>");
    expect(out).not.toContain("<script");
    expect(out).not.toContain("alert(1)");
  });

  it("removes inline event handlers", () => {
    const out = renderMarkdown('<img src="x" onerror="alert(1)">');
    expect(out).not.toMatch(/onerror/i);
  });

  it("removes javascript: links", () => {
    const out = renderMarkdown("[click](javascript:alert(1))");
    expect(out).not.toMatch(/javascript:/i);
  });

  it("removes iframes", () => {
    const out = renderMarkdown('<iframe src="https://evil.example"></iframe>');
    expect(out).not.toContain("<iframe");
  });

  it("removes inline styles that could overlay the page", () => {
    const out = renderMarkdown('<div style="position:fixed;inset:0;background:red">x</div>');
    expect(out).not.toMatch(/style=/i);
    expect(out).toContain("x");
  });

  it("removes forms and form controls", () => {
    const out = renderMarkdown(
      '<form action="https://evil.example"><input name="p"><button>go</button></form>'
    );
    expect(out).not.toMatch(/<(form|input|button|textarea|select)/i);
    expect(out).not.toContain("evil.example");
  });

  it("renders normal markdown", () => {
    const out = renderMarkdown("# Title\n\n**bold** and [link](https://example.com)\n\n- a\n- b");
    expect(out).toContain("<h1>Title</h1>");
    expect(out).toContain("<strong>bold</strong>");
    expect(out).toContain('<a href="https://example.com">link</a>');
    expect(out).toContain("<li>a</li>");
  });

  it("keeps fenced code blocks", () => {
    const out = renderMarkdown("```js\nconst a = 1;\n```");
    expect(out).toContain("<pre>");
    expect(out).toContain("const a = 1;");
  });

  it("returns an empty string for empty input", () => {
    expect(renderMarkdown("")).toBe("");
  });
});

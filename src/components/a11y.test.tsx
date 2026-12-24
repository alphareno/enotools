// @vitest-environment jsdom
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { trapTab } from "@/lib/focus-trap";
import JwtDecoder from "./tools/JwtDecoder";
import MarkdownEditor from "./tools/MarkdownEditor";
import UrlEncoderDecoder from "./tools/UrlEncoderDecoder";
import WordCounter from "./tools/WordCounter";
import HtmlEntities from "./tools/HtmlEntities";
import { Dock } from "./Dock";
import { Topbar } from "./Topbar";
import { SearchModal } from "./SearchModal";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: () => {} }),
  usePathname: () => "/",
}));

const tools = { JwtDecoder, MarkdownEditor, UrlEncoderDecoder, WordCounter, HtmlEntities };

describe("form controls have accessible names", () => {
  for (const [name, Tool] of Object.entries(tools)) {
    it(`${name}: every textarea has an aria-label`, () => {
      const html = renderToString(<Tool />);
      const tags = html.match(/<textarea\b[^>]*>/g) ?? [];
      expect(tags.length).toBeGreaterThan(0);
      for (const tag of tags) expect(tag).toMatch(/aria-label="[^"]+"/);
    });
  }
});

describe("SearchModal", () => {
  const html = renderToString(<SearchModal open onClose={() => {}} />);

  it("is exposed as a modal dialog", () => {
    expect(html).toMatch(/role="dialog"/);
    expect(html).toMatch(/aria-modal="true"/);
    expect(html).toMatch(/role="dialog"[^>]*aria-label="[^"]+"|aria-label="[^"]+"[^>]*role="dialog"/);
  });

  it("labels the search input and the close button", () => {
    expect(html).toMatch(/<input\b[^>]*aria-label="[^"]+"/);
    expect(html).toMatch(/<button\b[^>]*aria-label="Close search"/);
  });
});

describe("trapTab", () => {
  function setup() {
    document.body.innerHTML = `<div id="box"><input id="a"><button id="b">b</button><button id="c">c</button></div><button id="out">out</button>`;
    const box = document.getElementById("box")!;
    const el = (id: string) => document.getElementById(id) as HTMLElement;
    return { box, a: el("a"), b: el("b"), c: el("c") };
  }
  const tab = (shiftKey = false) =>
    new KeyboardEvent("keydown", { key: "Tab", shiftKey, cancelable: true });

  it("wraps from the last element to the first on Tab", () => {
    const { box, a, c } = setup();
    c.focus();
    const e = tab();
    trapTab(e, box);
    expect(e.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(a);
  });

  it("wraps from the first element to the last on Shift+Tab", () => {
    const { box, a, c } = setup();
    a.focus();
    const e = tab(true);
    trapTab(e, box);
    expect(e.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(c);
  });

  it("leaves Tab alone in the middle of the dialog", () => {
    const { box, b } = setup();
    b.focus();
    const e = tab();
    trapTab(e, box);
    expect(e.defaultPrevented).toBe(false);
  });

  it("ignores other keys", () => {
    const { box, c } = setup();
    c.focus();
    const e = new KeyboardEvent("keydown", { key: "a", cancelable: true });
    trapTab(e, box);
    expect(e.defaultPrevented).toBe(false);
  });
});

describe("Dock and Topbar", () => {
  it("gives every button an accessible name", () => {
    const html = renderToString(
      <>
        <Dock />
        <Topbar />
      </>,
    );
    const buttons = html.match(/<button\b[^>]*>[\s\S]*?<\/button>/g) ?? [];
    expect(buttons.length).toBeGreaterThan(0);
    for (const b of buttons) {
      const text = b.replace(/<[^>]*>/g, "").trim();
      expect(/aria-label="[^"]+"/.test(b) || text.length > 0).toBe(true);
    }
  });
});

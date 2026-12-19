import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import ErrorPage from "./error";
import GlobalError from "./global-error";

const err = Object.assign(new Error("db password=hunter2 at /srv/app/secret.ts:10"), {
  digest: "abc123",
});

describe("error boundaries", () => {
  it("error.tsx shows a generic message, a retry button, and the digest", () => {
    const html = renderToString(<ErrorPage error={err} reset={() => {}} />);
    expect(html).toContain("Something went wrong");
    expect(html).toContain("Try again");
    expect(html).toContain("abc123");
  });

  it("error.tsx does not leak the error message", () => {
    const html = renderToString(<ErrorPage error={err} reset={() => {}} />);
    expect(html).not.toContain("hunter2");
    expect(html).not.toContain("secret.ts");
  });

  it("global-error.tsx renders its own html shell without leaking details", () => {
    const html = renderToString(<GlobalError error={err} reset={() => {}} />);
    expect(html).toContain("<html");
    expect(html).toContain("Something went wrong");
    expect(html).not.toContain("hunter2");
  });
});

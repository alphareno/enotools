import { describe, expect, it } from "vitest";
import { securityHeaders } from "./security-headers";

const get = (list: { key: string; value: string }[], key: string) =>
  list.find((h) => h.key === key)?.value;

describe("securityHeaders", () => {
  const prod = securityHeaders(false);

  it("sets the basic hardening headers", () => {
    expect(get(prod, "X-Content-Type-Options")).toBe("nosniff");
    expect(get(prod, "X-Frame-Options")).toBe("DENY");
    expect(get(prod, "Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    expect(get(prod, "Permissions-Policy")).toMatch(/camera=\(\)/);
    expect(get(prod, "Strict-Transport-Security")).toMatch(/max-age=\d+/);
  });

  it("sends the CSP in report-only mode", () => {
    expect(get(prod, "Content-Security-Policy-Report-Only")).toBeDefined();
    expect(get(prod, "Content-Security-Policy")).toBeUndefined();
  });

  it("restricts framing, plugins, and base URI", () => {
    const csp = get(prod, "Content-Security-Policy-Report-Only")!;
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("base-uri 'self'");
    expect(csp).toContain("form-action 'self'");
  });

  it("allows data and blob images for the QR and palette tools", () => {
    const csp = get(prod, "Content-Security-Policy-Report-Only")!;
    expect(csp).toMatch(/img-src [^;]*data:/);
    expect(csp).toMatch(/img-src [^;]*blob:/);
  });

  it("allows only self for connections", () => {
    const csp = get(prod, "Content-Security-Policy-Report-Only")!;
    expect(csp).toContain("connect-src 'self'");
  });

  it("loads fonts and styles from self only", () => {
    const csp = get(prod, "Content-Security-Policy-Report-Only")!;
    expect(csp).toMatch(/font-src 'self'(;|$)/);
    expect(csp).not.toMatch(/https:\/\/fonts\./);
  });

  it("allows unsafe-eval only in development", () => {
    const dev = get(securityHeaders(true), "Content-Security-Policy-Report-Only")!;
    const csp = get(prod, "Content-Security-Policy-Report-Only")!;
    expect(dev).toContain("'unsafe-eval'");
    expect(csp).not.toContain("'unsafe-eval'");
  });
});

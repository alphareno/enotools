import { describe, expect, it } from "vitest";
import { convertCase } from "./case";

describe("convertCase", () => {
  it("handles upper, lower, and title", () => {
    expect(convertCase("Hello World", "upper")).toBe("HELLO WORLD");
    expect(convertCase("Hello World", "lower")).toBe("hello world");
    expect(convertCase("hELLO wORLD", "title")).toBe("Hello World");
  });

  it("handles sentence case", () => {
    expect(convertCase("HELLO. WORLD! ok", "sentence")).toBe("Hello. World! Ok");
  });

  it("handles code cases", () => {
    expect(convertCase("hello world foo", "camel")).toBe("helloWorldFoo");
    expect(convertCase("hello world foo", "pascal")).toBe("HelloWorldFoo");
    expect(convertCase("helloWorld Foo", "snake")).toBe("hello_world_foo");
    expect(convertCase("helloWorld Foo", "kebab")).toBe("hello-world-foo");
    expect(convertCase("helloWorld Foo", "constant")).toBe("HELLO_WORLD_FOO");
    expect(convertCase("Hello World Foo", "dot")).toBe("hello.world.foo");
    expect(convertCase("Hello World Foo", "path")).toBe("hello/world/foo");
  });

  it("wraps each word in a span for html", () => {
    expect(convertCase("a b", "html")).toBe("<span>a</span>\n<span>b</span>");
  });

  it("returns an empty string for empty input", () => {
    expect(convertCase("", "camel")).toBe("");
  });
});

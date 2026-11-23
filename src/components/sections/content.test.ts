import { describe, expect, it } from "vitest";
import { profile } from "@/data/resume";
import { prettyUrl, splitEmail, splitOnce, visitLabel } from "./content";

describe("prettyUrl", () => {
  it("strips scheme, www and the trailing slash only", () => {
    expect(prettyUrl("https://www.linkedin.com/in/kshitij-bhardwaj-067240232")).toBe("linkedin.com/in/kshitij-bhardwaj-067240232");
    expect(prettyUrl("https://github.com/Kshitijkb28")).toBe("github.com/Kshitijkb28");
    expect(prettyUrl("https://www.ethara.ai/")).toBe("ethara.ai");
  });
});

describe("splitOnce", () => {
  it("links the company inside the latest line without altering a character", () => {
    const parts = splitOnce(profile.latestLine, profile.latest.company);
    expect(parts).not.toBeNull();
    expect(parts!.join("")).toBe(profile.latestLine);
    expect(parts![1]).toBe("Ethara AI");
    expect(parts![0].endsWith("at ")).toBe(true);
  });
  it("returns null when the needle is missing or empty", () => {
    expect(splitOnce("abc", "x")).toBeNull();
    expect(splitOnce("abc", "")).toBeNull();
  });
});

describe("splitEmail", () => {
  it("splits the résumé email at the @", () => {
    expect(splitEmail(profile.email)).toEqual({ local: "kshitijbhardwajkb28", domain: "gmail.com" });
  });
  it("keeps a string without @ intact", () => {
    expect(splitEmail("nope")).toEqual({ local: "nope", domain: "" });
  });
});

describe("visitLabel", () => {
  it("names the domain", () => {
    expect(visitLabel("fuse.systems")).toBe("Visit fuse.systems");
  });
});

import { describe, it, expect } from "vitest";
import { formatDate } from "./format";

describe("formatDate", () => {
  it("renders a Charlotte evening sighting on the correct day regardless of UTC shift", () => {
    // 2025-07-28 20:40:00-05 is 2025-07-29 01:40:00 UTC
    const sightingUtc = "2025-07-29T01:40:00Z";
    expect(formatDate(sightingUtc)).toBe("July 28, 2025");
  });

  it("handles date-only strings consistently", () => {
    expect(formatDate("2025-05-04")).toBe("May 4, 2025");
  });

  it("is deterministic across environments by using a fixed timezone", () => {
    // This should return July 28 regardless of whether the test runs in UTC, EST, or PDT
    const sightingUtc = "2025-07-29T01:40:00Z";
    expect(formatDate(sightingUtc)).toBe("July 28, 2025");
  });
});

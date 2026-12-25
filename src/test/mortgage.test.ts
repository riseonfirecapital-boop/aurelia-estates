import { describe, expect, it } from "vitest";

import { loanSummary, monthlyEmi } from "@/lib/mortgage";
import { PROPERTIES, filterProperties } from "@/lib/properties";

describe("EMI calculator", () => {
  it("gives ₹89,973 a month for ₹1 Cr at 9% over 20 years", () => {
    expect(Math.round(monthlyEmi(10_000_000, 9, 20))).toBe(89_973);
  });

  it("splits the loan evenly when the rate is zero", () => {
    expect(monthlyEmi(1_200_000, 0, 10)).toBe(10_000);
  });

  it("lends only what the down payment leaves", () => {
    const { downPayment, principal } = loanSummary(180_000_000, 20, 8.75, 20);
    expect(downPayment).toBe(36_000_000);
    expect(principal).toBe(144_000_000);
  });
});

describe("Property search", () => {
  it("narrows by location and property type", () => {
    const found = filterProperties(PROPERTIES, { location: "Dubai", type: "Villa" });
    expect(found.map((p) => p.slug)).toEqual(["villa-al-noor"]);
  });

  it("narrows by budget range", () => {
    const found = filterProperties(PROPERTIES, { budget: "under-15" });
    expect(found.map((p) => p.slug)).toEqual(["the-narmada-penthouse"]);
  });

  it("shows every home when nothing is chosen", () => {
    expect(filterProperties(PROPERTIES, {})).toHaveLength(PROPERTIES.length);
  });
});

import fs from "node:fs";
import path from "node:path";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it } from "vitest";
import { Business } from "@/components/site/Platform";
import { Fleet, Locations } from "@/components/site/Story";
import { FLEET, buildFluctuationSeries } from "@/components/site/data";

beforeAll(() => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  if (!("IntersectionObserver" in window)) {
    class MockIntersectionObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    Object.defineProperty(window, "IntersectionObserver", {
      writable: true,
      value: MockIntersectionObserver,
    });
  }
});

describe("Fleet images", () => {
  it("maps every fleet entry to an existing vehicle image in public/media", () => {
    for (const item of FLEET) {
      const filePath = path.resolve(process.cwd(), "public", item.image.replace(/^\//, ""));
      expect(fs.existsSync(filePath)).toBe(true);
    }
  });

  it("renders vehicle images instead of photo placeholders in Fleet and Locations", () => {
    const html = renderToStaticMarkup(
      <>
        <Locations />
        <Fleet />
      </>,
    );

    expect(html).not.toMatch(/Vehicle photo placeholder/i);
    expect(html).not.toMatch(/placeholder until actual fleet photos/i);

    for (const item of FLEET) {
      expect(html).toContain(item.image);
      expect(html).toContain(item.alt);
    }
  });
});

describe("Business calculations and fluctuation model", () => {
  it("calculates consistent monthly projections across 12 months", () => {
    const series = buildFluctuationSeries({
      monthlyGross: 1_833_000,
      opsPct: 22,
      maintPct: 8,
      collectionPct: 95,
      fluctuationPct: 12,
    });

    expect(series).toHaveLength(12);
    for (const m of series) {
      expect(m.collections - m.expenses).toBe(m.net);
    }

    const flat = buildFluctuationSeries({
      monthlyGross: 1_833_000,
      opsPct: 22,
      maintPct: 8,
      collectionPct: 95,
      fluctuationPct: 0,
    });
    for (const m of flat) {
      expect(m.net).toBe(1_191_450);
    }
  });

  it("renders calculated monthly figures and interactive fluctuation controls instead of 'To be provided'", async () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async () => {
      root.render(<Business />);
    });

    const text = container.textContent ?? "";
    expect(text).not.toMatch(/To be provided/i);
    expect(text).toContain("₹18,33,000");
    expect(text).toContain("₹4,03,260");
    expect(text).toContain("₹1,46,640");
    expect(text).toContain("₹17,41,350");
    expect(text).toContain("₹11,91,450");

    const fluctSlider = container.querySelector<HTMLInputElement>(
      'input[aria-label="Monthly demand fluctuation percentage"]',
    );
    expect(fluctSlider).not.toBeNull();

    await act(async () => {
      if (fluctSlider) {
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
        setter?.call(fluctSlider, "0");
        fluctSlider.dispatchEvent(new Event("input", { bubbles: true }));
        fluctSlider.dispatchEvent(new Event("change", { bubbles: true }));
      }
    });

    expect(container.textContent).toContain("±0%");

    await act(async () => {
      root.unmount();
    });
    container.remove();
  });
});

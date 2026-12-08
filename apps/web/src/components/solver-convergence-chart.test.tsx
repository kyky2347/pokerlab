import { cleanup, render, screen } from "@testing-library/react";
import { cloneElement, type ReactElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  SolverConvergenceChart,
  type ConvergencePoint,
} from "./solver-convergence-chart";

vi.mock("recharts", async (importOriginal) => ({
  ...(await importOriginal<typeof import("recharts")>()),
  ResponsiveContainer: ({ children }: { children: ReactElement }) =>
    cloneElement(children as ReactElement<{ width: number; height: number }>, {
      width: 600,
      height: 380,
    }),
}));
afterEach(cleanup);

function coordinates(container: HTMLElement) {
  const paths = [...container.querySelectorAll(".recharts-line-curve")];
  expect(paths).toHaveLength(2);
  return paths.map((path) => {
    const d = path.getAttribute("d")!;
    expect(d).not.toMatch(/NaN|Infinity/);
    return [...d.matchAll(/[ML]([\d.e+-]+),([\d.e+-]+)/g)].map((match) => ({
      x: Number(match[1]),
      y: Number(match[2]),
    }));
  });
}

describe.each([false, true])("real convergence chart (Chinese: %s)", (zh) => {
  it("uses equal log spacing for orders of magnitude and actual iteration spacing", () => {
    const points = [
      { iteration: 10, average_regret: 1, strategy_change: 1 },
      { iteration: 20, average_regret: 0.1, strategy_change: 0.1 },
      { iteration: 50, average_regret: 0.01, strategy_change: 0.01 },
    ];
    const { container } = render(
      <SolverConvergenceChart points={points} zh={zh} />,
    );
    expect(screen.getByRole("figure")).toHaveTextContent(
      zh ? "对数刻度" : "logarithmic",
    );
    const [regret, change] = coordinates(container);
    expect(regret).toEqual(change);
    expect(regret).toHaveLength(3);
    expect(regret[1].y - regret[0].y).toBeCloseTo(regret[2].y - regret[1].y, 2);
    expect(
      (regret[1].x - regret[0].x) / (regret[2].x - regret[0].x),
    ).toBeCloseTo(0.25, 3);
  });

  it.each(["average_regret", "strategy_change"] as const)(
    "preserves zero in %s at the linear baseline",
    (key) => {
      const points: ConvergencePoint[] = [
        { iteration: 10, average_regret: 1, strategy_change: 1 },
        { iteration: 20, average_regret: 0.5, strategy_change: 0.5 },
        { iteration: 30, average_regret: 0.25, strategy_change: 0.25 },
      ];
      points[2][key] = 0;
      const original = structuredClone(points);
      const { container } = render(
        <SolverConvergenceChart points={points} zh={zh} />,
      );
      expect(screen.getByRole("figure")).toHaveTextContent(
        zh ? "保留零值" : "preserving zero values",
      );
      const line = coordinates(container)[key === "average_regret" ? 0 : 1];
      expect(line).toHaveLength(3);
      expect(line[1].y - line[0].y).toBeCloseTo(line[2].y - line[1].y, 2);
      const axis =
        container.querySelector(
          ".recharts-xAxis .recharts-cartesian-axis-tick-line",
        ) ?? container.querySelector(".recharts-xAxis");
      expect(axis).not.toBeNull();
      const gridYs = [
        ...container.querySelectorAll(
          ".recharts-cartesian-grid-horizontal line",
        ),
      ].map((node) => Number(node.getAttribute("y1")));
      expect(line[2].y).toBeCloseTo(Math.max(...gridYs), 2);
      expect(points).toEqual(original);
    },
  );

  it("renders two finite zero lines for an all-zero result", () => {
    const points = [10, 20, 30].map((iteration) => ({
      iteration,
      average_regret: 0,
      strategy_change: 0,
    }));
    const { container } = render(
      <SolverConvergenceChart points={points} zh={zh} />,
    );
    const [regret, change] = coordinates(container);
    expect(regret).toHaveLength(3);
    expect(regret).toEqual(change);
    expect(new Set(regret.map((point) => point.y)).size).toBe(1);
    expect(screen.getByRole("figure")).toHaveTextContent(
      zh ? "线性刻度" : "linear",
    );
  });
});

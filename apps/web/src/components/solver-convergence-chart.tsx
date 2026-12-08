"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export type ConvergencePoint = {
  iteration: number;
  average_regret: number;
  strategy_change: number;
};

export function SolverConvergenceChart({
  points,
  zh,
}: {
  points: ConvergencePoint[];
  zh: boolean;
}) {
  // Zero is a valid diagnostic, but is outside a logarithmic scale's domain.
  // Keep every server value unchanged and switch the entire axis when needed.
  const logarithmic =
    points.length > 0 &&
    points.every(
      (point) => point.average_regret > 0 && point.strategy_change > 0,
    );
  const regret = zh ? "平均正遗憾" : "Mean positive regret";
  const change = zh ? "平均策略变化" : "Average-strategy change";
  return (
    <figure
      aria-label={zh ? "收敛诊断" : "Convergence diagnostics"}
      className="flex flex-col gap-3"
    >
      <figcaption className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-0.5 w-4 bg-chart-1" />
          {regret}
        </span>
        <span className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-0.5 w-4 border-t-2 border-dashed border-chart-2"
          />
          {change}
        </span>
        <span>
          {logarithmic
            ? zh
              ? "纵轴：对数刻度"
              : "Y-axis: logarithmic"
            : zh
              ? "纵轴：线性刻度，保留零值"
              : "Y-axis: linear, preserving zero values"}
        </span>
      </figcaption>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={points}
            margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
          >
            <CartesianGrid stroke="var(--border)" vertical={false} />
            <XAxis
              dataKey="iteration"
              type="number"
              domain={["dataMin", "dataMax"]}
              tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              scale={logarithmic ? "log" : "linear"}
              domain={logarithmic ? ["auto", "auto"] : [0, "auto"]}
              tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              labelFormatter={(value) =>
                `${zh ? "迭代" : "Iteration"} ${value}`
              }
              contentStyle={{
                background: "var(--popover)",
                border: "1px solid var(--border)",
                borderRadius: 8,
              }}
            />
            <Line
              type="linear"
              dataKey="average_regret"
              name={regret}
              stroke="var(--chart-1)"
              dot={false}
              isAnimationActive={false}
            />
            <Line
              type="linear"
              dataKey="strategy_change"
              name={change}
              stroke="var(--chart-2)"
              strokeDasharray="5 3"
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </figure>
  );
}

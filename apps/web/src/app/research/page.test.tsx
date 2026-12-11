import {
  QueryClient,
  QueryClientProvider,
  focusManager,
  onlineManager,
} from "@tanstack/react-query";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { cloneElement, type ReactElement, StrictMode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import Research from "@/app/research/page";
import * as api from "@/lib/api";
import { useLabStore } from "@/lib/store";

// Keep the real controls, query cache, transport, and charts. Only browser layout
// is supplied; all result values in this file are test-only API fixtures.
vi.mock("recharts", async (importOriginal) => ({
  ...(await importOriginal<typeof import("recharts")>()),
  ResponsiveContainer: ({ children }: { children: ReactElement }) =>
    cloneElement(children as ReactElement<{ width: number; height: number }>, {
      width: 600,
      height: 380,
    }),
}));
const bayesian = {
  experiment_id: "bayesian-first",
  runtime_ms: 123,
  prior: { alpha: 2, beta: 2, mean: 0.5 },
  posterior: {
    alpha: 6,
    beta: 5,
    mean: 0.54321,
    credible_level: 0.95,
    credible_interval: [0.23, 0.81],
  },
  density: [],
  distribution: {
    method: "beta-cdf-bins-v1",
    bin_count: 200,
    domain: [0, 1],
    density_units: "probability density",
    limitations: "Test fixture",
    bins: Array.from({ length: 200 }, (_, i) => ({
      left: i / 200,
      right: (i + 1) / 200,
      prior_mass: 0.005,
      posterior_mass: 0.005,
      prior_density: 1,
      posterior_density: 1,
    })),
  },
};
const monte = {
  experiment_id: "monte-first",
  runtime_ms: 345,
  engine: "Python reference",
  seed: 20250902,
  samples: 10000,
  method: "monte_carlo",
  equity: 0.4321,
  win: 0.4,
  tie: 0.0642,
  lose: 0.5358,
  ci_low: 0.41,
  ci_high: 0.46,
  confidence_level: 0.95,
  confidence_method: "hoeffding_v1",
  confidence_scope: "pointwise_fixed_n",
  convergence: [
    { samples: 100, estimate: 0.4, ci_low: 0.2, ci_high: 0.6 },
    { samples: 10000, estimate: 0.4321, ci_low: 0.41, ci_high: 0.46 },
  ],
};
const agents = {
  experiment_id: "agents-first",
  seed: 20250902,
  episodes: 1000,
  runtime_ms: 456,
  benchmark_version: "test-v1",
  confidence_level: 0.95,
  scope: "Test fixture",
  methodology: {
    units: "chips per decision",
    policies: { RandomAgent: "test-only" },
    shared_scenarios: true,
  },
  agents: [
    {
      agent: "RandomAgent",
      average_ev: 12.345,
      decision_regret: 2.01,
      call_frequency: 0.49,
      ci_low: 11.2,
      ci_high: 13.5,
    },
  ],
};
const modes = [
  {
    tab: ["Bayesian model", "贝叶斯模型"],
    run: ["Update posterior", "更新后验"],
    path: "/research/bayesian",
    result: bayesian,
    marker: "54.32%",
    download: ["JSON", "JSON"],
  },
  {
    tab: ["Monte Carlo", "蒙特卡洛"],
    run: ["Run 10,000 samples", "运行 10,000 次"],
    path: "/research/monte-carlo",
    result: monte,
    marker: "41.00% – 46.00%",
    download: ["Download JSON", "下载 JSON"],
  },
  {
    tab: ["Agent comparison", "代理对比"],
    run: ["Compare agents", "比较代理"],
    path: "/research/agents",
    result: agents,
    marker: "12.35",
    download: ["Download full JSON", "下载完整 JSON"],
  },
];
type Pending = {
  path: string;
  body: unknown;
  resolve: (response: Response) => void;
};
let requests: Pending[];
const clients: QueryClient[] = [];
async function advance(ms = 1) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
  await act(async () => {
    await vi.advanceTimersByTimeAsync(1);
  });
}
async function mount() {
  // Even an application-level retry policy must not replay persisted research runs.
  const client = new QueryClient({
    defaultOptions: { mutations: { retry: 2 } },
  });
  clients.push(client);
  const view = render(
    <StrictMode>
      <QueryClientProvider client={client}>
        <Research />
      </QueryClientProvider>
    </StrictMode>,
  );
  await advance();
  return view;
}
async function respond(index: number, payload: unknown, status = 200) {
  await act(async () =>
    requests[index].resolve(
      Response.json(payload, {
        status,
        headers: { "x-request-id": "test-research-request" },
      }),
    ),
  );
  await advance();
}
async function tab(name: string) {
  fireEvent.click(screen.getByRole("tab", { name }));
  await advance();
}

beforeEach(() => {
  vi.useFakeTimers();
  requests = [];
  onlineManager.setOnline(true);
  focusManager.setFocused(true);
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 300, 20),
  );
  vi.spyOn(api, "downloadJson").mockImplementation(() => {});
  vi.stubGlobal(
    "fetch",
    vi.fn(
      (url: string, init: RequestInit) =>
        new Promise<Response>((resolve) => {
          requests.push({
            path: new URL(url).pathname,
            body: JSON.parse(init.body as string),
            resolve,
          });
        }),
    ),
  );
});
afterEach(() => {
  cleanup();
  clients.splice(0).forEach((client) => client.clear());
  onlineManager.setOnline(true);
  focusManager.setFocused(undefined);
  useLabStore.setState({ locale: "en" });
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe.each(["en", "zh"] as const)(
  "research experiment lifecycle (%s)",
  (locale) => {
    const zh = locale === "zh";
    const language = zh ? 1 : 0;
    beforeEach(() => useLabStore.setState({ locale }));

    it("creates no experiment on visits, tab changes, input edits, focus or remount", async () => {
      const view = await mount();
      fireEvent.change(
        screen.getByRole("slider", { name: zh ? "先验 α" : "Prior α" }),
        { target: { value: "3" } },
      );
      for (const mode of modes) await tab(mode.tab[language]);
      focusManager.setFocused(false);
      await advance();
      focusManager.setFocused(true);
      await advance();
      view.unmount();
      await mount();
      await advance(5000);
      expect(requests).toHaveLength(0);
      expect(
        screen.getByText(
          zh
            ? /浏览页面或修改参数不会创建实验/
            : /Browsing or editing parameters creates no experiment/,
        ),
      ).toBeInTheDocument();
    });

    it.each(modes)(
      "submits $path once offline connectivity returns",
      async (mode) => {
        await mount();
        await tab(mode.tab[language]);
        onlineManager.setOnline(false);
        fireEvent.click(
          screen.getByRole("button", { name: mode.run[language] }),
        );
        await advance();
        expect(requests).toHaveLength(0);
        expect(screen.getByRole("status")).toHaveTextContent(
          zh
            ? "恢复连接后将提交本次实验"
            : "will be submitted when back online",
        );
        expect(
          screen.getByRole("button", {
            name: zh ? "等待网络连接" : "Waiting for connection",
          }),
        ).toBeDisabled();
        for (const control of [
          ...screen.queryAllByRole("slider"),
          ...screen.queryAllByRole("textbox"),
          ...screen.queryAllByRole("combobox"),
        ])
          expect(control).toBeDisabled();
        onlineManager.setOnline(true);
        await advance();
        expect(requests).toHaveLength(1);
        expect(requests[0].path).toBe(mode.path);
        expect(screen.getByRole("status")).toHaveTextContent(
          zh ? "实验运行中" : "Experiment running",
        );
        await respond(0, mode.result);
        expect(screen.getByText(mode.marker)).toBeInTheDocument();
        expect(screen.queryByRole("status")).not.toBeInTheDocument();
      },
    );

    it.each(modes)(
      "hides obsolete results and exports during $path reruns and failures",
      async (mode) => {
        await mount();
        await tab(mode.tab[language]);
        fireEvent.click(
          screen.getByRole("button", { name: mode.run[language] }),
        );
        await advance();
        await respond(0, mode.result);
        fireEvent.click(
          screen.getByRole("button", {
            name: mode.download[language],
          }),
        );
        expect(api.downloadJson).toHaveBeenLastCalledWith(
          expect.any(String),
          mode.result,
        );
        fireEvent.click(
          screen.getByRole("button", { name: mode.run[language] }),
        );
        await advance();
        expect(screen.queryByText(mode.marker)).not.toBeInTheDocument();
        expect(
          screen.queryByRole("button", {
            name: mode.download[language],
          }),
        ).not.toBeInTheDocument();
        await respond(1, { detail: "Storage response lost" }, 503);
        expect(screen.getByRole("alert")).toHaveTextContent(
          "test-research-request",
        );
        expect(screen.getByRole("alert")).toHaveTextContent(
          zh ? "请求失败" : "Request failed",
        );
        expect(
          screen.getByRole("link", {
            name: zh ? "查看实验历史" : "View experiments",
          }),
        ).toHaveAttribute("href", "/experiments");
        expect(
          screen.getByText(
            zh
              ? /服务器可能已保存本次实验/
              : /The server may have saved this run/,
          ),
        ).toBeInTheDocument();
        await advance(60_000);
        expect(requests).toHaveLength(2);
        fireEvent.click(
          screen.getByRole("button", { name: mode.run[language] }),
        );
        await advance();
        const next = { ...mode.result, experiment_id: "next-run" };
        await respond(2, next);
        fireEvent.click(
          screen.getByRole("button", {
            name: mode.download[language],
          }),
        );
        expect(api.downloadJson).toHaveBeenLastCalledWith(
          expect.stringContaining("next-run"),
          next,
        );
      },
    );

    it("copies submitted Bayesian parameters and resets result and feedback on edits", async () => {
      const writeText = vi.fn().mockResolvedValue(undefined);
      vi.stubGlobal(
        "navigator",
        Object.create(navigator, {
          clipboard: { value: { writeText } },
        }),
      );
      await mount();
      const prior = screen.getByRole("slider", {
        name: zh ? "先验 α" : "Prior α",
      });
      fireEvent.change(prior, { target: { value: "3" } });
      fireEvent.click(
        screen.getByRole("button", { name: modes[0].run[language] }),
      );
      await advance();
      expect(requests[0].body).toEqual({
        alpha: 3,
        beta: 2,
        aggressive_actions: 4,
        passive_actions: 3,
        credible_level: 0.95,
      });
      expect(prior).toBeDisabled();
      await respond(0, bayesian);
      await act(async () =>
        fireEvent.click(
          screen.getByRole("button", { name: zh ? "复制 JSON" : "Copy JSON" }),
        ),
      );
      expect(JSON.parse(writeText.mock.calls[0][0])).toEqual({
        parameters: { alpha: 3, beta: 2, aggressive: 4, passive: 3 },
        results: bayesian,
      });
      fireEvent.change(prior, { target: { value: "4" } });
      await advance();
      expect(screen.queryByText("54.32%")).not.toBeInTheDocument();
      expect(screen.queryByRole("status")).not.toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: "JSON" }),
      ).not.toBeInTheDocument();
      expect(requests).toHaveLength(1);
    });

    it("keeps downloaded Monte Carlo data available when clipboard permission is denied", async () => {
      vi.stubGlobal(
        "navigator",
        Object.create(navigator, {
          clipboard: {
            value: {
              writeText: vi
                .fn()
                .mockRejectedValue(
                  new DOMException("Denied", "NotAllowedError"),
                ),
            },
          },
        }),
      );
      await mount();
      await tab(modes[1].tab[language]);
      fireEvent.click(
        screen.getByRole("button", { name: modes[1].run[language] }),
      );
      await advance();
      expect(requests[0].body).toMatchObject({
        seed: 20250902,
        samples: 10000,
      });
      await respond(0, monte);
      await act(async () =>
        fireEvent.click(
          screen.getByRole("button", {
            name: zh ? "复制实验 JSON" : "Copy experiment JSON",
          }),
        ),
      );
      expect(screen.getByRole("alert")).toHaveTextContent(
        zh ? "下载 JSON" : "Download JSON",
      );
      fireEvent.click(
        screen.getByRole("button", { name: modes[1].download[language] }),
      );
      expect(api.downloadJson).toHaveBeenLastCalledWith(
        "monte-carlo-monte-first.json",
        monte,
      );
      expect(screen.getByText(/Python reference/)).toBeInTheDocument();
      expect(requests).toHaveLength(1);
    });

    it("preserves pending Bayesian results across tab changes and submits agent seed zero", async () => {
      await mount();
      fireEvent.click(
        screen.getByRole("button", { name: modes[0].run[language] }),
      );
      await advance();
      await tab(modes[2].tab[language]);
      const seed = screen.getByRole("textbox", {
        name: zh ? "随机种子" : "Random seed",
      });
      fireEvent.change(seed, { target: { value: "bad" } });
      expect(
        screen.getByRole("button", { name: modes[2].run[language] }),
      ).toBeDisabled();
      fireEvent.change(seed, { target: { value: "0" } });
      fireEvent.click(
        screen.getByRole("button", { name: modes[2].run[language] }),
      );
      await advance();
      expect(requests[1].body).toEqual({ episodes: 1000, seed: 0 });
      await respond(0, bayesian);
      await respond(1, { ...agents, seed: 0 });
      await tab(modes[0].tab[language]);
      expect(screen.getByText("54.32%")).toBeInTheDocument();
      expect(requests).toHaveLength(2);
    });
  },
);

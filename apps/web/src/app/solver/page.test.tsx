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
  within,
} from "@testing-library/react";
import { cloneElement, type ReactElement } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import Solver from "@/app/solver/page";
import { useLabStore } from "@/lib/store";

// Only layout is supplied by the test; queries, HTTP parsing, controls and charts
// are real. These deliberately distinct server values are test-only fixtures.
vi.mock("recharts", async (importOriginal) => ({
  ...(await importOriginal<typeof import("recharts")>()),
  ResponsiveContainer: ({ children }: { children: ReactElement }) =>
    cloneElement(children as ReactElement<{ width: number; height: number }>, {
      width: 600,
      height: 380,
    }),
}));
const verification = {
  passed: true,
  game_value_player_0: -0.05512,
  known_value_player_0: -1 / 18,
  value_error: 0.00044,
  iterations: 20_000,
};
const result = {
  id: "test-only-job",
  status: "complete",
  iterations: 200,
  average_regret: 0.0123,
  strategy_stability: 0.9876,
  valid_combo_pairs: 90,
  information_sets: 144,
  runtime_ms: 1234,
  engine: "python",
  convergence: [
    { iteration: 10, average_regret: 0.2, strategy_change: 1 },
    { iteration: 200, average_regret: 0.0123, strategy_change: 0 },
  ],
  strategy: {
    AQo: {
      combo_count: 9,
      actions: { check: 0.2, bet_small: 0.3, bet_large: 0.5 },
    },
  },
  tree: { raises: false },
  disclaimer: "Educational fixture",
};
type Pending = {
  path: string;
  body: unknown;
  signal: AbortSignal;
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
  const client = new QueryClient({
    defaultOptions: { queries: { staleTime: 30_000, retry: 1 } },
  });
  clients.push(client);
  const view = render(
    <QueryClientProvider client={client}>
      <Solver />
    </QueryClientProvider>,
  );
  await advance();
  return view;
}
async function respond(
  index: number,
  payload: unknown = verification,
  status = 200,
) {
  await act(async () => {
    requests[index].resolve(
      Response.json(payload, {
        status,
        headers: { "x-request-id": "test-request" },
      }),
    );
  });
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
  vi.stubGlobal(
    "fetch",
    vi.fn(
      (url: string, init: RequestInit) =>
        new Promise<Response>((resolve) => {
          requests.push({
            path: new URL(url).pathname,
            body: init.body ? JSON.parse(init.body as string) : undefined,
            signal: init.signal as AbortSignal,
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

describe.each(["en", "zh"] as const)("solver lifecycle (%s)", (locale) => {
  const zh = locale === "zh";
  const refresh = zh ? "刷新验证" : "Refresh verification";
  const retry = zh ? "重试验证" : "Retry verification";
  const run = zh ? "运行求解器" : "Run solver";
  const pass = zh ? "通过" : "PASS";
  const reading = zh ? "正在读取验证结果" : "Reading verification";
  const fixture = () =>
    within(
      screen.getByRole("region", {
        name: zh ? "Kuhn Poker 验证" : "Kuhn Poker fixture",
      }),
    );
  beforeEach(() => useLabStore.setState({ locale }));

  it("shows the actual startup fixture, iterations and its limitation", async () => {
    await mount();
    expect(fixture().getByRole("status")).toHaveTextContent(reading);
    expect(fixture().queryByText(pass)).not.toBeInTheDocument();
    expect(requests.map((request) => request.path)).toEqual([
      "/solver/kuhn-verification",
    ]);
    await respond(0);
    expect(fixture().getByText(pass)).toBeInTheDocument();
    for (const text of ["20,000", "-0.05512", "0.00044"])
      expect(fixture().getByText(text)).toBeInTheDocument();
    expect(
      fixture().getByText(
        zh ? /不代表后续河牌策略/ : /does not certify subsequent river/,
      ),
    ).toBeInTheDocument();
    expect(fixture().queryByRole("status")).not.toBeInTheDocument();
  });

  it("recovers explicitly after a failed read, without retry loops or solver writes", async () => {
    await mount();
    await respond(0, { detail: "Fixture unavailable" }, 503);
    expect(fixture().getByRole("alert")).toHaveTextContent("test-request");
    expect(fixture().queryByRole("status")).not.toBeInTheDocument();
    await advance(60_000);
    expect(requests).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: retry }));
    await advance();
    expect(fixture().getByRole("status")).toHaveTextContent(reading);
    await respond(1);
    expect(fixture().getByText(pass)).toBeInTheDocument();
    expect(
      requests.every((request) => request.path === "/solver/kuhn-verification"),
    ).toBe(true);
  });

  it("hides a cached pass during refresh and after a failed refresh", async () => {
    await mount();
    await respond(0);
    fireEvent.click(screen.getByRole("button", { name: refresh }));
    await advance();
    expect(fixture().queryByText(pass)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: refresh })).toBeDisabled();
    await respond(1, { detail: "API offline" }, 503);
    expect(fixture().queryByText(pass)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: retry })).toBeEnabled();
  });

  it("preserves a failed numerical check instead of promoting it to a pass", async () => {
    await mount();
    await respond(0, {
      ...verification,
      passed: false,
      value_error: 0.125,
      iterations: 1,
    });
    expect(fixture().getByText(zh ? "未通过" : "FAIL")).toBeInTheDocument();
    expect(fixture().getByText("0.12500")).toBeInTheDocument();
    expect(fixture().queryByText(pass)).not.toBeInTheDocument();
  });

  it("does not repeat the snapshot read on focus or reconnect", async () => {
    await mount();
    await respond(0);
    focusManager.setFocused(false);
    onlineManager.setOnline(false);
    await advance();
    focusManager.setFocused(true);
    onlineManager.setOnline(true);
    await advance();
    expect(requests).toHaveLength(1);
  });

  it("explains an offline initial read and resumes it once connected", async () => {
    onlineManager.setOnline(false);
    await mount();
    expect(requests).toHaveLength(0);
    expect(fixture().getByRole("status")).toHaveTextContent(
      zh ? "等待网络连接" : "Waiting for a connection",
    );
    onlineManager.setOnline(true);
    await advance();
    expect(requests).toHaveLength(1);
    await respond(0);
    expect(fixture().getByText(pass)).toBeInTheDocument();
  });

  it("hides a cached pass while an explicit refresh waits offline", async () => {
    await mount();
    await respond(0);
    onlineManager.setOnline(false);
    fireEvent.click(screen.getByRole("button", { name: refresh }));
    await advance();
    expect(requests).toHaveLength(1);
    expect(fixture().queryByText(pass)).not.toBeInTheDocument();
    expect(fixture().getByRole("status")).toHaveTextContent(
      zh ? "等待网络连接" : "Waiting for a connection",
    );
    onlineManager.setOnline(true);
    await advance();
    await respond(1);
    expect(fixture().getByText(pass)).toBeInTheDocument();
  });

  it("aborts an outstanding snapshot read when navigating away", async () => {
    const view = await mount();
    expect(requests[0].signal.aborted).toBe(false);
    view.unmount();
    expect(requests[0].signal.aborted).toBe(true);
  });

  it("shows running state, locks parameters and displays only server results", async () => {
    await mount();
    await respond(0);
    fireEvent.click(screen.getByRole("button", { name: run }));
    await advance();
    expect(screen.getByRole("status")).toHaveTextContent(
      zh ? "正在等待服务器结果" : "waiting for the server result",
    );
    for (const slider of screen.getAllByRole("slider"))
      expect(slider).toBeDisabled();
    expect(requests[1].path).toBe("/solver/jobs");
    expect(requests[1].body).toMatchObject({
      pot: 100,
      effective_stack: 100,
      iterations: 200,
      bet_small: 0.5,
      bet_large: 1,
    });
    await respond(1, result);
    expect(screen.getByText(/python ·/)).toBeInTheDocument();
    expect(screen.getByText("98.76%")).toBeInTheDocument();
    expect(screen.getByRole("figure")).toHaveTextContent(
      zh ? "保留零值" : "preserving zero values",
    );
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    fireEvent.change(
      screen.getByRole("slider", { name: zh ? "底池" : "Pot" }),
      { target: { value: "110" } },
    );
    await advance();
    expect(screen.queryByRole("figure")).not.toBeInTheDocument();
    expect(screen.queryByText("98.76%")).not.toBeInTheDocument();
    expect(requests).toHaveLength(2);
  });

  it("reports a paused solver submission honestly and submits once online", async () => {
    await mount();
    await respond(0);
    onlineManager.setOnline(false);
    fireEvent.click(screen.getByRole("button", { name: run }));
    await advance();
    expect(screen.getByRole("status")).toHaveTextContent(
      zh ? "恢复连接后将提交" : "will be submitted when back online",
    );
    expect(requests).toHaveLength(1);
    onlineManager.setOnline(true);
    await advance();
    expect(requests).toHaveLength(2);
    await respond(1, result);
    expect(screen.getByText("98.76%")).toBeInTheDocument();
  });

  it("reports failed jobs and leaves reruns to the user", async () => {
    await mount();
    await respond(0);
    fireEvent.click(screen.getByRole("button", { name: run }));
    await advance();
    await respond(1, { detail: "Worker unavailable" }, 503);
    expect(screen.getByRole("status")).toHaveTextContent(
      zh ? "未收到求解结果" : "No solver result received",
    );
    expect(screen.getByText(/Worker unavailable/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: run })).toBeEnabled();
    await advance(60_000);
    expect(requests).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: run }));
    await advance();
    await respond(2, result);
    expect(screen.getByText("98.76%")).toBeInTheDocument();
  });
});

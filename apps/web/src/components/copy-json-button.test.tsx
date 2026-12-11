import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CopyJsonButton } from "./copy-json-button";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe.each([false, true])("JSON clipboard feedback (Chinese: %s)", (zh) => {
  const name = zh ? "复制 JSON" : "Copy JSON";
  const error = zh
    ? "无法访问剪贴板，请使用下载 JSON。"
    : "Clipboard unavailable. Download JSON instead.";
  const value = {
    experiment_id: "test-only",
    results: { seed: 7, label: "测试", equity: 0.123456789 },
  };
  function clipboard(writeText?: ReturnType<typeof vi.fn>) {
    vi.stubGlobal(
      "navigator",
      Object.create(navigator, {
        clipboard: { value: writeText ? { writeText } : undefined },
      }),
    );
  }

  it("confirms only after permission resolves and prevents duplicate writes", async () => {
    let resolve!: () => void;
    const writeText = vi.fn(
      () =>
        new Promise<void>((done) => {
          resolve = done;
        }),
    );
    clipboard(writeText);
    render(<CopyJsonButton value={value} zh={zh} />);
    const button = screen.getByRole("button", { name });
    fireEvent.click(button);
    fireEvent.click(button);
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenCalledWith(JSON.stringify(value, null, 2));
    expect(button).toBeDisabled();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    await act(async () => resolve());
    expect(screen.getByRole("status")).toHaveTextContent(
      zh ? "JSON 已复制。" : "JSON copied.",
    );
    expect(button).toBeEnabled();
  });

  it("handles denied permission and allows an explicit retry", async () => {
    const writeText = vi
      .fn()
      .mockRejectedValueOnce(new DOMException("Denied", "NotAllowedError"))
      .mockResolvedValueOnce(undefined);
    clipboard(writeText);
    render(<CopyJsonButton value={value} zh={zh} />);
    await act(async () =>
      fireEvent.click(screen.getByRole("button", { name })),
    );
    expect(screen.getByRole("alert")).toHaveTextContent(error);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    await act(async () =>
      fireEvent.click(screen.getByRole("button", { name })),
    );
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledTimes(2);
  });

  it("handles browsers without the Clipboard API", async () => {
    clipboard();
    render(<CopyJsonButton value={value} zh={zh} />);
    await act(async () =>
      fireEvent.click(screen.getByRole("button", { name })),
    );
    expect(screen.getByRole("alert")).toHaveTextContent(error);
    expect(screen.getByRole("button", { name })).toBeEnabled();
  });

  it("does not apply an old permission result to a different experiment", async () => {
    let resolve!: () => void;
    clipboard(
      vi.fn(
        () =>
          new Promise<void>((done) => {
            resolve = done;
          }),
      ),
    );
    const view = render(<CopyJsonButton key="first" value={value} zh={zh} />);
    fireEvent.click(screen.getByRole("button", { name }));
    view.rerender(
      <CopyJsonButton
        key="second"
        value={{ experiment_id: "second" }}
        zh={zh}
      />,
    );
    await act(async () => resolve());
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name })).toBeEnabled();
  });
});

"use client";

import { Check, Clipboard } from "lucide-react";
import { useRef, useState } from "react";

import { LoadingLabel } from "@/components/lab-ui";
import { Button } from "@/components/ui/button";
import { copyJson } from "@/lib/api";

// Key this component by the experiment ID so feedback belongs to that result.
export function CopyJsonButton({
  value,
  zh,
  label,
  size = "default",
}: {
  value: unknown;
  zh: boolean;
  label?: string;
  size?: "default" | "sm";
}) {
  const [status, setStatus] = useState<
    "idle" | "pending" | "success" | "error"
  >("idle");
  const inFlight = useRef(false);
  async function copy() {
    if (inFlight.current) return;
    inFlight.current = true;
    setStatus("pending");
    try {
      await copyJson(value);
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }
  const Icon = status === "success" ? Check : Clipboard;
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <Button
        variant="outline"
        size={size}
        onClick={() => void copy()}
        disabled={status === "pending"}
      >
        <Icon data-icon="inline-start" />
        {status === "pending" ? (
          <LoadingLabel>{zh ? "复制中…" : "Copying…"}</LoadingLabel>
        ) : (
          (label ?? (zh ? "复制 JSON" : "Copy JSON"))
        )}
      </Button>
      {status === "success" ? (
        <p role="status" className="text-xs text-success">
          {zh ? "JSON 已复制。" : "JSON copied."}
        </p>
      ) : null}
      {status === "error" ? (
        <p role="alert" className="max-w-xs text-xs text-destructive">
          {zh
            ? "无法访问剪贴板，请使用下载 JSON。"
            : "Clipboard unavailable. Download JSON instead."}
        </p>
      ) : null}
    </div>
  );
}

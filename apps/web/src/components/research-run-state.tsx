"use client";

import { AlertCircle, FlaskConical } from "lucide-react";
import Link from "next/link";

import { LoadingLabel } from "@/components/lab-ui";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export function ResearchRequestError({
  message,
  zh,
}: {
  message: string;
  zh: boolean;
}) {
  return (
    <Alert variant="destructive">
      <AlertCircle />
      <AlertTitle>{zh ? "请求失败" : "Request failed"}</AlertTitle>
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
}

export function ResearchRunState({
  status,
  paused,
  idleDescription,
  zh,
}: {
  status: "idle" | "pending" | "success" | "error";
  paused: boolean;
  idleDescription: string;
  zh: boolean;
}) {
  return (
    <Empty
      className="min-h-[400px]"
      role={status === "pending" ? "status" : undefined}
    >
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FlaskConical />
        </EmptyMedia>
        <EmptyTitle>
          {paused ? (
            zh ? (
              "等待网络连接"
            ) : (
              "Waiting for connection"
            )
          ) : status === "pending" ? (
            <LoadingLabel>
              {zh ? "实验运行中" : "Experiment running"}
            </LoadingLabel>
          ) : status === "error" ? (
            zh ? (
              "未收到实验结果"
            ) : (
              "No experiment result received"
            )
          ) : zh ? (
            "准备运行"
          ) : (
            "Ready to run"
          )}
        </EmptyTitle>
        <EmptyDescription>
          {paused ? (
            zh ? (
              "恢复连接后将提交本次实验，参数已锁定。"
            ) : (
              "This experiment will be submitted when back online. Parameters are locked."
            )
          ) : status === "pending" ? (
            zh ? (
              "正在等待服务器计算并保存结果。"
            ) : (
              "Waiting for the server to compute and save the result."
            )
          ) : status === "error" ? (
            <>
              {zh
                ? "服务器可能已保存本次实验，请先检查历史，再决定是否重新运行。"
                : "The server may have saved this run. Check history before deciding to rerun."}{" "}
              <Link href="/experiments">
                {zh ? "查看实验历史" : "View experiments"}
              </Link>
            </>
          ) : (
            idleDescription
          )}
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}

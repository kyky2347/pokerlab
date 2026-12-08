"use client";

import { useQuery } from "@tanstack/react-query";
import { RefreshCw, Shield, ShieldAlert, ShieldCheck } from "lucide-react";

import { LoadingLabel, Metric } from "@/components/lab-ui";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getJson } from "@/lib/api";

type Kuhn = {
  passed: boolean;
  game_value_player_0: number;
  known_value_player_0: number;
  value_error: number;
  iterations: number;
};

export function KuhnVerification({ zh }: { zh: boolean }) {
  const kuhn = useQuery({
    queryKey: ["kuhn-verification"],
    queryFn: ({ signal }) => getJson<Kuhn>("/solver/kuhn-verification", signal),
    staleTime: Infinity,
    retry: false,
    refetchOnWindowFocus: false,
  });
  // A cached pass must not imply that a failed or paused refresh succeeded.
  const result =
    kuhn.isSuccess && kuhn.fetchStatus === "idle" ? kuhn.data : undefined;
  const Icon = result ? (result.passed ? ShieldCheck : ShieldAlert) : Shield;
  const title = zh ? "Kuhn Poker 验证" : "Kuhn Poker fixture";
  return (
    <Card role="region" aria-label={title}>
      <CardHeader>
        <Icon
          className={
            result
              ? result.passed
                ? "text-success"
                : "text-destructive"
              : "text-muted-foreground"
          }
        />
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          {zh
            ? "独立的启动自检，不代表后续河牌策略已获验证。"
            : "Independent startup check; it does not certify subsequent river strategies."}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        {kuhn.fetchStatus === "paused" ? (
          <p role="status" className="text-sm text-muted-foreground">
            {zh
              ? "等待网络连接后读取验证结果。"
              : "Waiting for a connection to read the verification result."}
          </p>
        ) : kuhn.isFetching ? (
          <div role="status" className="text-sm text-muted-foreground">
            <LoadingLabel>
              {zh ? "正在读取验证结果…" : "Reading verification…"}
            </LoadingLabel>
          </div>
        ) : kuhn.isError ? (
          <Alert variant="destructive">
            <ShieldAlert />
            <AlertTitle>
              {zh ? "无法读取验证结果" : "Verification unavailable"}
            </AlertTitle>
            <AlertDescription>
              <p>
                {zh
                  ? "请检查 API 服务与网络，然后重试。"
                  : "Check the API service and connection, then retry."}
              </p>
              <p>{kuhn.error.message}</p>
            </AlertDescription>
          </Alert>
        ) : result ? (
          <div className="grid grid-cols-2 gap-5">
            <Metric
              label={zh ? "状态" : "Status"}
              value={
                result.passed ? (zh ? "通过" : "PASS") : zh ? "未通过" : "FAIL"
              }
              accent={result.passed ? "success" : "danger"}
            />
            <Metric
              label={zh ? "价值误差" : "Value error"}
              value={result.value_error.toFixed(5)}
            />
            <Metric
              label={zh ? "P0 观测值" : "Observed P0"}
              value={result.game_value_player_0.toFixed(5)}
            />
            <Metric
              label={zh ? "理论值 −1/18" : "Known −1/18"}
              value={result.known_value_player_0.toFixed(5)}
            />
            <Metric
              label={zh ? "验证轮数" : "Verification iterations"}
              value={result.iterations.toLocaleString(zh ? "zh-CN" : "en-US")}
            />
          </div>
        ) : null}
        <div className="flex flex-col gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => void kuhn.refetch()}
            disabled={kuhn.fetchStatus !== "idle"}
          >
            <RefreshCw data-icon="inline-start" />
            {kuhn.isError
              ? zh
                ? "重试验证"
                : "Retry verification"
              : zh
                ? "刷新验证"
                : "Refresh verification"}
          </Button>
          <p className="text-xs text-muted-foreground">
            {zh
              ? "刷新只读取 API 启动时的快照，不重新训练。"
              : "Refresh reads the API startup snapshot without retraining."}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

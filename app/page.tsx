"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import styles from "./workbench.module.css";

type Diagram = {
  id: string;
  elements: unknown[];
  links: unknown[];
};

type Summary = {
  diagramId: string;
  nodeCount: number;
  linkCount: number;
};

const flowId = "@com.horsecoder.common.whuTalent.dataTesting.core/FLOW_RUN";
const endpoint = "/api/engine/flow";

type DiagramWindow = Window & { rsiReadDiagram?: () => Diagram };

export default function Workbench() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [summary, setSummary] = useState<Summary>();
  const [failure, setFailure] = useState("");
  const [running, setRunning] = useState(false);

  async function runDiagram() {
    setRunning(true);
    setFailure("");
    setSummary(undefined);
    try {
      const diagramWindow = frame.current?.contentWindow as DiagramWindow | null | undefined;
      const diagram = diagramWindow?.rsiReadDiagram?.();
      if (!diagram) throw new Error("画布正在加载，请稍后再运行。");
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          flowId,
          params: { structure: JSON.stringify(diagram) },
        }),
      });
      const payload = await response.json();
      if (!response.ok || payload.result !== true) {
        throw new Error(payload.message || `HTTP ${response.status}`);
      }
      const raw = payload.data?.value?.result ?? payload.data?.result;
      setSummary(JSON.parse(raw) as Summary);
    } catch (error) {
      setFailure(error instanceof Error ? error.message : "请求失败");
    } finally {
      setRunning(false);
    }
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1>RSI 数据平台</h1>
          <p>编辑画布中的数据模型，提交给 Spring Boot 流程引擎统计节点与连线。</p>
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
          <Link href="/memory-flow" style={{ padding: "8px 12px", borderRadius: "6px", background: "#0f172a", color: "#fff", textDecoration: "none", fontSize: "14px" }}>
            Memory 工作流
          </Link>
          <Link href="/visual-editor" style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", background: "#fff", color: "#1e293b", textDecoration: "none", fontSize: "14px" }}>
            画布编排编辑器
          </Link>
          <Link href="/query-memory-lab" style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", background: "#fff", color: "#1e293b", textDecoration: "none", fontSize: "14px" }}>
            Query Memory 实验
          </Link>
          <Link href="/dev-examples-bird" style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", background: "#fff", color: "#1e293b", textDecoration: "none", fontSize: "14px" }}>
            BIRD 节点对照
          </Link>
          <Link href="/case-workflows" style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", background: "#fff", color: "#1e293b", textDecoration: "none", fontSize: "14px" }}>Spider / BIRD / BEAVER 案例工作流</Link>
          <button type="button" onClick={runDiagram} disabled={running}>
            {running ? "运行中…" : "运行编排"}
          </button>
        </div>
      </header>

      <section className={styles.panel} aria-labelledby="diagram-title">
        <h2 id="diagram-title">数据编排画布</h2>
        <iframe
          ref={frame}
          src="/visual/index.html"
          title="RSI Data Visual 数据编排画布"
        />
      </section>

      <section className={styles.panel} aria-labelledby="result-title">
        <h2 id="result-title">后端执行结果</h2>
        <div className={styles.result} aria-live="polite">
          <code>POST {endpoint}</code>
          {failure && <p role="alert">调用失败：{failure}</p>}
          {summary ? (
            <dl>
              <div><dt>图 ID</dt><dd>{summary.diagramId}</dd></div>
              <div><dt>节点数</dt><dd>{summary.nodeCount}</dd></div>
              <div><dt>连线数</dt><dd>{summary.linkCount}</dd></div>
            </dl>
          ) : !failure && (
            <p>点击「运行编排」获取后端结果。</p>
          )}
        </div>
      </section>
    </main>
  );
}

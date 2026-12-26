/* ndhmd 에이전트를 켜고 웹 작업대를 연결 코드가 붙은 주소로 엽니다.
 * 더블클릭용: start-mac.command / start-windows.bat 이 이 파일을 부릅니다.
 * 환경 변수
 *   NDHMD_PAGE     열 페이지 (기본: GitHub Pages)
 *   NDHMD_BROWSER  쓸 브라우저 (맥: 앱 이름, 예 "Google Chrome". 비우면 기본 브라우저)
 *   NDHMD_NO_OPEN  1 이면 브라우저를 열지 않음 (시험용)
 * 덧붙인 인자는 ndhmd-agent.mjs 에 그대로 넘깁니다. */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PAGE = process.env.NDHMD_PAGE || "https://xltxlvr.github.io/ndhmdwriter-webapp/app/";
const ORIGIN = new URL(PAGE).origin;
const args = process.argv.slice(2);
const flag = n => { const i = args.findIndex(a => a === n || a.startsWith(n + "=")); return i < 0 ? null : args[i].includes("=") ? args[i].slice(n.length + 1) : args[i + 1]; };
const port = +(flag("--port") || 47321);
const readToken = () => {
  const t = flag("--token") || process.env.NDHMD_AGENT_TOKEN; if (t) return t;
  try { return fs.readFileSync(path.join(os.homedir(), ".ndhmd-agent", "token"), "utf8").trim(); } catch { return ""; }
};
/* 그 포트에 무엇이 있는가: null(없음) | {status, agent} */
async function probe() {
  try {
    const r = await fetch(`http://127.0.0.1:${port}/hello`, { headers: { Origin: ORIGIN }, signal: AbortSignal.timeout(2000) });
    const j = await r.json().catch(() => null);
    return { status: r.status, agent: r.status === 403 || (j && j.agent === "ndhmd-agent") };
  } catch { return null; }
}
function openPage() {
  const token = readToken(), url = PAGE + (token ? "#token=" + encodeURIComponent(token) : "");
  if (process.env.NDHMD_NO_OPEN === "1") { console.log("[start] 열 주소: " + PAGE + (token ? "#token=(연결 코드)" : "")); return; }
  const b = process.env.NDHMD_BROWSER;
  const [cmd, a, o] = process.platform === "darwin" ? ["open", b ? ["-a", b, url] : [url], {}]
    : process.platform === "win32" ? ["cmd", ["/c", "start", '""', b ? `"${b}"` : "", `"${url}"`].filter(Boolean), { windowsVerbatimArguments: true }]
    : [b || "xdg-open", [url], {}];
  const p = spawn(cmd, a, { stdio: "ignore", ...o });
  const fail = () => console.log("[start] 브라우저를 열지 못했습니다. 직접 여십시오: " + url);
  p.on("error", fail); p.on("exit", c => { if (c) fail(); });
}

const found = await probe();
if (found) {
  if (!found.agent) { console.error(`[start] 포트 ${port} 를 다른 프로그램이 쓰고 있습니다.`); process.exit(1); }
  if (found.status === 403) { console.error("[start] 이미 켜진 에이전트가 이 페이지를 허용하지 않습니다. 그 창을 닫고 다시 실행하십시오."); process.exit(1); }
  console.log("[start] 에이전트가 이미 켜져 있습니다. 페이지만 엽니다.");
  openPage();
} else {
  const child = spawn(process.execPath, [path.join(HERE, "ndhmd-agent.mjs"), "--origin", ORIGIN, ...args], { stdio: "inherit" });
  let done = false;
  child.on("exit", c => { done = true; process.exit(c ?? 0); });
  for (const s of ["SIGINT", "SIGTERM", "SIGHUP"]) process.on(s, () => { if (!done) child.kill("SIGTERM"); });
  for (let i = 0; i < 100 && !done; i++) {
    await new Promise(r => setTimeout(r, 200));
    const p = await probe();
    if (p && p.agent) { openPage(); console.log("[start] 이 창을 닫으면 에이전트가 꺼집니다."); break; }
  }
}

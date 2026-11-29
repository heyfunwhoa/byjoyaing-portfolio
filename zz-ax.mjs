import { chromium } from "playwright"; import AxeBuilder from "@axe-core/playwright"; import fs from "fs";
const paths = fs.readFileSync("/tmp/vp","utf8").trim().split("\n");
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-proxy-server"] });
const c = await b.newContext({ viewport: { width: 1280, height: 900 } });
const agg = {}; let n=0, non200=[];
for (const path of paths) { const p = await c.newPage();
  const r = await p.goto("http://localhost:3311" + path, { waitUntil: "load", timeout: 120000 }).catch(()=>null);
  if (r?.status() !== 200) non200.push(path+" "+r?.status());
  const a = await new AxeBuilder({ page: p }).analyze(); n++;
  for (const v of a.violations) (agg[v.id] ??= []).push(path + " :: " + v.nodes[0].html.slice(0,140));
  await p.close(); }
console.log("pages:", n, "non-200:", non200.slice(0,5).join(", ") || "none"); for (const [k,v] of Object.entries(agg)) { console.log(k, v.length); v.slice(0,4).forEach(x=>console.log("   ",x)); }
await b.close();

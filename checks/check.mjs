// Checks the published page after every change. Uses a local copy and blocks every outside address, so no test entry can reach the real records.
import fs from "node:fs"; import path from "node:path"; import http from "node:http"; import crypto from "node:crypto"; import { execFileSync } from "node:child_process"; import { chromium } from "playwright-core";
const root = path.resolve(process.argv[2] || "."), read = f => fs.readFileSync(path.join(root, f), "utf8"), bad = [];
const ok = (name, pass, more = "") => { console.log(pass ? "PASS" : "FAIL", name, pass ? "" : more); if (!pass) bad.push(name); };
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => [".git", "node_modules"].includes(e.name) ? [] : e.isDirectory() ? walk(path.join(d, e.name)) : [path.relative(root, path.join(d, e.name))]);

// 1. Nothing private in the public files
const files = walk(root), text = files.filter(f => /\.(js|mjs|html|json|webmanifest|yml|md|txt|css)$/.test(f));
ok("no data or script files", !files.some(f => /\.(gs|csv|xlsx?|docx?|pdf|zip|env)$/i.test(f)), files.join(" "));
ok("no email addresses", !text.some(f => /[\w.+-]+@[\w-]+\.(com|co|net|org|pk)\b/i.test(read(f))), text.filter(f => /[\w.+-]+@[\w-]+\.(com|co|net|org|pk)\b/i.test(read(f))).join(" "));
ok("no Sheet or Drive addresses", !text.some(f => /(?<![\w-])1[\w-]{43}(?![\w-])|docs\.google\.com\/|drive\.google\.com\//.test(read(f))));
ok("no private keys", !text.some(f => /-----BEGIN [A-Z ]*PRIVATE KEY|client_secret["' :=]+[\w-]{10}|gh[pos]_\w{20}/.test(read(f))));

// 2. The files belong together
for (const f of ["app.js", "config.js", "sw.js"]) { let e = ""; try { execFileSync("node", ["--check", path.join(root, f)], { stdio: "pipe" }); } catch (x) { e = String(x.stderr).slice(0, 200); } ok(f + " is valid", !e, e); }
const html = read("index.html"), build = (read("app.js").match(/BUILD="(\d{12})"/) || [])[1];
ok("one version everywhere", !!build && html.includes("app.js?v=" + build) && html.includes("config.js?v=" + build) && read("sw.js").includes('V="' + build + '"'), build);
const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => "sha256-" + crypto.createHash("sha256").update(m[1]).digest("base64"));
ok("security rule matches the page", inline.length === 1 && html.includes("'" + inline[0] + "'") && /default-src 'none'/.test(html) && !/script-src[^;]*unsafe/.test(html));
ok("page is not too heavy", ["index.html", "app.js", "config.js", "logo.png"].reduce((n, f) => n + fs.statSync(path.join(root, f)).size, 0) < 350000);

// 3. It opens and works
const types = { ".js": "text/javascript", ".html": "text/html", ".png": "image/png", ".webmanifest": "application/json", ".woff2": "font/woff2" };
const server = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(new URL(q.url, "http://x").pathname)); if (!f.startsWith(root)) { r.statusCode = 404; return r.end(); } if (f.endsWith("/") || f === root) f = path.join(root, "index.html"); if (!fs.existsSync(f)) { r.statusCode = 404; return r.end(); } r.setHeader("content-type", types[path.extname(f)] || "text/plain"); r.end(fs.readFileSync(f)); }).listen(0);
const site = "http://localhost:" + server.address().port + "/", browser = await chromium.launch({ channel: "chrome" });
try {
  for (const [w, h] of [[360, 740], [1366, 768]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } }), faults = []; let sent = 0;
    await ctx.route(u => u.hostname !== "localhost", r => { sent++; return r.abort(); });
    const p = await ctx.newPage(); p.on("pageerror", e => faults.push(String(e))); p.on("console", m => /Content Security/.test(m.text()) && faults.push(m.text()));
    for (const s of ["", "add/1", "share", "help", "signin", "join", "nonsense"]) {
      await p.goto(site + "#/" + s); await p.waitForTimeout(350);
      ok(`${w} px: ${s || "home"}`, await p.locator("h1").count() === 1 && await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await p.goto(site + "#/add/1"); await p.locator(".nav .btn").click(); ok(`${w} px: empty form is refused`, (await p.locator("h1").innerText()) === "New client" && await p.locator(".f .err:visible").count() > 0);
    ok(`${w} px: no faults`, !faults.length, faults.join(" | "));
    if (w === 360) { await p.goto(site); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(1500); await ctx.setOffline(true); await p.reload(); await p.waitForTimeout(600); ok("opens without internet", await p.locator("h1").count() === 1); }
    await ctx.close();
  }
} finally { await browser.close(); server.close(); }
console.log(bad.length ? "\nFAILED: " + bad.join(", ") : "\nAll checks passed"); process.exit(bad.length ? 1 : 0);

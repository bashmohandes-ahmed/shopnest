// Static validation for the ShopNest demo (no dependencies).
import { readFileSync, existsSync } from "node:fs";
import vm from "node:vm";

const errors = [];
const read = (f) => (existsSync(f) ? readFileSync(f, "utf8") : (errors.push(`missing file: ${f}`), ""));

const index = read("index.html");
const main = read("main.html");
read("README.md"); read("LICENSE");
if (index && main && index !== main) errors.push("index.html and main.html differ (keep both entry points in sync)");

// Inline script must parse.
const script = index.match(/<script>([\s\S]*)<\/script>/)?.[1] ?? "";
try { new vm.Script(script); } catch (e) { errors.push(`inline script does not parse: ${e.message}`); }

// Every referenced element id / view must exist (admin-bell is created at runtime).
const defined = new Set([...index.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
const refs = new Set([
  ...[...index.matchAll(/getElementById\(['"]([^'"]+)['"]\)/g)].map((m) => m[1]),
  ...[...index.matchAll(/show(?:View|Page)\(['"]([^'"]+)['"]\)/g)].map((m) => m[1]),
]);
for (const r of refs) if (!defined.has(r) && r !== "admin-bell" && !r.includes("${")) errors.push(`referenced id not in page: ${r}`);

// Every inline onclick handler must be defined.
const fns = new Set([...index.matchAll(/function ([A-Za-z_]+)\(/g)].map((m) => m[1]));
for (const m of index.matchAll(/onclick="([A-Za-z_]+)\(/g))
  if (!fns.has(m[1])) errors.push(`onclick handler not defined: ${m[1]}`);

// Demo hygiene: no hardcoded credentials, no blue/white backgrounds.
if (/password\s*:\s*['"][^'"]+['"]/.test(index)) errors.push("hardcoded password literal found");
if (/background[^;{}]*(#fff\b|#ffffff\b|\bwhite\b|\bblue\b|#667eea)/i.test(index)) errors.push("blue/white background found");

if (errors.length) { console.error("✗ validation failed:\n- " + errors.join("\n- ")); process.exit(1); }
console.log("✓ validation passed: entry points in sync, script parses, ids/handlers resolve, no hardcoded credential, palette ok");

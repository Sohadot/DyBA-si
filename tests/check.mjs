// Static checks for index.html. Run: node tests/check.mjs
import { readFileSync, existsSync } from "node:fs";
const root = new URL("..", import.meta.url).pathname;
const html = readFileSync(root + "index.html", "utf8");
let fails = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS " : "FAIL ") + msg); if (!cond) fails++; };

const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
const dup = ids.filter((v, i) => ids.indexOf(v) !== i);
ok(dup.length === 0, "unique ids" + (dup.length ? " (dupes: " + dup.join(",") + ")" : ""));
const anchors = [...html.matchAll(/href="#([^"]*)"/g)].map(m => m[1]);
const missing = anchors.filter(a => !ids.includes(a));
ok(missing.length === 0, "every #anchor has a target" + (missing.length ? " (missing: " + missing.join(",") + ")" : ""));
ok((html.match(/<main\b/g) || []).length === 1, "exactly one <main>");
const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
for (const id of ["thesis", "architecture", "studio", "owners", "knowledge", "acquire"]) ok(main.includes('id="' + id + '"'), "#" + id + " inside <main>");
ok((html.match(/<h1\b/g) || []).length === 1, "exactly one <h1>");
ok(/class="skip" href="#main"/.test(html), "skip link to #main");
for (const p of ["og:title", "og:description", "og:image", "og:url", "og:image:width", "og:image:height", "og:image:alt"]) ok(html.includes('property="' + p + '"'), "meta " + p);
for (const n of ["twitter:card", "twitter:title", "twitter:image", "description"]) ok(html.includes('name="' + n + '"'), "meta " + n);
ok(html.includes('rel="canonical" href="https://dyba.si/"'), "canonical https://dyba.si/");
const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
let graph = null; try { graph = JSON.parse(ld[1])["@graph"]; } catch (e) {}
ok(Array.isArray(graph) && ["WebSite", "WebPage", "Organization", "DefinedTermSet"].every(t => graph.some(g => g["@type"] === t)), "JSON-LD parses with WebSite/WebPage/Organization/DefinedTermSet");
const js = html.match(/<script>([\s\S]*?)<\/script>/)[1];
try { new Function(js); ok(true, "inline script parses"); } catch (e) { ok(false, "inline script parses: " + e.message); }
for (const f of ["assets/social-card.png", "assets/favicon.svg", "robots.txt", "sitemap.xml", "llms.txt", "CNAME"]) ok(existsSync(root + f), "file " + f);
ok(readFileSync(root + "robots.txt", "utf8").includes("Sitemap: https://dyba.si/sitemap.xml"), "robots.txt points to sitemap");
const png = readFileSync(root + "assets/social-card.png");
ok(png.readUInt32BE(16) === 1200 && png.readUInt32BE(20) === 630, "social-card.png is 1200x630");
ok(!/superintelligence (is|exists) (here|today)/i.test(html), "no claim that superintelligence exists today");
console.log(fails ? fails + " check(s) failed" : "all checks passed");
process.exit(fails ? 1 : 0);

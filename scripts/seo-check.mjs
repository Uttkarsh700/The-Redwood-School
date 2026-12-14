// Exercise the completed Next build by default. Pass an origin to test a deployed site.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { readFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import parser from "next/dist/compiled/node-html-parser/index.js";

const canonicalOrigin = "https://theredwoodschool.com";
const args = process.argv.slice(2);
const remote = args.find(value => !value.startsWith("--"));
let base = remote && new URL(remote).origin;
let server;
const errors = [];
const check = (condition, message) => { if (!condition) errors.push(message); };
const documents = new Map();
const graph = new Map();
const resources = new Set();
const titles = new Set(), descriptions = new Set();
const inventory = [];
const get = (path, method = "GET") => fetch(new URL(path, base), {
  method, redirect: "manual", signal: AbortSignal.timeout(30000), headers: { "user-agent": "Redwood-SEO-Check/1.0" },
});

async function localServer() {
  const socket = createServer();
  await new Promise(resolve => socket.listen(0, "127.0.0.1", resolve));
  const port = socket.address().port;
  await new Promise(resolve => socket.close(resolve));
  base = "http://127.0.0.1:" + port;
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)],
    { stdio: ["ignore", "ignore", "inherit"], windowsHide: true });
  for (let attempt = 0; attempt < 80; attempt++) {
    if (server.exitCode !== null) throw Error("Next server exited during startup");
    try { await get("/robots.txt", "HEAD"); return; } catch { await delay(200); }
  }
  throw Error("Production server failed to start");
}

async function documentAt(path) {
  if (!documents.has(path)) {
    const response = await get(path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get("content-type") ?? "", /text\/html/, path);
    documents.set(path, parser.parse(await response.text()));
  }
  return documents.get(path);
}

async function run() {
  if (!base) await localServer();
  if (base === canonicalOrigin) {
    const home = await get("/", "HEAD");
    if ([301, 308].includes(home.status)) {
      const target = new URL(home.headers.get("location"), base);
      const www = new URL(canonicalOrigin);
      www.hostname = "www." + www.hostname;
      assert.equal(target.href, www.href, "Unexpected homepage redirect");
      console.warn(`Hosting redirects ${base} to ${target.origin}. Checking the served HTML against ${canonicalOrigin} canonicals.`);
      base = target.origin;
    }
  }
  const sitemap = await get("/sitemap.xml"), robots = await get("/robots.txt"), llms = await get("/llms.txt");
  for (const [response, type] of [[sitemap, /xml/], [robots, /text\/plain/], [llms, /text\/plain/]]) {
    assert.equal(response.status, 200, response.url);
    assert.match(response.headers.get("content-type") ?? "", type);
  }
  const xml = await sitemap.text(), rules = await robots.text(), directory = await llms.text();
  assert.match(xml, /<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">/);
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]));
  assert.ok(urls.length && urls.some(url => url.pathname === "/"));
  const routes = new Set(urls.map(url => url.pathname));
  assert.equal(routes.size, urls.length, "Duplicate sitemap entries");
  assert.ok(rules.includes("Sitemap: " + canonicalOrigin + "/sitemap.xml"));
  assert.match(rules, /User-Agent: \*/i); assert.match(rules, /Allow: \/\s/i);
  assert.doesNotMatch(rules, /^Disallow:\s*\/\s*$/mi);
  assert.match(directory, /^# The Redwood School\s+> /);
  if (!remote) {
    const manifest = JSON.parse(await readFile(".next/server/app-paths-manifest.json", "utf8"));
    const prerender = JSON.parse(await readFile(".next/prerender-manifest.json", "utf8"));
    for (const key of Object.keys(manifest)) {
      if (!key.endsWith("/page") || key.includes("[") || key.includes("/_") || key === "/our-story/page") continue;
      const route = key.slice(0, -5) || "/";
      check(routes.has(route), "Missing route in sitemap: " + route);
    }
    for (const key of Object.keys(prerender.routes).filter(path => path.startsWith("/blog/"))) check(routes.has(key), "Missing article: " + key);
  }
  const internalLinks = new Set();
  function link(href, from) {
    if (!href || href.startsWith("mailto:") || href.startsWith("tel:")) return;
    const url = new URL(href, new URL(from, canonicalOrigin));
    if (url.origin !== canonicalOrigin) return;
    internalLinks.add(url.pathname + url.search + url.hash);
    if (!graph.has(from)) graph.set(from, new Set());
    graph.get(from).add(url.pathname + url.search);
  }
  for (const match of directory.matchAll(/\]\(([^)]+)\)/g)) {
    const href = match[1];
    if (href.startsWith("mailto:")) continue;
    check(href.startsWith(canonicalOrigin + "/"), "Unexpected llms.txt URL " + href);
    link(href, "/llms.txt");
  }
  for (const url of urls) {
    const path = url.pathname;
    check(url.origin === canonicalOrigin && !url.search && !url.hash && !path.startsWith("/api/"), "Invalid sitemap URL " + url);
    const doc = await documentAt(path);
    const meta = selector => doc.querySelector(selector)?.getAttribute("content") ?? "";
    const title = doc.querySelector("head title")?.text.trim(), description = meta('head meta[name="description"]');
    check(title && doc.querySelectorAll("title").filter(el => el.parentNode?.tagName === "HEAD").length === 1 && !titles.has(title), path + " missing/duplicate title");
    check(description && doc.querySelectorAll('meta[name="description"]').length === 1 && !descriptions.has(description), path + " missing/duplicate description");
    titles.add(title); descriptions.add(description);
    const canon = doc.querySelectorAll('link[rel="canonical"]');
    const canonical = canon[0]?.getAttribute("href");
    check(canon.length === 1 && canonical?.startsWith("https://") && new URL(canonical).href === url.href, path + " canonical");
    check(!/noindex/i.test(meta('meta[name="robots"]')), path + " noindex");
    check(doc.querySelectorAll("h1").length === 1 && doc.querySelector("main") && doc.querySelector("html")?.getAttribute("lang") === "en", path + " h1/main/language");
    for (const key of ["title","description","site_name","type","url","image","image:alt"]) check(meta('head meta[property="og:' + key + '"]'), path + " missing og:" + key);
    check(new URL(meta('meta[property="og:url"]')).href === url.href, path + " og:url");
    check(meta('meta[name="twitter:card"]') === "summary_large_image", path + " Twitter card");
    for (const key of ["og:image", "twitter:image"]) {
      const img = meta('meta[' + (key.startsWith("og") ? "property" : "name") + '="' + key + '"]');
      check(img.startsWith(canonicalOrigin + "/"), path + " incorrect preview host: " + img);
      if (img) resources.add(new URL(img).pathname);
    }
    for (const img of doc.querySelectorAll("img")) {
      check(img.hasAttribute("alt"), path + " missing image alt");
      const src = img.getAttribute("src");
      if (src?.startsWith("/")) {
        const image = new URL(src, canonicalOrigin);
        const asset = image.pathname === "/_next/image" ? image.searchParams.get("url") : image.pathname;
        if (asset?.startsWith("/")) resources.add(asset);
      }
    }
    for (const el of doc.querySelectorAll("[src],link[href]")) check(!/^http:\/\//.test(el.getAttribute("src") || el.getAttribute("href") || ""), path + " mixed content");
    for (const a of doc.querySelectorAll("a[href]")) link(a.getAttribute("href"), path);
    const nodes = doc.querySelectorAll('script[type="application/ld+json"]').flatMap(el => JSON.parse(el.innerHTML)["@graph"]);
    const types = nodes.map(n => n["@type"]);
    check(nodes.some(n => n["@id"] === url.href + "#webpage" && n.url === url.href), path + " page schema URL");
    check(nodes.every(n => n["@id"]?.startsWith(canonicalOrigin + "/")), path + " schema identifiers");
    check(types.includes("EducationalOrganization") && types.includes("WebSite"), path + " site schema");
    check(new Set(nodes.map(n => n["@id"])).size === nodes.length, path + " duplicate schema identifiers");
    if (path !== "/") check(types.includes("BreadcrumbList"), path + " breadcrumbs");
    if (path.startsWith("/programs/")) check(nodes.some(n => n["@type"] === "Course" && n.provider?.["@id"] && n.hasCourseInstance?.courseMode), path + " course schema");
    if (path.startsWith("/blog/")) check(types.includes("BlogPosting"), path + " article schema");
    if (path === "/resources/faq") check(nodes.some(n => n["@type"] === "FAQPage" && n.mainEntity?.length === doc.querySelectorAll("details details").length), path + " FAQ parity");
    const entity = nodes.find(n => n["@type"] === "BlogPosting" || n["@type"] === "Course");
    const intent = entity?.articleSection ? entity.articleSection + " — " + entity.description :
      entity?.educationalLevel ? entity.name + " online course " + entity.educationalLevel.toLowerCase() : ({ "/":"Compare online data and AI programs", "/blog":"Browse practical data and AI guides",
      "/policies":"Read school and enrollment policies", "/resources/faq":"Get admissions and learning answers" })[path];
    inventory.push([nodes.find(node => node["@id"] === url.href + "#webpage")?.name ?? title, path, title, description, intent, url.href, "Index", types.slice(2).join(", ")]);
  }
  for (const target of internalLinks) {
    const url = new URL(target, canonicalOrigin), path = url.pathname + url.search;
    if (/\.[a-z0-9]+$/i.test(url.pathname)) { resources.add(path); continue; }
    const doc = await documentAt(path);
    if (url.search) for (const a of doc.querySelectorAll('main a[href^="/blog/"]')) link(a.getAttribute("href"), path);
    if (url.hash) check(doc.querySelectorAll("[id]").some(el => el.id === decodeURIComponent(url.hash.slice(1))), "Missing fragment " + target);
  }
  for (const path of resources) {
    const res = await get(path, "HEAD");
    check(res.status === 200, path + " asset status " + res.status);
    if (path.startsWith("/share/") || path.endsWith("/opengraph-image.png")) check(res.headers.get("content-type")?.includes("image/png"), path + " preview format");
  }
  const accessible = new Set(["/"]);
  for (let depth = 0; depth < 3; depth++) for (const path of [...accessible]) for (const target of graph.get(path) ?? []) accessible.add(target);
  for (const path of routes) check(accessible.has(path), path + " unreachable within three HTML links");
  for (const path of ["/blog?q=redwood", "/blog?topic=careers"]) {
    const doc = await documentAt(path);
    check(doc.querySelector('meta[name="robots"]')?.getAttribute("content")?.includes("noindex"), path + " search indexing");
  }
  for (const path of ["/missing-redwood-page", "/blog/never-published-redwood-article"]) check((await get(path)).status === 404, path + " soft 404");
  for (const [path, target] of [["/our-story","/#our-story"],["/privacy-policy","/policies#privacy-policy"],["/terms-of-service","/policies#terms-of-service"],["/cookie-settings","/policies#cookie-settings"]]) {
    const response = await get(path);
    check([301,308].includes(response.status) && new URL(response.headers.get("location") || "/",base).href === new URL(target,base).href, path + " redirect");
  }
  if (args.includes("--inventory")) {
    console.log("| Page | Path | Title | Description | Intent or audience | Canonical | Indexing | Page schema |\n|---|---|---|---|---|---|---|---|");
    for (const row of inventory) console.log("| " + row.map(cell => String(cell).replaceAll("|","\\|")).join(" | ") + " |");
  }
  assert.equal(errors.length, 0, errors.join("\n"));
  console.log(`SEO checks passed: ${routes.size} canonical pages, ${internalLinks.size} internal destinations, ${resources.size} resources.`);
}

try { await run(); } catch (error) { console.error(error.message); process.exitCode = 1; }
finally { server?.kill(); }

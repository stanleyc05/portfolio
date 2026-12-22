import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out");
const BACKUP_DIR = path.join(ROOT, "backup");
const OUTPUT_FILE = path.join(BACKUP_DIR, "portfolio-single.html");
const INLINE_FONTS = process.argv.includes("--inline-fonts");

function escapeInlineScript(js) {
  return js.replace(/<\/script/gi, "<\\/script");
}

function toBase64DataUri(filePath, mime) {
  const buf = fs.readFileSync(filePath);
  return `data:${mime};base64,${buf.toString("base64")}`;
}

function main() {
  if (!fs.existsSync(path.join(OUT_DIR, "index.html"))) {
    console.log("Building static export...");
    execSync("npm run build", { cwd: ROOT, stdio: "inherit" });
  }

  let html = fs.readFileSync(path.join(OUT_DIR, "index.html"), "utf8");

  // 1. Guard history.pushState / replaceState when opened via file:// or about:srcdoc (Google Sites iframe)
  const sandboxGuard = `<script>
(function () {
  if (location.protocol === "file:" || location.protocol === "about:" || location.origin === "null") {
    var origPush = history.pushState.bind(history);
    var origReplace = history.replaceState.bind(history);
    history.pushState = function (s, t, u) { try { return origPush(s, t, u); } catch (e) {} };
    history.replaceState = function (s, t, u) { try { return origReplace(s, t, u); } catch (e) {} };
  }
})();
</script>`;
  html = html.replace("<head>", `<head>${sandboxGuard}`);

  // 2. Replace Google Fonts CSS / local woff2 references
  const googleFontsLink = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Noto+Sans+TC:wght@400;500;600;700&display=swap">`;
  if (!INLINE_FONTS) {
    html = html.replace("</head>", `${googleFontsLink}</head>`);
  }

  // 3. Inline all stylesheet <link rel="stylesheet" href="/_next/static/css/...">
  html = html.replace(
    /<link\s+rel="stylesheet"\s+href="(\/_next\/static\/css\/[^"]+)"[^>]*\/?>/g,
    (_, href) => {
      const cssPath = path.join(OUT_DIR, href.replace(/^\//, ""));
      if (!fs.existsSync(cssPath)) return "";
      let css = fs.readFileSync(cssPath, "utf8");
      if (INLINE_FONTS) {
        css = css.replace(/url\((\/_next\/static\/media\/[^)]+)\)/g, (m, mediaHref) => {
          const mediaPath = path.join(OUT_DIR, mediaHref.replace(/^\//, ""));
          if (!fs.existsSync(mediaPath)) return m;
          return `url(${toBase64DataUri(mediaPath, "font/woff2")})`;
        });
      } else {
        // Drop @font-face rules referencing local /_next/static/media/*.woff2 since Google Fonts CDN is included
        css = css.replace(/@font-face\{[^}]*\/_next\/static\/media\/[^}]*\}/g, "");
      }
      return `<style>${css}</style>`;
    }
  );

  // 4. Inline all <script src="/_next/static/chunks/..."> (remove async so execution order is deterministic)
  html = html.replace(
    /<script\s+src="(\/_next\/static\/chunks\/[^"]+)"([^>]*)><\/script>/g,
    (_, src, attrs) => {
      if (attrs.includes("noModule")) return "";
      const jsPath = path.join(OUT_DIR, src.replace(/^\//, ""));
      if (!fs.existsSync(jsPath)) return "";
      const js = fs.readFileSync(jsPath, "utf8");
      return `<script>${escapeInlineScript(js)}</script>`;
    }
  );

  // Also remove preload links for chunks/images that are now inlined
  html = html.replace(/<link\s+rel="preload"\s+as="script"[^>]*\/?>/g, "");

  // 5. Inline /line-qr.jpg as base64 data URI everywhere (HTML + JS)
  const lineQrPath = path.join(OUT_DIR, "line-qr.jpg");
  if (fs.existsSync(lineQrPath)) {
    const lineQrDataUri = toBase64DataUri(lineQrPath, "image/jpeg");
    html = html.replaceAll("/line-qr.jpg", lineQrDataUri);
  }

  fs.mkdirSync(BACKUP_DIR, { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, html, "utf8");

  const stats = fs.statSync(OUTPUT_FILE);
  const kb = (stats.size / 1024).toFixed(1);
  const mb = (stats.size / (1024 * 1024)).toFixed(2);
  console.log(`Exported single-file HTML to: ${OUTPUT_FILE}`);
  console.log(`Size: ${kb} KB (${mb} MB)`);
}

main();

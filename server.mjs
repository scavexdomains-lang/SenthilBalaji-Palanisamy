import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3220);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

async function resolveFile(urlPathname) {
  let decoded = decodeURIComponent(urlPathname);
  if (decoded === "/") decoded = "/index.html";

  const candidate = path.resolve(__dirname, "." + decoded);
  if (!candidate.startsWith(__dirname + path.sep) && candidate !== __dirname) {
    return null;
  }

  try {
    const stat = await fs.stat(candidate);
    if (stat.isFile()) return candidate;
  } catch {
    // Try clean-URL .html resolution
  }

  if (!path.extname(decoded)) {
    const htmlCandidate = path.resolve(__dirname, "." + decoded + ".html");
    if (htmlCandidate.startsWith(__dirname + path.sep)) {
      try {
        const stat = await fs.stat(htmlCandidate);
        if (stat.isFile()) return htmlCandidate;
      } catch {
        // not found
      }
    }
  }

  return null;
}

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const filePath = await resolveFile(reqUrl.pathname);

  if (!filePath) {
    res.writeHead(404, {
      "Content-Type": "text/html; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    });
    res.end(
      '<!DOCTYPE html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>404 Page Not Found | Senthilbalaji P.</title><link rel="stylesheet" href="/assets/css/styles.css"></head><body><main class="container section"><span class="verified-pill">404 · Route Not Found</span><h1 class="hero-title" style="margin-top:1rem;">Page Not Found</h1><p class="hero-lead">The requested profile route could not be located. Return to the official executive portfolio index.</p><div class="btn-row"><a class="btn btn-primary" href="/">Official Portfolio Home</a><a class="btn btn-outline" href="/contact-senthilbalaji">Contact Desk</a></div></main></body></html>'
    );
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  const isAsset = filePath.includes(`${path.sep}assets${path.sep}`);
  const cacheControl = isAsset
    ? "public, max-age=31536000, immutable"
    : "public, max-age=0, must-revalidate";

  const data = await fs.readFile(filePath);

  res.writeHead(200, {
    "Content-Type": contentType,
    "Cache-Control": cacheControl,
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  });
  res.end(data);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Executive HTML portfolio serving at http://localhost:${PORT}`);
});

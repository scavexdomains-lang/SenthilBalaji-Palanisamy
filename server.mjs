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
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(
      '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>404 Not Found | Senthilbalaji P.</title><link rel="stylesheet" href="/assets/css/styles.css"></head><body><main class="container section"><h1>Page Not Found</h1><p style="margin-top:1rem;"><a class="btn btn-dark" href="/">Return to Official Portfolio</a></p></main></body></html>'
    );
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  const data = await fs.readFile(filePath);

  res.writeHead(200, {
    "Content-Type": contentType,
    "X-Content-Type-Options": "nosniff",
  });
  res.end(data);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Executive HTML portfolio serving at http://localhost:${PORT}`);
});

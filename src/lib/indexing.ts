import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextRequest } from "next/server";
import { MEDIA_MANIFEST } from "@/data/mediaManifest";
import { PAGES_REGISTRY } from "@/content/pages-registry";
import { SITE_URL } from "@/content/site-config";
import { buildCanonicalUrl } from "@/lib/seo";

export function isIndexingAuthorized(req: NextRequest): boolean {
  const secret = process.env.INDEX_REVALIDATE_SECRET || process.env.REVALIDATE_SECRET;
  if (!secret) return false;
  const authHeader = req.headers.get("authorization");
  const headerSecret = req.headers.get("x-revalidate-secret");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7).trim() : headerSecret;
  return Boolean(token && token === secret);
}

function base64Url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getGoogleIndexingAccessToken(): Promise<string | null> {
  if (process.env.GOOGLE_INDEXING_ACCESS_TOKEN) {
    return process.env.GOOGLE_INDEXING_ACCESS_TOKEN;
  }
  const clientEmail = process.env.GOOGLE_INDEXING_CLIENT_EMAIL;
  const privateKeyRaw = process.env.GOOGLE_INDEXING_PRIVATE_KEY;
  if (!clientEmail || !privateKeyRaw) return null;

  const privateKey = privateKeyRaw.replace(/\\n/g, "\n");
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claimSet = base64Url(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/indexing",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    })
  );

  const signatureInput = `${header}.${claimSet}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(signatureInput);
  const signature = base64Url(signer.sign(privateKey));
  const jwt = `${signatureInput}.${signature}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });

  if (!tokenRes.ok) return null;
  const data = (await tokenRes.json()) as { access_token?: string };
  return data.access_token ?? null;
}

export function getAllIndexableUrls(): { paths: string[]; urls: string[] } {
  const pagePaths = PAGES_REGISTRY.map((p) => p.slug);
  const galleryPaths = MEDIA_MANIFEST.map((m) => `/gallery/${m.slug}`);
  const paths = [...pagePaths, ...galleryPaths];
  const urls = paths.map((p) => (p.startsWith("/gallery/") ? `${SITE_URL}${p}` : buildCanonicalUrl(p)));
  return { paths, urls };
}

export async function runRevalidateAndIndexPing(customPaths?: string[]) {
  const defaults = getAllIndexableUrls();
  const targetPaths =
    Array.isArray(customPaths) && customPaths.length > 0 ? customPaths : defaults.paths;

  for (const p of targetPaths) {
    revalidatePath(p);
  }
  revalidatePath("/sitemap.xml");
  revalidatePath("/image-sitemap.xml");
  revalidatePath("/llms-images.txt");

  const urlList = targetPaths.map((p) =>
    p.startsWith("http") ? p : p.startsWith("/gallery/") ? `${SITE_URL}${p}` : buildCanonicalUrl(p)
  );
  const host = new URL(SITE_URL).host;

  // 1. Ping IndexNow
  const indexNowKey = process.env.INDEXNOW_KEY;
  let indexNowResult: { status: string; code?: number } = {
    status: "skipped (INDEXNOW_KEY not configured)",
  };
  if (indexNowKey) {
    try {
      const res = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          host,
          key: indexNowKey,
          keyLocation: `${SITE_URL}/${indexNowKey}.txt`,
          urlList,
        }),
      });
      indexNowResult = { status: res.ok ? "submitted" : "error", code: res.status };
    } catch {
      indexNowResult = { status: "network_error" };
    }
  }

  // 2. Ping Google Indexing API in concurrent batches of 10
  let googleIndexingResult: { status: string; submittedCount?: number; failedCount?: number } = {
    status: "skipped (GOOGLE_INDEXING_CLIENT_EMAIL / GOOGLE_INDEXING_PRIVATE_KEY not configured)",
  };
  const googleToken = await getGoogleIndexingAccessToken();
  if (googleToken) {
    let submittedCount = 0;
    let failedCount = 0;
    const batchSize = 10;
    for (let i = 0; i < urlList.length; i += batchSize) {
      const batch = urlList.slice(i, i + batchSize);
      const results = await Promise.allSettled(
        batch.map((url) =>
          fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${googleToken}`,
            },
            body: JSON.stringify({ url, type: "URL_UPDATED" }),
            signal: AbortSignal.timeout(5000),
          })
        )
      );
      for (const r of results) {
        if (r.status === "fulfilled" && r.value.ok) {
          submittedCount += 1;
        } else {
          failedCount += 1;
        }
      }
    }
    googleIndexingResult = { status: "submitted", submittedCount, failedCount };
  }

  return {
    revalidatedPathsCount: targetPaths.length,
    urlsSubmitted: urlList.length,
    indexNow: indexNowResult,
    googleIndexing: googleIndexingResult,
    timestamp: new Date().toISOString(),
  };
}

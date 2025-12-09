import { NextResponse } from "next/server";
import { getCache, setCache } from "@/lib/cache";

const EXTERNAL_BASE = "https://work-test-web-2024-eze6j4scpq-lz.a.run.app/api";
const DEFAULT_TTL_MS = 1000 * 60 * 5; // 5 minutes

export async function GET(
  req: Request,
  ctx: { params: Promise<{ path: string[] }> }
) {
  const { path } = await ctx.params;

  try {
    const rawPath = path?.join("/") ?? "";

    const url = new URL(req.url);
    const qs = url.search;

    const cacheKey = `${rawPath}${qs}`;
    const cached = getCache(cacheKey);
    if (cached) {
      return NextResponse.json(cached);
    }

    // Build external request URL
    const externalUrl = `${EXTERNAL_BASE}/${rawPath}${qs}`.replace(
      /([^:]\/)\/+/g,
      "$1"
    );

    const externalRes = await fetch(externalUrl, {
      method: "GET",
      headers: { Accept: "application/json" },
    });

    if (!externalRes.ok) {
      return NextResponse.json(
        { error: `External API returned ${externalRes.status}` },
        { status: 502 }
      );
    }

    const data = await externalRes.json();
    setCache(cacheKey, data, DEFAULT_TTL_MS);

    return NextResponse.json(data);
  } catch (err) {
    const errorMessage =
      err instanceof Error ? err.message : "Proxy server error";
    console.error("Proxy Error:", err);
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

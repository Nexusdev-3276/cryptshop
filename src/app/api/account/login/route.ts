import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { kvGet } from "@/lib/store";
import { createAccountSession, SESSION_COOKIE, SESSION_TTL, hashToken } from "@/lib/auth";

const hits = new Map<string, number[]>();

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 15 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 10;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return NextResponse.json({ error: "Trop de tentatives. Réessayez plus tard." }, { status: 429 });
  }

  let body: { token?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corps invalide." }, { status: 400 });
  }
  const token = (body.token || "").trim();
  if (!token) return NextResponse.json({ error: "Code requis." }, { status: 400 });

  const accountHash = hashToken(token);
  const account = await kvGet<{ createdAt: string }>(`account:${accountHash}`);
  if (!account) return NextResponse.json({ error: "Code invalide." }, { status: 401 });

  const sessionId = await createAccountSession(accountHash);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, sessionId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_TTL,
    path: "/",
  });
  return NextResponse.json({ ok: true });
}

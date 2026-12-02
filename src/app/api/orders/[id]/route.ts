import { NextResponse } from "next/server";
import { getSessionAccountHash, isAdminSession } from "@/lib/auth";
import { kvGet } from "@/lib/store";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const admin = await isAdminSession();
  const accountHash = await getSessionAccountHash();

  if (!admin && !accountHash) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  if (!admin) {
    const ownerHash = await kvGet<string>(`orderAccount:${id}`);
    if (!ownerHash || ownerHash !== accountHash) {
      return NextResponse.json({ error: "Accès refusé." }, { status: 403 });
    }
  }

  const order = await kvGet(`order:${id}`);
  if (!order) {
    return NextResponse.json({ error: "Commande introuvable" }, { status: 404 });
  }
  return NextResponse.json({ order });
}

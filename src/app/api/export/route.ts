import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const trades = Array.isArray(body?.trades) ? body.trades : [];

    const headers = ["time","side","price","riskPct","result","pnl"];
    const escape = (v: any) => {
      const s = String(v ?? "");
      if (s.includes(",") || s.includes('"') || s.includes("\n")) {
        return `"\${s.replaceAll('"','""')}"`;
      }
      return s;
    };
    const csv = [headers.join(",")]
      .concat(trades.map((t:any) => headers.map(h => escape(t[h])).join(",")))
      .join("\n");

    return new Response(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": "attachment; filename=trades.csv",
        "Cache-Control": "no-store"
      }
    });
  } catch (e) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}

export async function GET() {
  return NextResponse.json({ ok: true, usage: "POST JSON with { trades: [...] } to receive CSV." });
}

import { NextResponse } from "next/server";

/**
 * Address-level value estimate from the RentCast automated valuation model.
 * Active only when RENTCAST_API_KEY is set; the estimator falls back to its
 * town-level range otherwise.
 */
export async function GET(request: Request) {
  const key = process.env.RENTCAST_API_KEY;
  if (!key) return NextResponse.json({ error: "not_configured" }, { status: 501 });

  const address = new URL(request.url).searchParams.get("address")?.trim().slice(0, 200) ?? "";
  if (address.length < 8) return NextResponse.json({ error: "invalid_address" }, { status: 422 });

  const res = await fetch(`https://api.rentcast.io/v1/avm/value?address=${encodeURIComponent(address)}`, {
    headers: { "X-Api-Key": key, Accept: "application/json" },
    next: { revalidate: 86400 },
  });
  if (!res.ok) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const data = (await res.json()) as { price?: number; priceRangeLow?: number; priceRangeHigh?: number };
  if (!data.price) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({ price: data.price, low: data.priceRangeLow ?? null, high: data.priceRangeHigh ?? null });
}

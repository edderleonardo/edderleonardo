// GET /api/fix: latest Banxico FIX (USD/MXN) for the DolarBar landing.
// The token stays on the server, in the BANXICO_TOKEN environment variable.
// Any failure answers 503 and the page keeps the rate it was built with.
const SERIES = "SF43718";
const BASE = "https://www.banxico.org.mx/SieAPIRest/service/v1";
const FRESH_MS = 15 * 60 * 1000;

const day = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Mexico_City" });
const daysAgo = (n) => day.format(new Date(Date.now() - n * 86_400_000));

let last = null;

async function load(token) {
  // 14 days cover long weekends, so there are always two published values
  const res = await fetch(`${BASE}/series/${SERIES}/datos/${daysAgo(14)}/${daysAgo(0)}`, {
    headers: { "Bmx-Token": token, Accept: "application/json" },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Banxico answered ${res.status}`);
  const body = await res.json();
  const rows = (body?.bmx?.series?.[0]?.datos ?? [])
    .map(({ fecha, dato }) => ({ date: fecha.split("/").reverse().join("-"), value: Number(dato) }))
    .filter(({ value }) => value > 0) // drops "N/E" rows
    .sort((a, b) => a.date.localeCompare(b.date));
  if (rows.length < 2) throw new Error("Banxico returned no data");
  const [previous, current] = rows.slice(-2);
  return { value: current.value, previous: previous.value, date: current.date, checkedAt: new Date().toISOString() };
}

export default async () => {
  const token = process.env.BANXICO_TOKEN;
  try {
    if (!token) throw new Error("BANXICO_TOKEN is not set");
    if (!last || Date.now() - Date.parse(last.checkedAt) > FRESH_MS) last = await load(token);
    return Response.json(last, {
      headers: {
        "Cache-Control": "public, max-age=300",
        "Netlify-CDN-Cache-Control": "public, durable, max-age=900, stale-while-revalidate=3600",
      },
    });
  } catch (error) {
    console.error(error.message);
    return Response.json({ error: "unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
};

export const config = { path: "/api/fix" };

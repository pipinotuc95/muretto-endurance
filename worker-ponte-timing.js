// Ponte per il live timing PGK: legge stato.json dal sito del kartodromo
// e lo rende leggibile dal sito Muretto (il sito PGK non lo permette direttamente).
// Da incollare in un Cloudflare Worker.
const FONTE = "https://pgkcamerano.it/wp-content/uploads/pgk-live/stato.json";
const SITO = "https://pipinotuc95.github.io";

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: { "Access-Control-Allow-Origin": SITO, "Access-Control-Allow-Methods": "GET" } });
    }
    const r = await fetch(FONTE, { cf: { cacheTtl: 1, cacheEverything: true } });
    return new Response(r.body, {
      status: r.status,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": SITO,
        "Cache-Control": "no-store",
      },
    });
  },
};

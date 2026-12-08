const WHATSAPP_NUMBER = "212661966072";

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });
}

function sanitizeText(value, maxLength = 300) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function buildReferenceId() {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AKS-${y}${m}${d}-${rand}`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health" && request.method === "GET") {
      console.log(
        JSON.stringify({
          level: "info",
          event: "health_check",
          path: url.pathname,
          timestamp: new Date().toISOString(),
        })
      );
      return jsonResponse({
        ok: true,
        service: "aksam-website",
        plant: "Bir Jdid, Morocco",
        timestamp: new Date().toISOString(),
      });
    }

    if (url.pathname === "/api/inquiry" && request.method === "POST") {
      try {
        const contentType = request.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) {
          return jsonResponse({ ok: false, error: "Expected JSON payload." }, 400);
        }

        const body = await request.json();
        const name = sanitizeText(body.name, 120);
        const company = sanitizeText(body.company, 140);
        const phone = sanitizeText(body.phone, 40);
        const email = sanitizeText(body.email, 140);
        const role = sanitizeText(body.role, 60);
        const region = sanitizeText(body.region, 100);
        const product = sanitizeText(body.product, 120);
        const tonnage = sanitizeText(String(body.tonnage ?? ""), 40);
        const lang = sanitizeText(body.lang || "fr", 8);
        const message = sanitizeText(body.message, 800);

        if (!name || !phone) {
          return jsonResponse(
            { ok: false, error: "Name and phone number are required." },
            422
          );
        }

        const referenceId = buildReferenceId();

        console.log(
          JSON.stringify({
            level: "info",
            event: "b2b_inquiry_received",
            referenceId,
            role,
            region,
            product,
            tonnage,
            lang,
            hasEmail: Boolean(email),
            hasCompany: Boolean(company),
            cfCountry: request.cf?.country || "unknown",
            timestamp: new Date().toISOString(),
          })
        );

        const waLines = [
          `Bonjour AKSAM (${referenceId})`,
          `Nom / Société : ${name}${company ? " — " + company : ""}`,
          `Profil : ${role || "Professionnel"}`,
          `Téléphone : ${phone}`,
          region ? `Région / Pays : ${region}` : null,
          product ? `Gamme souhaitée : ${product}` : null,
          tonnage ? `Tonnage estimé : ${tonnage}` : null,
          message ? `Détails : ${message}` : null,
        ].filter(Boolean);

        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          waLines.join("\n")
        )}`;

        return jsonResponse({
          ok: true,
          referenceId,
          whatsappUrl,
        });
      } catch (err) {
        console.error(
          JSON.stringify({
            level: "error",
            event: "b2b_inquiry_error",
            message: err instanceof Error ? err.message : "Unknown error",
            timestamp: new Date().toISOString(),
          })
        );
        return jsonResponse({ ok: false, error: "Invalid request payload." }, 400);
      }
    }

    if (url.pathname.startsWith("/api/")) {
      return jsonResponse({ ok: false, error: "Not found" }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};

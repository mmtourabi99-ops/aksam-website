const WHATSAPP_NUMBER = "212661966072";
const SESSION_COOKIE = "aksam_admin_session";
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;
const ALLOWED_STATUSES = new Set(["new", "contacted", "quoted", "won", "archived"]);

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      ...extraHeaders,
    },
  });
}

function sanitizeText(value, maxLength = 300) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

// Spam and brute-force controls ------------------------------------------------
// Minimum time (ms) a real visitor needs to fill the form. Bots that submit
// faster than this get a silent fake success so they learn nothing.
const MIN_FILL_MS = 1500;

function clientKey(request) {
  return request.headers.get("cf-connecting-ip") || "unknown";
}

// Uses a Workers Rate Limiting binding when configured (see wrangler.jsonc).
// Fails open if the binding is absent (local dev) or errors, so leads are never
// lost because of a limiter outage.
async function isRateLimited(limiter, request) {
  if (!limiter || typeof limiter.limit !== "function") return false;
  try {
    const { success } = await limiter.limit({ key: clientKey(request) });
    return !success;
  } catch {
    return false;
  }
}

function rateLimitedResponse(message) {
  return jsonResponse({ ok: false, error: message }, 429, { "retry-after": "60" });
}

// Cloudflare Turnstile is opt-in: enforced only when TURNSTILE_SECRET_KEY is set.
async function verifyTurnstile(env, token, request) {
  if (!env.TURNSTILE_SECRET_KEY) return { enforced: false, ok: true };
  if (typeof token !== "string" || !token || token.length > 2048) {
    return { enforced: true, ok: false };
  }
  try {
    const form = new FormData();
    form.append("secret", env.TURNSTILE_SECRET_KEY);
    form.append("response", token);
    const ip = request.headers.get("cf-connecting-ip");
    if (ip) form.append("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
    });
    const outcome = await res.json();
    return { enforced: true, ok: outcome.success === true };
  } catch (err) {
    console.error(
      JSON.stringify({
        level: "error",
        event: "turnstile_verify_unavailable",
        message: err instanceof Error ? err.message : "Unknown error",
      })
    );
    return { enforced: true, ok: true, unavailable: true };
  }
}

function buildReferenceId() {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const bytes = new Uint8Array(2);
  crypto.getRandomValues(bytes);
  const num = ((bytes[0] << 8) | bytes[1]) % 9000 + 1000;
  return `AKS-${y}${m}${d}-${num}`;
}

async function timingSafeStringEqual(provided, expected) {
  const encoder = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(String(provided || ""))),
    crypto.subtle.digest("SHA-256", encoder.encode(String(expected || ""))),
  ]);
  return crypto.subtle.timingSafeEqual(a, b);
}

async function signPayload(payload, secret) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sigBuf = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return Array.from(new Uint8Array(sigBuf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function parseCookies(cookieHeader) {
  const map = {};
  if (!cookieHeader) return map;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    map[k] = decodeURIComponent(v);
  }
  return map;
}

async function createSessionToken(secret) {
  const exp = Date.now() + SESSION_TTL_MS;
  const nonce = crypto.randomUUID();
  const payload = `${exp}.${nonce}`;
  const sig = await signPayload(payload, secret);
  return `${payload}.${sig}`;
}

async function isAuthenticated(request, env) {
  const sessionSecret = env.ADMIN_SESSION_SECRET || env.ADMIN_PASSWORD;
  if (!sessionSecret) return false;
  const cookies = parseCookies(request.headers.get("cookie") || "");
  const token = cookies[SESSION_COOKIE];
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [expStr, nonce, providedSig] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || Date.now() > exp || !nonce || !providedSig) {
    return false;
  }
  const expectedSig = await signPayload(`${expStr}.${nonce}`, sessionSecret);
  return timingSafeStringEqual(providedSig, expectedSig);
}

function buildCookieHeader(value, request, maxAgeSec) {
  const isHttps = new URL(request.url).protocol === "https:";
  const attrs = [
    `${SESSION_COOKIE}=${encodeURIComponent(value)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Strict",
    `Max-Age=${maxAgeSec}`,
  ];
  if (isHttps) attrs.push("Secure");
  return attrs.join("; ");
}

function csvCell(value) {
  let str = String(value ?? "");
  // Prevent Excel CSV formula injection
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

function sheetText(value) {
  const str = String(value ?? "");
  return /^[=+\-@]/.test(str) ? `'${str}` : str;
}

async function pushRowsToGoogleSheets(env, rows) {
  const webhookUrl = env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl || !rows.length) {
    return { configured: Boolean(webhookUrl), synced: 0, failed: 0 };
  }

  let synced = 0;
  let failed = 0;
  const nowIso = new Date().toISOString();

  const safeRows = rows.map((r) => ({
    ...r,
    name: sheetText(r.name),
    company: sheetText(r.company),
    phone: sheetText(r.phone),
    role: sheetText(r.role),
    region: sheetText(r.region),
    product: sheetText(r.product),
    tonnage: sheetText(r.tonnage),
    message: sheetText(r.message),
    notes: sheetText(r.notes),
  }));

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      redirect: "follow",
      body: JSON.stringify({
        secret: env.GOOGLE_SHEETS_WEBHOOK_SECRET || "",
        rows: safeRows,
      }),
    });

    const text = await res.text();
    let parsed = null;
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = null;
    }

    if (!res.ok || (parsed && parsed.ok === false)) {
      throw new Error(
        `Sheets webhook failed: HTTP ${res.status} ${parsed?.error || text.slice(0, 140)}`
      );
    }

    for (const row of rows) {
      await env.DB.prepare(
        "UPDATE inquiries SET sheets_status = 'synced', sheets_synced_at = ? WHERE reference_id = ?"
      )
        .bind(nowIso, row.reference_id)
        .run();
      synced++;
    }

    console.log(
      JSON.stringify({
        level: "info",
        event: "google_sheets_sync_ok",
        count: synced,
        timestamp: nowIso,
      })
    );
  } catch (err) {
    failed = rows.length;
    for (const row of rows) {
      await env.DB.prepare(
        "UPDATE inquiries SET sheets_status = 'error' WHERE reference_id = ?"
      )
        .bind(row.reference_id)
        .run();
    }
    console.error(
      JSON.stringify({
        level: "error",
        event: "google_sheets_sync_failed",
        count: failed,
        message: err instanceof Error ? err.message : "Unknown error",
        timestamp: nowIso,
      })
    );
  }

  return { configured: true, synced, failed };
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // -----------------------------------------------------------------------
    // 1. Health check (verifies D1 + Sheets webhook config)
    // -----------------------------------------------------------------------
    if (url.pathname === "/api/health" && request.method === "GET") {
      let d1Ok = false;
      let totalInquiries = 0;
      try {
        if (env.DB) {
          const row = await env.DB.prepare("SELECT COUNT(*) AS cnt FROM inquiries").first();
          d1Ok = true;
          totalInquiries = Number(row?.cnt || 0);
        }
      } catch (err) {
        console.error(
          JSON.stringify({
            level: "error",
            event: "health_d1_error",
            message: err instanceof Error ? err.message : "Unknown error",
          })
        );
      }

      console.log(
        JSON.stringify({
          level: "info",
          event: "health_check",
          d1Ok,
          totalInquiries,
          sheetsConfigured: Boolean(env.GOOGLE_SHEETS_WEBHOOK_URL),
          timestamp: new Date().toISOString(),
        })
      );

      return jsonResponse({
        ok: true,
        service: "aksam-website",
        plant: "Bir Jdid, Morocco",
        d1Connected: d1Ok,
        totalInquiries,
        sheetsWebhookConfigured: Boolean(env.GOOGLE_SHEETS_WEBHOOK_URL),
        timestamp: new Date().toISOString(),
      });
    }

    // -----------------------------------------------------------------------
    // 1b. Public front-end config (Turnstile site keys are public by design)
    // -----------------------------------------------------------------------
    if (url.pathname === "/api/config" && request.method === "GET") {
      return jsonResponse(
        { turnstileSiteKey: env.TURNSTILE_SITE_KEY || "" },
        200,
        { "cache-control": "public, max-age=300" }
      );
    }

    // -----------------------------------------------------------------------
    // 2. Public B2B Inquiry Submission -> D1 + Async Google Sheets + WhatsApp
    // -----------------------------------------------------------------------
    if (url.pathname === "/api/inquiry" && request.method === "POST") {
      try {
        const contentType = request.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) {
          return jsonResponse({ ok: false, error: "Expected JSON payload." }, 400);
        }

        if (await isRateLimited(env.INQUIRY_LIMITER, request)) {
          console.warn(
            JSON.stringify({
              level: "warn",
              event: "b2b_inquiry_rate_limited",
              country: request.cf?.country || "",
              timestamp: new Date().toISOString(),
            })
          );
          return rateLimitedResponse("Too many requests. Please wait a minute.");
        }

        const body = await request.json();

        // Honeypot field or impossibly fast submission: pretend success, store nothing.
        const honeypotFilled = typeof body.hp_site === "string" && body.hp_site.trim() !== "";
        const tooFast = typeof body.elapsed === "number" && body.elapsed < MIN_FILL_MS;
        if (honeypotFilled || tooFast) {
          console.warn(
            JSON.stringify({
              level: "warn",
              event: "b2b_inquiry_spam_blocked",
              reason: honeypotFilled ? "honeypot" : "too_fast",
              country: request.cf?.country || "",
              timestamp: new Date().toISOString(),
            })
          );
          return jsonResponse({ ok: true, referenceId: buildReferenceId() });
        }

        const turnstile = await verifyTurnstile(env, body.turnstileToken, request);
        if (!turnstile.ok) {
          return jsonResponse(
            { ok: false, code: "captcha", error: "Anti-spam verification failed." },
            403
          );
        }

        const name = sanitizeText(body.name, 120);
        const company = sanitizeText(body.company, 140);
        const phone = sanitizeText(body.phone, 40);
        const email = sanitizeText(body.email, 140);
        const role = sanitizeText(body.role, 60);
        const region = sanitizeText(body.region, 100);
        const product = sanitizeText(body.product, 120);
        const tonnage = sanitizeText(String(body.tonnage ?? ""), 60);
        const lang = sanitizeText(body.lang || "fr", 8);
        const message = sanitizeText(body.message, 800);

        if (!name || !phone) {
          return jsonResponse(
            { ok: false, error: "Name and phone number are required." },
            422
          );
        }

        const referenceId = buildReferenceId();
        const createdAt = new Date().toISOString();
        const country = request.cf?.country || "";
        const initialSheetsStatus = env.GOOGLE_SHEETS_WEBHOOK_URL
          ? "pending"
          : "pending_setup";

        const record = {
          reference_id: referenceId,
          created_at: createdAt,
          name,
          company,
          phone,
          email,
          role,
          region,
          product,
          tonnage,
          message,
          lang,
          country,
          status: "new",
          notes: "",
          sheets_status: initialSheetsStatus,
        };

        if (env.DB) {
          await env.DB.prepare(
            `INSERT INTO inquiries (
              reference_id, created_at, name, company, phone, email,
              role, region, product, tonnage, message, lang, country,
              status, notes, sheets_status
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
            .bind(
              record.reference_id,
              record.created_at,
              record.name,
              record.company,
              record.phone,
              record.email,
              record.role,
              record.region,
              record.product,
              record.tonnage,
              record.message,
              record.lang,
              record.country,
              record.status,
              record.notes,
              record.sheets_status
            )
            .run();
        }

        if (env.GOOGLE_SHEETS_WEBHOOK_URL) {
          ctx.waitUntil(pushRowsToGoogleSheets(env, [record]));
        }

        console.log(
          JSON.stringify({
            level: "info",
            event: "b2b_inquiry_saved",
            referenceId,
            role,
            region,
            product,
            tonnage,
            lang,
            country,
            savedToD1: Boolean(env.DB),
            sheetsQueued: Boolean(env.GOOGLE_SHEETS_WEBHOOK_URL),
            timestamp: createdAt,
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
          savedToDb: Boolean(env.DB),
          sheetsQueued: Boolean(env.GOOGLE_SHEETS_WEBHOOK_URL),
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
        return jsonResponse({ ok: false, error: "Could not save inquiry." }, 500);
      }
    }

    // -----------------------------------------------------------------------
    // 3. Admin Page (/admin) & Corporate Plaquette (/plaquette)
    // -----------------------------------------------------------------------
    if (url.pathname === "/plaquette" || url.pathname === "/plaquette/") {
      const assetReq = new Request(new URL("/plaquette.html", request.url), {
        method: "GET",
        headers: request.headers,
      });
      return env.ASSETS.fetch(assetReq);
    }

    if (url.pathname === "/admin" || url.pathname === "/admin/") {
      const assetReq = new Request(new URL("/admin.html", request.url), {
        method: "GET",
        headers: request.headers,
      });
      const res = await env.ASSETS.fetch(assetReq);
      const headers = new Headers(res.headers);
      headers.set("x-robots-tag", "noindex, nofollow");
      headers.set("cache-control", "no-store");
      return new Response(res.body, { status: res.status, headers });
    }

    // -----------------------------------------------------------------------
    // 4. Admin Auth Routes
    // -----------------------------------------------------------------------
    if (url.pathname === "/api/admin/login" && request.method === "POST") {
      try {
        if (await isRateLimited(env.ADMIN_LIMITER, request)) {
          console.warn(
            JSON.stringify({
              level: "warn",
              event: "admin_login_rate_limited",
              country: request.cf?.country || "",
              timestamp: new Date().toISOString(),
            })
          );
          return rateLimitedResponse("Trop de tentatives. Réessayez dans une minute.");
        }
        if (!env.ADMIN_PASSWORD) {
          return jsonResponse(
            { ok: false, error: "ADMIN_PASSWORD secret is not configured." },
            503
          );
        }
        const body = await request.json();
        const password = typeof body.password === "string" ? body.password : "";
        const valid = await timingSafeStringEqual(password, env.ADMIN_PASSWORD);

        if (!valid) {
          console.warn(
            JSON.stringify({
              level: "warn",
              event: "admin_login_failed",
              country: request.cf?.country || "",
              timestamp: new Date().toISOString(),
            })
          );
          return jsonResponse({ ok: false, error: "Mot de passe invalide." }, 401);
        }

        const sessionSecret = env.ADMIN_SESSION_SECRET || env.ADMIN_PASSWORD;
        const token = await createSessionToken(sessionSecret);
        console.log(
          JSON.stringify({
            level: "info",
            event: "admin_login_ok",
            timestamp: new Date().toISOString(),
          })
        );
        return jsonResponse(
          { ok: true },
          200,
          { "set-cookie": buildCookieHeader(token, request, SESSION_TTL_MS / 1000) }
        );
      } catch {
        return jsonResponse({ ok: false, error: "Invalid request." }, 400);
      }
    }

    if (url.pathname === "/api/admin/logout" && request.method === "POST") {
      return jsonResponse(
        { ok: true },
        200,
        { "set-cookie": buildCookieHeader("", request, 0) }
      );
    }

    if (url.pathname === "/api/admin/me" && request.method === "GET") {
      const authed = await isAuthenticated(request, env);
      return jsonResponse({
        authenticated: authed,
        sheetsConfigured: Boolean(env.GOOGLE_SHEETS_WEBHOOK_URL),
        googleSheetUrl: env.GOOGLE_SHEET_URL || "",
      });
    }

    // -----------------------------------------------------------------------
    // 5. Protected Admin Data Endpoints
    // -----------------------------------------------------------------------
    if (url.pathname.startsWith("/api/admin/")) {
      const authed = await isAuthenticated(request, env);
      if (!authed) {
        return jsonResponse({ ok: false, error: "Unauthorized" }, 401);
      }

      if (!env.DB) {
        return jsonResponse({ ok: false, error: "D1 database binding missing" }, 500);
      }

      // List inquiries + summary counts
      if (url.pathname === "/api/admin/inquiries" && request.method === "GET") {
        const statusFilter = url.searchParams.get("status") || "all";
        const q = sanitizeText(url.searchParams.get("q") || "", 100).toLowerCase();

        const conditions = [];
        const params = [];

        if (statusFilter !== "all" && ALLOWED_STATUSES.has(statusFilter)) {
          conditions.push("status = ?");
          params.push(statusFilter);
        }

        if (q) {
          const like = `%${q}%`;
          conditions.push(
            "(LOWER(reference_id) LIKE ? OR LOWER(name) LIKE ? OR LOWER(company) LIKE ? OR LOWER(phone) LIKE ? OR LOWER(product) LIKE ? OR LOWER(region) LIKE ?)"
          );
          params.push(like, like, like, like, like, like);
        }

        const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
        const listQuery = `SELECT * FROM inquiries ${whereClause} ORDER BY created_at DESC LIMIT 250`;

        const [listRes, statsRow] = await Promise.all([
          env.DB.prepare(listQuery).bind(...params).all(),
          env.DB.prepare(
            `SELECT
              COUNT(*) AS total,
              SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END) AS new_count,
              SUM(CASE WHEN status IN ('contacted', 'quoted') THEN 1 ELSE 0 END) AS active_count,
              SUM(CASE WHEN status = 'won' THEN 1 ELSE 0 END) AS won_count,
              SUM(CASE WHEN sheets_status = 'synced' THEN 1 ELSE 0 END) AS synced_count,
              SUM(CASE WHEN sheets_status != 'synced' THEN 1 ELSE 0 END) AS unsynced_count
            FROM inquiries`
          ).first(),
        ]);

        return jsonResponse({
          ok: true,
          inquiries: listRes.results || [],
          stats: {
            total: Number(statsRow?.total || 0),
            newCount: Number(statsRow?.new_count || 0),
            activeCount: Number(statsRow?.active_count || 0),
            wonCount: Number(statsRow?.won_count || 0),
            syncedCount: Number(statsRow?.synced_count || 0),
            unsyncedCount: Number(statsRow?.unsynced_count || 0),
          },
          sheetsConfigured: Boolean(env.GOOGLE_SHEETS_WEBHOOK_URL),
          googleSheetUrl: env.GOOGLE_SHEET_URL || "",
        });
      }

      // Update status & notes of one inquiry
      const patchMatch = url.pathname.match(/^\/api\/admin\/inquiries\/(\d+)$/);
      if (patchMatch && request.method === "PATCH") {
        const id = Number(patchMatch[1]);
        const body = await request.json();
        const status = sanitizeText(body.status || "", 30);
        const notes = sanitizeText(body.notes ?? "", 1000);

        if (!ALLOWED_STATUSES.has(status)) {
          return jsonResponse({ ok: false, error: "Statut invalide." }, 400);
        }

        await env.DB.prepare("UPDATE inquiries SET status = ?, notes = ? WHERE id = ?")
          .bind(status, notes, id)
          .run();

        console.log(
          JSON.stringify({
            level: "info",
            event: "admin_inquiry_updated",
            id,
            status,
            timestamp: new Date().toISOString(),
          })
        );

        return jsonResponse({ ok: true, id, status, notes });
      }

      // Export UTF-8 BOM CSV for Excel
      if (url.pathname === "/api/admin/export.csv" && request.method === "GET") {
        const res = await env.DB.prepare(
          "SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 2000"
        ).all();
        const rows = res.results || [];
        const headers = [
          "Référence",
          "Date (UTC)",
          "Nom Complet",
          "Société / Ferme",
          "Téléphone / WhatsApp",
          "Profil",
          "Région / Pays",
          "Gamme Souhaitée",
          "Volume Estimé",
          "Message",
          "Langue",
          "Statut",
          "Notes Internes",
          "Sync Google Sheets",
        ];

        const lines = [headers.map(csvCell).join(",")];
        for (const r of rows) {
          lines.push(
            [
              r.reference_id,
              r.created_at,
              r.name,
              r.company,
              r.phone,
              r.role,
              r.region,
              r.product,
              r.tonnage,
              r.message,
              r.lang,
              r.status,
              r.notes,
              r.sheets_status,
            ]
              .map(csvCell)
              .join(",")
          );
        }

        const today = new Date().toISOString().slice(0, 10);
        return new Response("\uFEFF" + lines.join("\r\n"), {
          status: 200,
          headers: {
            "content-type": "text/csv; charset=utf-8",
            "content-disposition": `attachment; filename="aksam-leads-${today}.csv"`,
            "cache-control": "no-store",
            "x-content-type-options": "nosniff",
          },
        });
      }

      // Sync all unsynced D1 rows to Google Sheets webhook
      if (url.pathname === "/api/admin/sync-sheets" && request.method === "POST") {
        if (!env.GOOGLE_SHEETS_WEBHOOK_URL) {
          return jsonResponse(
            {
              ok: false,
              configured: false,
              error:
                "GOOGLE_SHEETS_WEBHOOK_URL n'est pas encore configuré sur Cloudflare Workers.",
            },
            400
          );
        }

        const pendingRes = await env.DB.prepare(
          "SELECT * FROM inquiries WHERE sheets_status != 'synced' ORDER BY created_at ASC LIMIT 200"
        ).all();
        const pendingRows = pendingRes.results || [];
        if (!pendingRows.length) {
          return jsonResponse({ ok: true, configured: true, synced: 0, failed: 0 });
        }

        const result = await pushRowsToGoogleSheets(env, pendingRows);
        return jsonResponse({ ok: result.failed === 0, ...result });
      }
    }

    if (url.pathname.startsWith("/api/")) {
      return jsonResponse({ ok: false, error: "Not found" }, 404);
    }

    // -----------------------------------------------------------------------
    // 6. Language-aware <head> for shared / crawled links (/?lang=ar, /?lang=en)
    //    The page body is still translated client-side; this makes the title,
    //    description, Open Graph and canonical correct before any JS runs.
    // -----------------------------------------------------------------------
    const requestedLang = url.searchParams.get("lang");
    if (
      url.pathname === "/" &&
      (request.method === "GET" || request.method === "HEAD") &&
      (requestedLang === "ar" || requestedLang === "en")
    ) {
      try {
        const [pageRes, metaRes] = await Promise.all([
          env.ASSETS.fetch(request),
          env.ASSETS.fetch(new Request(new URL("/head-meta.json", url))),
        ]);
        const meta = metaRes.ok ? (await metaRes.json())[requestedLang] : null;
        const contentType = pageRes.headers.get("content-type") || "";
        if (meta && pageRes.ok && contentType.includes("text/html")) {
          const selfUrl = `${url.origin}/?lang=${requestedLang}`;
          const setContent = (value) => ({
            element(el) {
              el.setAttribute("content", value);
            },
          });
          return new HTMLRewriter()
            .on("html", {
              element(el) {
                el.setAttribute("lang", meta.lang);
                el.setAttribute("dir", meta.dir);
              },
            })
            .on("title", {
              element(el) {
                el.setInnerContent(meta.title);
              },
            })
            .on('meta[name="description"]', setContent(meta.description))
            .on('meta[property="og:title"]', setContent(meta.ogTitle))
            .on('meta[property="og:description"]', setContent(meta.ogDescription))
            .on('meta[property="og:locale"]', setContent(meta.locale))
            .on('meta[property="og:url"]', setContent(selfUrl))
            .on('meta[name="twitter:title"]', setContent(meta.ogTitle))
            .on('meta[name="twitter:description"]', setContent(meta.ogDescription))
            .on('link[rel="canonical"]', {
              element(el) {
                el.setAttribute("href", selfUrl);
              },
            })
            .transform(pageRes);
        }
        return pageRes;
      } catch (err) {
        console.error(
          JSON.stringify({
            level: "error",
            event: "lang_head_rewrite_failed",
            message: err instanceof Error ? err.message : "Unknown error",
          })
        );
      }
    }

    return env.ASSETS.fetch(request);
  },
};

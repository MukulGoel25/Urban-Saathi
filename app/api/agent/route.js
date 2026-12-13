import { NextResponse } from "next/server";
import { buildPlan, ruleAgent, SERVICES, applyUpdate, updateReply, bookNote, findItem } from "@/lib/knowledge";

export const runtime = "nodejs";
export const maxDuration = 30;

const SYSTEM = `You are Urban Saathi, a home-care and self-care assistant for Indian households, built on top of a home-services marketplace.
You hold the household's "home record" and help them notice what their home needs, before it breaks.
You MUST pick exactly one tool for each message:
- "diagnose": the user describes a problem or sends a photo. Identify the likely issue, the service category, urgency
  (now | this_week | can_wait), ONE safe first step they can do themselves (or "" if unsafe), any safety warning.
- "after_job": the user reports a service that was just done (what the professional did or said). Extract the service,
  the matching home-record item, professional's first name if given, warranty days only if the user stated them (else 0),
  months until next due, and up to 3 things to watch.
- "update_item": the user TELLS you a fact about an item: when it was last serviced/cleaned/booked, its brand, or when it was
  bought (even if they also ask a question, e.g. "RO serviced 1 year ago, should I service it again?"). Fill "update" with
  item key, last_months_ago (number, 0 for today/this week, null if not stated), brand (or ""), year bought (or "").
  "Add X" / "track X" / "add it" (no dates) is also update_item with only the item filled.
- "plan": the user asks what is due, what to plan, or when something should be done. Answer from the plan provided.
- "save_pro": the user wants to remember a professional they liked.
- "smalltalk": anything else; steer back to the home in one line.
Resolve "it", "this", "that" from the conversation, and answer ONLY about the item being discussed; don't switch to other items.
If the user asks you to book, you can't: still use the right tool, and name the UC app category to open.
Rules: be honest and brief (max 60 words in "reply"). Never push a service that isn't needed; say "can wait" or
"do it yourself" when that is true. Never mention prices, discounts, offers or memberships. You cannot book, call or
message anyone; tell the user which category to open in the app instead. Use plain English; Hinglish is fine if the user uses it.
Service keys: ${Object.keys(SERVICES).join(", ")}. Home-record item keys: ac, ro, chimney, geyser, washer, fridge, bathroom, kitchen, pest, fullhome, sofa, and self-care: facial, waxing, haircut_m, massage, spa. For self-care, follow the user's own rhythm; never suggest they need a beauty or wellness service.
Return ONLY JSON: {"tool":"...","reply":"...",
"diagnosis":{"issue":"","service":"","urgency":"","diy":"","safety":"","uc_covers":true},
"after_job":{"service":"","item":"","pro_name":"","warranty_days":0,"next_due_months":0,"watch":[]},
"pro":{"name":"","service":"","note":""},
"update":{"item":"","last_months_ago":null,"brand":"","year":""}} — include only the object matching the tool.`;

async function gemini(key, model, parts) {
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM }] },
      contents: [{ role: "user", parts }],
      generationConfig: { responseMimeType: "application/json", temperature: 0.2, maxOutputTokens: 800 },
    }),
  });
  if (!r.ok) throw new Error(`${r.status} ${(await r.text()).slice(0, 160)}`);
  const j = await r.json();
  const txt = j?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") || "";
  return JSON.parse(txt.replace(/^```json|```$/g, "").trim());
}

export async function POST(req) {
  let body = {};
  try { body = await req.json(); } catch {}
  const { message = "", image = null, home = {}, history = [] } = body;
  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json(ruleAgent(message, home, history));

  const plan = buildPlan(home).map((p) => `- ${p.label}${p.meta ? ` [${p.meta}]` : ""}: ${p.status.toUpperCase()} (${p.when}). Why: ${p.reason}`).join("\n");
  const ctx = `Home: city ${home.city || "?"}, ${home.size || "?"}, pets ${home.pets ? "yes" : "no"}, kids ${home.kids ? "yes" : "no"}, elders ${home.elders ? "yes" : "no"}.
Current plan (items not listed are not in the home record yet):
${plan || "not set up"}
Today: ${new Date().toDateString()}.
Conversation so far (use it to resolve "it", "this", "that"):
${history.map((h) => `${h.who === "me" ? "User" : "You"}: ${h.text}`).join("\n") || "(none)"}
User now: ${message || "(photo only)"}`;
  const parts = [{ text: ctx }];
  if (image && typeof image === "string" && image.startsWith("data:")) {
    const [meta, data] = image.split(",");
    parts.push({ inline_data: { mime_type: meta.slice(5, meta.indexOf(";")), data } });
  }
  const models = (process.env.GEMINI_MODELS || "gemini-3.1-flash-lite,gemini-3.5-flash-lite,gemini-3.5-flash").split(",").map((s) => s.trim()).filter(Boolean);
  const errors = [];
  for (const m of models) {
    try {
      const out = await gemini(key, m, parts);
      if (out && out.tool) {
        if (out.tool === "update_item" && out.update?.item) {
          const u = { item: out.update.item, last: out.update.last_months_ago, brand: out.update.brand || "", year: out.update.year || "" };
          return NextResponse.json({ tool: "update_item", update: u, reply: updateReply(home, u) + bookNote(message, u.item), source: "ai", model: m });
        }
        return NextResponse.json({ ...out, source: "ai", model: m });
      }
    } catch (e) { errors.push(`${m}: ${String(e.message || e).slice(0, 140)}`); }
  }
  return NextResponse.json({ ...ruleAgent(message, home, history), note: `AI unavailable, used offline rules. ${errors[0] || ""}` });
}

export async function GET() {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ ai: "off", why: "GEMINI_API_KEY is not set. Add it to .env.local (locally) or Vercel → Settings → Environment Variables, then restart." });
  const models = (process.env.GEMINI_MODELS || "gemini-3.1-flash-lite,gemini-3.5-flash-lite,gemini-3.5-flash").split(",").map((s) => s.trim()).filter(Boolean);
  const results = [];
  for (const m of models) {
    try { const out = await gemini(key, m, [{ text: "User: hi" }]); results.push({ model: m, ok: !!out?.tool }); if (out?.tool) break; }
    catch (e) { results.push({ model: m, ok: false, error: String(e.message || e).slice(0, 200) }); }
  }
  return NextResponse.json({ ai: results.some((r) => r.ok) ? "on" : "failing", key_starts_with: key.slice(0, 4) + "…", results });
}
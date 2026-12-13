"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { CITIES, SERVICES, ITEMS, LAST, BRANDS, APPLIANCES, YEARS, CARE_FREQ, CARE_LAST, buildPlan, applyUpdate } from "@/lib/knowledge";

const K = { home: "gs_home", pros: "gs_pros", jobs: "gs_jobs", log: "gs_log", chat: "gs_chat" };
const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const fmt = (ts) => new Date(ts).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
const blankHome = () => ({ city: "Delhi", size: "2 BHK", kids: false, elders: false, pets: false, cooking: "daily", acCount: 1,
  items: Object.fromEntries(ITEMS.map((i) => [i.key, { has: !!i.always, last: "", brand: "", year: "" }])) });

const ENTRIES = [
  { id: "banner", stage: "before", lands: "Plan & setup", grad: "#F59E0B,#F97316", icon: "🌤️", title: "Seasonal utility banner", where: "UC home screen", why: "Seasonal needs (AC before summer, geyser before winter) are the biggest planned trigger.", screen: "uc-home" },
  { id: "postjob", stage: "after", lands: "Save the job", grad: "#10B981,#059669", icon: "✅", title: "After a completed booking", where: "Booking completed screen", why: "The one moment UC knows exactly what was done. Capture it before it's forgotten.", screen: "uc-done" },
  { id: "search", stage: "during", lands: "Diagnose first", grad: "#3B82F6,#6366F1", icon: "🔍", title: "Search: “AC not cooling”", where: "UC search", why: "71% of AC bookings start from a breakdown. Help diagnose before selling.", screen: "uc-search" },
  { id: "beauty", stage: "after", lands: "Remember the visit", grad: "#EC4899,#DB2777", icon: "💆‍♀️", title: "“Your next facial” after a salon visit", where: "Salon / spa booking completed", why: "Spa (38%) and salon (24%) already return most. Keep their own rhythm and save the beautician they liked.", screen: "uc-done-care" },
  { id: "nav", stage: "before", lands: "Home plan", grad: "#6E42E5,#8B5CF6", icon: "🏠", title: "“Urban Saathi” tab in the bottom bar", where: "UC bottom navigation", why: "A permanent home for the record, not a one-off campaign.", screen: "uc-home" },
  { id: "menu", stage: "before", lands: "Home plan", grad: "#64748B,#334155", icon: "👤", title: "Account → Urban Saathi", where: "UC account menu", why: "Where returners already look for past bookings and pros.", screen: "uc-account" },
  { id: "wa", stage: "before", lands: "What’s due", grad: "#22C55E,#15803D", icon: "💬", title: "WhatsApp, only when something is due", where: "Opt-in WhatsApp message", why: "64% want reminders only when due; WhatsApp is the preferred channel.", screen: "wa" },
];
const SEASON = (() => { const m = new Date().getMonth() + 1;
  if ([11, 12, 1].includes(m)) return { t: "Winter is here. Is your geyser ready?", s: "geyser" };
  if ([2, 3, 4, 5].includes(m)) return { t: "Summer is coming. Is your AC ready?", s: "ac" };
  if ([6, 7, 8, 9].includes(m)) return { t: "Monsoon brings pests and seepage. Is your home ready?", s: "pest" };
  return { t: "Diwali is close. Plan your deep clean early.", s: "fullhome" }; })();

const Icon = {
  home: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" /></svg>,
  ask: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 5h16v11H8l-4 4z" /><path d="M8 9h8M8 12h5" /></svg>,
  fix: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z" /></svg>,
  pros: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.8.7 3 2.5 3.5 5.2" /></svg>,
  uc: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M9 9v4a3 3 0 0 0 6 0V9" /></svg>,
  beauty: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3c3 4 5 6.5 5 9.5a5 5 0 0 1-10 0C7 9.5 9 7 12 3z" /></svg>,
  user: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg>,
};

function ics(item) {
  const d = new Date(); d.setDate(d.getDate() + (item.status === "due" ? 3 : 30));
  const p = (n) => String(n).padStart(2, "0"); const day = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`;
  const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//UrbanSaathi//EN", "BEGIN:VEVENT", `UID:${Date.now()}@urbansaathi`, `DTSTART:${day}T100000`, `DTEND:${day}T103000`,
    `SUMMARY:${item.label}: ${SERVICES[item.service].label}`, `DESCRIPTION:${item.reason} In the UC app: ${SERVICES[item.service].path}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([body], { type: "text/calendar" })); a.download = `${item.key}-reminder.ics`; a.click();
}

export default function Page() {
  const [screen, setScreen] = useState("map");
  const [entry, setEntry] = useState(null);
  const [gsTab, setGsTab] = useState("home");
  const [home, setHome] = useState(null);
  const [pros, setPros] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [log, setLog] = useState([]);
  const [chat, setChat] = useState([]);
  const [sheet, setSheet] = useState(null);
  const [fixSeed, setFixSeed] = useState("");
  const [toast, setToast] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => { try { if (new URLSearchParams(location.search).has("reset")) { Object.values(K).forEach((k) => localStorage.removeItem(k)); history.replaceState(null, "", location.pathname); } } catch {}
    setHome(load(K.home, null)); setPros(load(K.pros, [])); setJobs(load(K.jobs, [])); setLog(load(K.log, [])); setChat(load(K.chat, [])); setReady(true); }, []);
  useEffect(() => { if (ready) save(K.home, home); }, [home, ready]);
  useEffect(() => { if (ready) save(K.pros, pros); }, [pros, ready]);
  useEffect(() => { if (ready) save(K.jobs, jobs); }, [jobs, ready]);
  useEffect(() => { if (ready) save(K.log, log); }, [log, ready]);
  useEffect(() => { if (ready) save(K.chat, chat.slice(-40)); }, [chat, ready]);
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(""), 2400); return () => clearTimeout(t); } }, [toast]);
  useEffect(() => { document.querySelector(".app")?.scrollTo({ top: 0 }); }, [screen, gsTab]);

  const plan = useMemo(() => (home ? buildPlan(home) : []), [home]);
  const due = plan.filter((p) => p.status === "due");

  function startEntry(e) { setEntry(e); setScreen(e.screen); }
  function enterGS(how) {
    const e = entry || ENTRIES[3];
    setLog((l) => [{ id: Date.now(), ts: Date.now(), kind: "enter", entry: e.id, where: e.where, input: `Entered via ${e.title}`, tool: "", source: "", fb: "" }, ...l]);
    setScreen("gs");
    if (e.id === "postjob") { setGsTab("home"); setSheet({ kind: "job", preset: { service: "ac", item: "ac", pro_name: "Ramesh", watch: "Bedroom AC gas pressure on the low side" } }); return; }
    if (e.id === "beauty") { setGsTab("home"); setSheet({ kind: "job", preset: { service: "facial", item: "facial", pro_name: "Priya", watch: "Skin is on the dry side; ask for a hydrating facial next time", freq: "1" } }); return; }
    if (e.id === "search") { setFixSeed("AC is running but not cooling properly"); setGsTab("fix"); return; }
    setGsTab("home");
    if (!home) setSheet({ kind: "setup", focus: e.id === "banner" ? [SEASON.s] : [] });
    else if (how === "item") setToast(`Showing what's due for your home`);
  }
  const resetDemo = () => { try { Object.values(K).forEach((k) => localStorage.removeItem(k)); } catch {} window.location.reload(); };

  function apply(res) {
    if (res.tool === "after_job" && res.after_job) {
      const a = res.after_job;
      setJobs((j) => [{ id: Date.now(), ts: Date.now(), service: a.service || "other", item: a.item || "", pro: a.pro_name || "", warranty: a.warranty_days || 0, watch: a.watch || [] }, ...j]);
      if (a.item) setHome((h) => { const b = h || blankHome(); const cur = b.items[a.item] || {};
        return { ...b, items: { ...b.items, [a.item]: { ...cur, has: true, last: "0", brand: a.brand || cur.brand || "", year: a.year || cur.year || "", ...(a.freq !== undefined ? { freq: a.freq } : {}) } } }; });
      if (a.pro_name) addPro({ name: a.pro_name, service: a.service, note: (a.watch || []).join("; ") });
    }
    if (res.tool === "save_pro" && res.pro?.name) addPro(res.pro);
    if (res.tool === "update_item" && res.update?.item) setHome((h) => applyUpdate(h ? { ...blankHome(), ...h, items: { ...blankHome().items, ...h.items } } : blankHome(), res.update));
  }
  function addPro(p) {
    setPros((ps) => { const i = ps.findIndex((x) => x.name.toLowerCase() === p.name.toLowerCase() && x.service === p.service);
      if (i >= 0) { const c = [...ps]; c[i] = { ...c[i], last: Date.now(), visits: (c[i].visits || 1) + 1, note: p.note || c[i].note }; return c; }
      return [{ name: p.name, service: p.service || "other", note: p.note || "", last: Date.now(), visits: 1 }, ...ps]; });
  }
  async function ask(message, image, where, history = []) {
    const t0 = Date.now();
    const r = await fetch("/api/agent", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message, image, home, history }) })
      .then((x) => x.json()).catch(() => ({ tool: "error", reply: "Couldn't reach the agent. Check your connection." }));
    setLog((l) => [{ id: t0, ts: t0, kind: "agent", entry: entry?.id || "direct", where, input: message, photo: !!image, tool: r.tool, source: r.source || "", model: r.model || "", ms: Date.now() - t0, fb: "" }, ...l]);
    apply(r); return { ...r, logId: t0 };
  }
  const feedback = (id, fb) => setLog((l) => l.map((e) => (e.id === id ? { ...e, fb } : e)));

  if (!ready) return <Stage><div className="app" /></Stage>;
  const hl = (id) => (entry?.id === id ? "hl" : "");
  return (
    <Stage guide={makeGuide({ screen, entry, gsTab, sheet, home })}><div className="app">

      {screen === "map" && <MapScreen onPick={startEntry} onLog={() => setScreen("log")} onReset={resetDemo} home={home} />}
      {screen === "log" && <><BackBar label="Entry points" onBack={() => setScreen("map")} /><LogTab log={log} setLog={setLog} feedback={feedback} /></>}

      {screen.startsWith("uc-") && <>
        <BackBar label="All entry points" onBack={() => setScreen("map")} tag={entry ? `Entry: ${entry.title}` : ""} />
        {screen === "uc-home" && <UcHome hl={hl} due={due} watch={plan.filter((p) => p.status === "watch").length} home={home} onEnter={enterGS} onSearch={() => setScreen("uc-search")} />}
        {screen === "uc-account" && <UcAccount hl={hl} onEnter={enterGS} />}
        {screen === "uc-done" && <UcDone hl={hl} onEnter={enterGS} />}
        {screen === "uc-done-care" && <UcDone care hl={hl} onEnter={enterGS} />}
        {screen === "uc-search" && <UcSearch hl={hl} onEnter={enterGS} />}
        <nav className="tabs uc">
          <button className={screen === "uc-home" ? "on" : ""} onClick={() => setScreen("uc-home")}>{Icon.uc}UC</button>
          <button onClick={() => enterGS()}>{Icon.beauty}Beauty</button>
          <button className={`ustab ${hl("nav")}`} onClick={() => enterGS()}><span className="usmark">US</span><span className="uslabel">Urban Saathi</span></button>
          <button className={screen === "uc-account" ? "on" : ""} onClick={() => setScreen("uc-account")}>{Icon.user}Account</button>
        </nav>
      </>}

      {screen === "wa" && <><BackBar label="All entry points" onBack={() => setScreen("map")} tag="Entry: WhatsApp" /><WaScreen due={due} onEnter={() => enterGS("item")} /></>}

      {screen === "gs" && <>
        <div className="gsbar"><button className="link" onClick={() => setScreen(entry?.screen === "wa" ? "wa" : entry?.screen || "uc-home")}>‹ Back</button>
          <b className="usbrand"><span className="usmark sm">US</span>Urban Saathi</b><span className="chip g">via {entry?.where || "app"}</span></div>
        {gsTab === "home" && <HomeTab home={home} plan={plan} jobs={jobs} onSetup={() => setSheet({ kind: "setup", step: home ? 2 : 0 })} onItem={(k) => setSheet({ kind: "item", key: k })} onJob={() => setSheet({ kind: "job" })} go={setGsTab} />}
        {gsTab === "ask" && <AskTab chat={chat} setChat={setChat} ask={ask} feedback={feedback} log={log} />}
        {gsTab === "fix" && <FixTab seed={fixSeed} ask={ask} feedback={feedback} log={log} />}
        {gsTab === "pros" && <ProsTab pros={pros} setPros={setPros} onAdd={() => setSheet({ kind: "pro" })} onJob={() => setSheet({ kind: "job" })} />}
        <nav className="tabs">
          {[["home", "Home"], ["ask", "Ask"], ["fix", "What's wrong"], ["pros", "My Pros"]].map(([k, l]) => (
            <button key={k} className={gsTab === k ? "on" : ""} onClick={() => setGsTab(k)}>{Icon[k]}{l}</button>))}
        </nav>
      </>}

      {sheet?.kind === "setup" && <SetupSheet home={home} focus={sheet.focus || []} step0={sheet.step || 0} onClose={() => { setSheet(null); if (!home) setScreen(entry?.screen || "map"); }}
        onSave={(h) => { setHome(h); setSheet(null); setToast("Home record saved. Here's your plan."); }} />}
      {sheet?.kind === "item" && <ItemSheet k={sheet.key} home={home} onClose={() => setSheet(null)} onSave={(h) => { setHome(h); setSheet(null); setToast("Updated"); }} />}
      {sheet?.kind === "job" && <JobSheet preset={sheet.preset} known={home?.items} onClose={() => setSheet(null)} ask={ask}
        onSave={(res) => { const first = !home; apply(res); setToast("Saved to your home record");
          setSheet(first ? { kind: "setup", step: 0, focus: [res.after_job?.item].filter(Boolean), afterJob: true } : null); }} />}
      {sheet?.kind === "pro" && <ProSheet onClose={() => setSheet(null)} onSave={(p) => { addPro(p); setSheet(null); setToast("Saved to My Pros"); }} />}
      {toast && <div className="toast">{toast}</div>}
    </div></Stage>
  );
}

const TAP = {
  banner: "Tap the purple seasonal banner: “See what your home needs”.",
  postjob: "Tap “Save to Home Record” under the completed booking.",
  search: "Tap the card above the results: “Not sure what's wrong? Check it first”.",
  beauty: "Tap “Save to Home Record” under “Remember this visit”.",
  nav: "Tap the glowing Urban Saathi tab in the bottom bar.",
  menu: "Tap the Urban Saathi row (NEW) in the account menu.",
  wa: "Tap “Open my home plan” in the WhatsApp message.",
};
function makeGuide({ screen, entry, gsTab, sheet, home }) {
  if (screen === "map") return { step: 0, eyebrow: "Concept", title: "Your home’s memory, inside the Urban Company app.",
    body: "One AC repair shouldn’t be the end of the relationship. Urban Saathi remembers the home, the appliances, the pros you trusted and your own self-care rhythm, then tells you what’s due, and what isn’t.", stats: true, cta: "Pick an entry point on the phone to start →" };
  if (screen === "log") return { step: 2, eyebrow: "For user testing", title: "Every entry and every agent decision, logged.",
    body: "Use this after each test session. Export the CSV for the deck.", tips: ["Entries per entry point show which distribution works.", "“Right tool?” 👍/👎 gives the agent’s tool-choice accuracy.", "Clear the log between testers."] };
  if (screen.startsWith("uc-") || screen === "wa") return { step: 1, eyebrow: `Entry point · ${entry?.where || "UC app"}`, title: entry?.title || "Inside the UC app",
    body: entry?.why || "", tips: [TAP[entry?.id] || "Find the Urban Saathi entry on this screen.", "It pulses purple so you can spot it.", "Everything else on this screen is a mock of the UC app."], cta: "Next: you land inside Urban Saathi" };
  const lead = `Entered via ${entry?.where || "the UC app"}`;
  if (sheet?.kind === "setup") return { step: 2, eyebrow: lead, title: "Build the home record in 3 quick steps.",
    body: "This is the memory UC doesn’t have today. It’s what lets Urban Saathi say “not due” honestly.", tips: ["Your home: city, size, who lives there.", "What’s in it: tap appliances and any self-care you book.", "Details: brand and year (warranty, ageing parts) or your usual self-care rhythm.", "Tap the step names to jump between steps."], cta: "Then tap “Show my plan”" };
  if (sheet?.kind === "job") return { step: 2, eyebrow: lead, title: "Capture the job while it’s fresh.",
    body: "What the pro did and noticed becomes part of the home’s memory, and the pro goes to My Pros, so the next booking comes back to UC.", tips: ["Fill in, or switch to “Just tell me” and type it naturally.", "Add brand and purchase year for appliances.", "For self-care, pick your usual rhythm."], cta: "Save, then build the rest of the home" };
  if (sheet?.kind === "item") return { step: 2, eyebrow: lead, title: "Edit one item.", body: "Brand, purchase year and last service change the advice on this card.", tips: ["Bought in the last year? You’ll see a warranty note: call the brand first, not a paid visit."] };
  if (sheet?.kind === "pro") return { step: 2, eyebrow: lead, title: "Save a pro you trust.", body: "The relationship stays inside UC instead of going to a personal phone number.", tips: ["First names only. No phone numbers."] };
  const G = {
    home: { title: home ? "Your 90-day plan: due, watch, and not due." : "Start your home record.", body: "Every card explains why: city water, season, age of the appliance or your own rhythm.",
      tips: ["Open a card for the do-it-yourself tip and where to find it in the UC app.", "“Not due, skip these” is the honest guardrail: it never pushes unneeded services.", "Try “A pro just came” or “Share with family” (WhatsApp)."], cta: "Next: tap Ask or What's wrong below" },
    ask: { title: "Ask the agent anything about your home.", body: "It reads your home record and picks a tool: plan, diagnose, after-job, save pro.",
      tips: ["Tell it a fact, e.g. “RO serviced 1 year ago”: it updates your home record and answers from the new plan.", "Ask “Do I need pest control now?”: it can honestly say no.", "The purple chip shows which tool it used.", "Rate “Right tool?” 👍/👎: that’s the tool-choice accuracy metric."], cta: "Next: try What's wrong with a photo" },
    fix: { title: "Diagnose before selling.", body: "Most AC bookings start from a breakdown. Get the likely cause, how urgent it is, and a do-it-yourself step first.",
      tips: ["Describe the problem or add a photo.", "Safety warnings show for electrical faults.", "It tells you which UC category to open if you do need a pro."], cta: "Next: check My Pros" },
    pros: { title: "My Pros: the people you trusted.", body: "In our survey, 8 non-returners vs 2 returners got the pro’s personal number. This keeps that relationship inside UC.",
      tips: ["Pros are added automatically after “A pro just came”.", "Book the same person again from the UC app."], cta: "Go back to try another entry point" },
  };
  return { step: 2, eyebrow: lead, ...G[gsTab] };
}

function Stage({ children, guide }) {
  const [t, setT] = useState("");
  useEffect(() => { const f = () => setT(new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: false })); f(); const i = setInterval(f, 30000); return () => clearInterval(i); }, []);
  const g = guide || makeGuide({ screen: "map" });
  const steps = ["Pick an entry point", "Find it in the UC app", "Use Urban Saathi"];
  return (
    <div className="stage">
      <aside className="side">
        <div className="logo"><span>US</span>Urban Saathi</div>
        <div className="journey">{steps.map((s, i) => <div key={s} className={i < g.step ? "done" : i === g.step ? "cur" : ""}><i>{i < g.step ? "✓" : i + 1}</i>{s}</div>)}</div>
        <div className="gbox" key={g.title}>
          <div className="geyebrow">{g.eyebrow}</div>
          <h1>{g.title}</h1>
          {g.body && <p>{g.body}</p>}
          {g.stats && <div className="stats">
            <div><b>4.1</b><span>home needs per household in 90 days</span></div>
            <div><b>68%</b><span>of the next jobs go to the local person</span></div>
            <div><b>13–16%</b><span>repeat rate after a maintenance booking</span></div>
          </div>}
          {g.tips && <div className="tips"><b>Try this</b><ol>{g.tips.map((x) => <li key={x}>{x}</li>)}</ol></div>}
          {g.cta && <div className="try">{g.cta}</div>}
        </div>
        <button className="sidereset" onClick={() => { try { Object.values(K).forEach((k) => localStorage.removeItem(k)); } catch {} window.location.reload(); }}>↺ Reset demo</button>
      </aside>
      <div className="phone">
        <div className="statusbar"><b>{t}</b><i className="island" /><span>▂▄▆ ◔ 82%</span></div>
        {children}
      </div>
    </div>);
}

const BackBar = ({ label, onBack, tag }) => (
  <div className="gsbar"><button className="link" onClick={onBack}>‹ {label}</button>{tag && <span className="chip ac">{tag}</span>}</div>);

function MapScreen({ onPick, onLog, onReset, home }) {
  const groups = [["before", "Before anything breaks", "Turn one job into a rhythm"], ["during", "When something breaks", "Help first, sell second"], ["after", "Right after a job", "Capture it while it’s fresh"]];
  let n = 0;
  return (
    <div className="mapscreen">
      <div className="maphero">
        <div className="glow g1" /><div className="glow g2" />
        <div className="logo light"><span>US</span>Urban Saathi</div>
        <h1>Your home’s memory.<br />Your own rhythm.</h1>
        <p>See how customers find it inside the UC app. Each entry point drops them at a different step of the journey.</p>
        <div className="heropills"><span>🏠 Home record</span><span>🩺 Diagnose</span><span>🧑‍🔧 My Pros</span><span>💆 Self-care</span></div>
      </div>
      <div className="wrap">
        {groups.map(([g, t, sub]) => (
          <div key={g} className="stagegrp">
            <div className="stagehead"><i className={`dot ${g}`} /><div><b>{t}</b><span>{sub}</span></div></div>
            <div className="stagelist">
              {ENTRIES.filter((e) => e.stage === g).map((e) => { n++; const [a, b] = e.grad.split(",");
                return (
                  <button key={e.id} className="ecard" style={{ "--i": n }} onClick={() => onPick(e)}>
                    <span className="eicon" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>{e.icon}</span>
                    <span className="ebody"><small>{e.where}</small><b>{e.title}</b><em>{e.why}</em>
                      <span className="lands">Lands on: {e.lands} →</span></span>
                  </button>); })}
            </div>
          </div>))}
        <div className="mapfoot">
          <button className="btn ghost" onClick={onLog}>📊 Test log</button>
          <button className="btn ghost" onClick={onReset}>↺ Reset demo</button>
          {home && <span className="chip ok-c">✓ Home saved</span>}
        </div>
      </div>
    </div>);
}

function UcHome({ hl, due, watch, home, onEnter, onSearch }) {
  const tiles = [["💇‍♀️", "Women's Salon & Spa"], ["💈", "Men's Salon & Massage"], ["❄️", "AC & Appliance Repair"], ["🧽", "Cleaning & Pest Control"], ["🔧", "Electrician, Plumber & Carpenter"], ["🎨", "Painting & Upgrade"]];
  return (
    <div className="wrap">
      <div className="uc-loc"><b>📍 Home</b><span className="m"> · {home?.city || "Delhi"}</span></div>
      <button className="pill" onClick={onSearch}>🔍&nbsp; Search for “AC service”</button>
      <div className="grid3" style={{ marginTop: 14 }}>{tiles.map(([e, l]) => <div key={l} className="gt"><span className="e">{e}</span>{l}</div>)}</div>
      <div className={`uc-banner ${hl("banner")}`} onClick={() => onEnter()}>
        <div className="m" style={{ color: "#cfc8f5", marginTop: 0 }}>Free home check · 2 minutes</div>
        <div style={{ fontSize: 20, fontWeight: 800, margin: "4px 0 10px" }}>{SEASON.t}</div>
        <span className="btn" style={{ background: "#fff" }}>See what your home needs →</span>
      </div>
      {home && <div className="card" onClick={() => onEnter()} style={{ cursor: "pointer" }}><div className="row"><div className="tile">🏠</div><div>
        <div className="t">Your Home Record</div><div className="m">{due.length ? `${due.length} thing${due.length > 1 ? "s" : ""} due now` : watch ? `Nothing due · ${watch} to keep an eye on` : "Nothing due. You're all set."}</div></div></div></div>}
      <h2>Most booked</h2>
      {[["❄️", "Foam-jet AC service", "★ 4.8 · 60 mins"], ["🧽", "Bathroom cleaning", "★ 4.8 · 2 hrs"], ["🪳", "Cockroach & ant control", "★ 4.7 · 45 mins"]].map(([i, t, m]) => (
        <div key={t} className="card"><div className="row"><div className="tile">{i}</div><div><div className="t">{t}</div><div className="m">{m}</div></div></div></div>))}
    </div>);
}
function UcAccount({ hl, onEnter }) {
  const rows = [["📋", "My bookings"], ["🏠", "Urban Saathi", true], ["📍", "Manage addresses"], ["💳", "Manage payment methods"], ["⭐", "My rating"], ["❓", "Help center"]];
  return (
    <div className="wrap">
      <h2 style={{ fontSize: 26 }}>Account</h2><div className="cap">Concept mock of the account menu</div>
      {rows.map(([i, l, gs]) => (
        <div key={l} className={`menurow ${gs ? hl("menu") : ""}`} onClick={() => gs && onEnter()}>
          <span className="tile sm">{i}</span><span style={{ flex: 1, fontWeight: 600 }}>{l} {gs && <i className="new">NEW</i>}</span><span className="chev">›</span></div>))}
    </div>);
}
function UcDone({ hl, onEnter, care }) {
  const c = care ? { svc: "Classic facial + threading · by Priya · today", who: "Priya", id: "beauty", t: "Remember this visit", d: "What Priya did, what she suggested for next time, and your usual rhythm. We'll nudge you only when you're due." }
    : { svc: "Foam-jet AC service × 2 · by Ramesh · today", who: "Ramesh", id: "postjob", t: "Save this to your Home Record", d: "What Ramesh did, what he noticed, and your AC's brand and age. We'll tell you when it's next due, and when it isn't." };
  return (
    <div className="wrap">
      <div className="card" style={{ textAlign: "center", marginTop: 18 }}>
        <div style={{ fontSize: 44 }}>✅</div><div className="t" style={{ fontSize: 20 }}>Booking completed</div>
        <div className="m">{c.svc}</div>
        <div style={{ fontSize: 26, color: "#f5a623", marginTop: 8 }}>★★★★★</div><div className="m">Thanks for rating {c.who}</div>
      </div>
      <div className={`card hlcard ${hl(c.id)}`}>
        <div className="row"><div className="tile">🧾</div><div style={{ flex: 1 }}>
          <div className="t">{c.t}</div>
          <div className="m">{c.d}</div>
        </div></div>
        <button className="btn p full" style={{ marginTop: 12 }} onClick={() => onEnter()}>Save to Home Record</button>
      </div>
      <button className="btn full" style={{ marginTop: 8 }}>Book again later</button>
    </div>);
}
function UcSearch({ hl, onEnter }) {
  return (
    <div className="wrap">
      <input className="i" style={{ marginTop: 14, borderRadius: 999 }} value="AC not cooling" readOnly />
      <div className={`card hlcard ${hl("search")}`} onClick={() => onEnter()} style={{ cursor: "pointer" }}>
        <div className="row"><div className="tile">🩺</div><div style={{ flex: 1 }}>
          <div className="t">Not sure what's wrong? Check it first</div>
          <div className="m">Describe it or add a photo. Get the likely cause, how urgent it is, and what to try yourself.</div>
        </div><span className="chev">›</span></div>
      </div>
      <div className="cap" style={{ marginTop: 14 }}>Services</div>
      {[["❄️", "Foam-jet AC service", "★ 4.8 · 60 mins"], ["🛠️", "AC repair (split/window)", "★ 4.7 · inspection first"], ["🧪", "Gas refill & check-up", "★ 4.7 · 90 mins"]].map(([i, t, m]) => (
        <div key={t} className="card" style={{ opacity: 0.75 }}><div className="row"><div className="tile">{i}</div><div><div className="t">{t}</div><div className="m">{m}</div></div></div></div>))}
    </div>);
}
function WaScreen({ due, onEnter }) {
  const d = due[0];
  return (
    <div className="wa">
      <div className="wa-top"><b>Home services app</b><span>Verified business · you opted in</span></div>
      <div className="wa-body">
        <div className="wa-msg">
          {d ? <>Hi! Your <b>{d.label.toLowerCase()}</b> is due. {d.reason}</> : <>Hi! {SEASON.t} Your home plan shows what's due, and what you can skip.</>}
          <div className="wa-time">10:02 am</div>
        </div>
        <div className="wa-msg">Only due items, never offers. Reply STOP anytime.<div className="wa-time">10:02 am</div></div>
        <button className="btn p full hl" onClick={onEnter}>Open my home plan</button>
      </div>
    </div>);
}

function HomeTab({ home, plan, jobs, onSetup, onItem, onJob, go }) {
  const due = plan.filter((p) => p.status === "due"), watch = plan.filter((p) => p.status === "watch"), ok = plan.filter((p) => p.status === "notdue");
  const share = () => {
    const lines = [`Our home plan (${new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })})`, ""];
    if (due.length) lines.push("Due now:", ...due.map((p) => `• ${p.label}${p.brand ? ` (${p.brand})` : ""}: ${p.when}`), "");
    if (watch.length) lines.push("Keep an eye on:", ...watch.map((p) => `• ${p.label}: ${p.when}`), "");
    if (ok.length) lines.push(`Not due: ${ok.map((p) => p.label).join(", ")}`);
    window.open(`https://wa.me/?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
  };
  if (!home) return <div className="wrap"><div className="empty">Let's build your home record.<br /><br /><button className="btn p" onClick={onSetup}>Start (2 min)</button></div></div>;
  return (<>
    <div className="hero">
      <div className="sub">{home.city} · {home.size}</div>
      <h1>What’s due for your home and you</h1>
      <div className="score"><div><b>{due.length}</b><span>Due now</span></div><div><b>{watch.length}</b><span>Watch</span></div><div><b>{ok.length}</b><span>Not due</span></div></div>
    </div>
    <div className="wrap">
      <button className="pill" onClick={() => go("fix")}>🔍&nbsp; Something wrong at home? Describe or snap it</button>
      <div className="grid3" style={{ marginTop: 12 }}>
        <div className="gt" onClick={onJob}><span className="e">🧾</span>A pro just came</div>
        <div className="gt" onClick={share}><span className="e">💬</span>Share with family</div>
        <div className="gt" onClick={onSetup}><span className="e">🏠</span>Edit my home</div>
      </div>
      <Section title="Due now" cap="Worth booking in the next couple of weeks." items={due} onItem={onItem} />
      <Section title="Keep an eye on" cap="Not yet. We'll tell you when." items={watch} onItem={onItem} />
      <Section title="Not due, skip these" cap="Honest answer: you don't need these right now." items={ok} onItem={onItem} compact />
      {jobs.length > 0 && (<><h2>Recent jobs</h2>{jobs.slice(0, 4).map((j) => (
        <div className="card" key={j.id}><div className="row"><div className="tile">{SERVICES[j.service]?.icon || "🏡"}</div><div>
          <div className="t">{SERVICES[j.service]?.label || j.service}</div>
          <div className="m">{fmt(j.ts)}{j.pro ? ` · ${j.pro}` : ""}</div>
          {j.watch?.length > 0 && <div className="tip">👀 {j.watch.join(" · ")}</div>}
        </div></div></div>))}</>)}
      <p className="m" style={{ margin: "24px 0 8px", textAlign: "center" }}>Your record stays on this phone in the prototype. Nothing is sent to UC or any professional.</p>
    </div>
  </>);
}
function Section({ title, cap, items, onItem, compact }) {
  if (!items.length) return null;
  return (<><h2>{title}</h2><div className="cap">{cap}</div>{items.map((p) => <PlanCard key={p.key} p={p} compact={compact} onItem={onItem} />)}</>);
}
function PlanCard({ p, compact, onItem }) {
  const [open, setOpen] = useState(!compact); const s = SERVICES[p.service];
  return (
    <div className="card">
      <div className="row" onClick={() => setOpen(!open)} style={{ cursor: "pointer" }}>
        <div className="tile">{s.icon}</div>
        <div style={{ flex: 1 }}>
          <div className="t">{p.label}</div>
          {p.meta && <div className="m" style={{ marginTop: 1 }}>{p.care ? <span className="chip care">Self-care</span> : p.meta}</div>}
          <div style={{ marginTop: 5 }}><span className={`chip ${p.status}`}>{p.status === "due" ? "Due" : p.status === "watch" ? "Watch" : "Not due"}</span><span className="chip g">{p.when}</span></div>
          {open && <div className="m">{p.reason}</div>}
        </div>
      </div>
      {open && (<>
        {p.warranty && <div className="tip" style={{ background: "#e8f0fe" }}>🛡️ {p.warranty}</div>}
        {p.diy && <div className="tip">🛠️ <b>Do it yourself first:</b> {p.diy}</div>}
        <div className="acts">
          {p.status !== "notdue" && <span className="chip ac" style={{ padding: "7px 10px" }}>In the UC app: {s.path}</span>}
          {p.status !== "notdue" && <button className="btn" onClick={() => ics(p)}>📅 Remind me</button>}
          <button className="btn" onClick={() => onItem(p.key)}>✏️ {p.care ? "Change my rhythm" : !APPLIANCES.includes(p.key) ? "Update last done" : p.brand ? "Edit details" : "Add brand & year"}</button>
        </div>
      </>)}
    </div>);
}

function ApplianceFields({ k, v, set }) {
  const list = BRANDS[k];
  const other = v.brand && list && !list.includes(v.brand);
  return (<>
    {list && <div className="two">
      <div><label className="f">Brand</label>
        <select className="i" value={other ? "__other" : v.brand || ""} onChange={(e) => set({ brand: e.target.value === "__other" ? " " : e.target.value })}>
          <option value="">Select</option>{list.map((b) => <option key={b}>{b}</option>)}<option value="__other">Other…</option></select>
        {other && <input className="i" style={{ marginTop: 6 }} placeholder="Type brand" value={v.brand.trim()} onChange={(e) => set({ brand: e.target.value || " " })} />}
      </div>
      <div><label className="f">Bought in</label>
        <select className="i" value={v.year || ""} onChange={(e) => set({ year: e.target.value })}>{YEARS.map((y) => <option key={y.v} value={y.v}>{y.label}</option>)}</select></div>
    </div>}
    <label className="f">Last serviced / cleaned</label>
    <div className="seg">{LAST.map((o) => <button key={o.v} className={(v.last ?? "") === o.v ? "on" : ""} onClick={() => set({ last: o.v })}>{o.label}</button>)}</div>
  </>);
}
function CareFields({ v, set }) {
  return (<>
    <label className="f">How often do you usually book?</label>
    <div className="seg">{CARE_FREQ.map((o) => <button key={o.v} className={(v.freq ?? "") === o.v ? "on" : ""} onClick={() => set({ freq: o.v })}>{o.label}</button>)}</div>
    <label className="f">Last booked</label>
    <div className="seg">{CARE_LAST.map((o) => <button key={o.v} className={(v.last ?? "") === o.v ? "on" : ""} onClick={() => set({ last: o.v })}>{o.label}</button>)}</div>
  </>);
}
const Fields = ({ k, v, set }) => (ITEMS.find((i) => i.key === k)?.care ? <CareFields v={v} set={set} /> : <ApplianceFields k={k} v={v} set={set} />);

function SetupSheet({ home, focus, step0, onClose, onSave }) {
  const [h, setH] = useState(() => { const b = home ? JSON.parse(JSON.stringify(home)) : blankHome(); focus.forEach((k) => { if (b.items[k]) b.items[k].has = true; }); return b; });
  const [step, setStep] = useState(step0);
  const set = (k, v) => setH({ ...h, [k]: v });
  const setItem = (k, v) => setH((x) => ({ ...x, items: { ...x.items, [k]: { ...x.items[k], ...v } } }));
  const chosen = ITEMS.filter((i) => h.items[i.key]?.has);
  const steps = ["Your home", "What's in it", "Details"];
  return (
    <div className="sheet-bg" onClick={onClose}><div className="sheet" onClick={(e) => e.stopPropagation()}><button className="xclose" aria-label="Close" onClick={onClose}>✕</button>
      <div className="stepper">{steps.map((s, i) => <button key={s} type="button" className={`${i <= step ? "on" : ""} ${i === step ? "cur" : ""}`} onClick={() => setStep(i)}><span />{s}</button>)}</div>
      {step === 0 && (<>
        <h3>Tell us about your home</h3><div className="cap">This is what lets us say “not due” honestly.</div>
        <label className="f">City</label>
        <select className="i" value={h.city} onChange={(e) => set("city", e.target.value)}>{CITIES.map((c) => <option key={c}>{c}</option>)}</select>
        <label className="f">Home size</label>
        <div className="seg">{["1 BHK", "2 BHK", "3 BHK", "4+ BHK / villa"].map((s) => <button key={s} className={h.size === s ? "on" : ""} onClick={() => set("size", s)}>{s}</button>)}</div>
        <label className="f">Who lives here</label>
        <div className="seg">{[["kids", "Kids"], ["elders", "Elders"], ["pets", "Pets"]].map(([k, l]) => <button key={k} className={h[k] ? "on" : ""} onClick={() => set(k, !h[k])}>{l}</button>)}</div>
        <label className="f">Cooking at home</label>
        <div className="seg">{[["daily", "Daily"], ["sometimes", "Sometimes"], ["rarely", "Rarely"]].map(([k, l]) => <button key={k} className={h.cooking === k ? "on" : ""} onClick={() => set("cooking", k)}>{l}</button>)}</div>
      </>)}
      {step === 1 && (<>
        <h3>What's in your home?</h3><div className="cap">Tap everything you have. Tap again to remove.</div>
        <label className="f">Appliances</label>
        <div className="grid3">{ITEMS.filter((i) => !i.always && !i.care).map((i) => (
          <div key={i.key} className={`gt ${h.items[i.key]?.has ? "on" : ""}`} onClick={() => setItem(i.key, { has: !h.items[i.key]?.has })}>
            <span className="e">{SERVICES[i.service].icon}</span>{i.label}</div>))}</div>
        <label className="f">Cleaning & pest control</label>
        <div className="grid3">{ITEMS.filter((i) => i.always).map((i) => (
          <div key={i.key} className={`gt ${h.items[i.key]?.has !== false ? "on" : ""}`} onClick={() => setItem(i.key, { has: h.items[i.key]?.has === false })}>
            <span className="e">{SERVICES[i.service].icon}</span>{i.label}</div>))}</div>
        <label className="f">Self-care at home <span className="m">(optional)</span></label>
        <div className="grid3">{ITEMS.filter((i) => i.care).map((i) => (
          <div key={i.key} className={`gt ${h.items[i.key]?.has ? "on" : ""}`} onClick={() => setItem(i.key, { has: !h.items[i.key]?.has })}>
            <span className="e">{SERVICES[i.service].icon}</span>{i.label}</div>))}</div>
        {h.items.ac?.has && (<><label className="f">How many ACs?</label>
          <div className="seg">{[1, 2, 3, 4].map((n) => <button key={n} className={h.acCount === n ? "on" : ""} onClick={() => set("acCount", n)}>{n === 4 ? "4+" : n}</button>)}</div></>)}
      </>)}
      {step === 2 && (<>
        <h3>A few details</h3><div className="cap">Brand and year help us spot warranty and ageing parts. For self-care, we follow your own rhythm. Skip anything you don't know.</div>
        {chosen.length === 0 && <div className="empty">Nothing selected. Go back to “What’s in it” to add items.</div>}
        {chosen.map((i) => (
          <div key={i.key} className="card" style={{ margin: "10px 0" }}>
            <div className="row" style={{ alignItems: "center" }}><div className="tile sm">{SERVICES[i.service].icon}</div><div className="t" style={{ flex: 1 }}>{i.label}</div><button className="rm" title="Remove" onClick={() => setItem(i.key, { has: false })}>🗑 Remove</button></div>
            <Fields k={i.key} v={h.items[i.key]} set={(v) => setItem(i.key, v)} />
          </div>))}
      </>)}
      <div className="acts" style={{ marginTop: 18 }}>
        {step > 0 && <button className="btn" onClick={() => setStep(step - 1)}>Back</button>}
        <button className="btn p" style={{ flex: 1, padding: 14 }} onClick={() => (step < 2 ? setStep(step + 1) : onSave(h))}>{step < 2 ? "Next" : "Show my plan"}</button>
      </div>
    </div></div>);
}
function ItemSheet({ k, home, onClose, onSave }) {
  const it = ITEMS.find((i) => i.key === k); const [v, setV] = useState({ ...home.items[k] });
  return (
    <div className="sheet-bg" onClick={onClose}><div className="sheet" onClick={(e) => e.stopPropagation()}><button className="xclose" aria-label="Close" onClick={onClose}>✕</button>
      <h3>{SERVICES[it.service].icon} {it.label}</h3>
      <Fields k={k} v={v} set={(x) => setV({ ...v, ...x })} />
      <button className="btn p full" style={{ marginTop: 18 }} onClick={() => onSave({ ...home, items: { ...home.items, [k]: { ...v, has: true } } })}>Save</button>
      <button className="btn full danger" style={{ marginTop: 8 }} onClick={() => onSave({ ...home, items: { ...home.items, [k]: { ...v, has: false } } })}>🗑 Remove from my home</button>
    </div></div>);
}

function AskTab({ chat, setChat, ask, feedback, log }) {
  const [text, setText] = useState(""); const [busy, setBusy] = useState(false); const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [chat]);
  const sugs = ["What's due this month?", "My RO was serviced 1 year ago, should I service it again?", "I bought an LG washing machine in 2025", "Do I need pest control now?", "Kitchen sink is draining slowly", "Ramesh serviced both ACs today, said gas is fine", "Save Sunita didi for bathroom cleaning, very thorough"];
  async function send(t) {
    const m = (t ?? text).trim(); if (!m || busy) return; setText(""); setBusy(true);
    setChat((c) => [...c, { who: "me", text: m }]);
    const r = await ask(m, null, "ask", chat.slice(-6).map((c) => ({ who: c.who, text: c.text })));
    setChat((c) => [...c, { who: "bot", text: r.reply, tool: r.tool, source: r.source, logId: r.logId, d: r.diagnosis, note: r.note }]); setBusy(false);
  }
  return (
    <div className="wrap asktab">
      <div className="sec-row"><h2>Ask Urban Saathi</h2>{chat.length > 0 && <button className="link" onClick={() => { setChat([]); try { localStorage.removeItem("gs_chat"); } catch {} }}>Clear chat</button>}</div><div className="cap">It knows your home and picks the right tool for what you say.</div>
      {chat.length === 0 && <div className="msg bot">Hi! Tell me what's happening at home, what a professional just did, or ask what's due. I'll never push a service you don't need.</div>}
      {chat.map((c, i) => c.who === "me" ? <div key={i} className="msg me">{c.text}</div> : (
        <div key={i} className="msg bot">{c.text}
          {c.d?.service && SERVICES[c.d.service] && <div className="tip">In the UC app: {SERVICES[c.d.service].path}</div>}
          <div className="meta"><span className="chip ac">Tool: {c.tool}</span><span>Right tool?</span>
            {["👍", "👎"].map((f) => <button key={f} className={`fb ${log.find((l) => l.id === c.logId)?.fb === f ? "on" : ""}`} onClick={() => feedback(c.logId, f)}>{f}</button>)}</div>
        </div>))}
      {busy && <div className="msg bot typing"><i /><i /><i /></div>}<div ref={end} />
      <div className="askfill" />
      <div className="askdock"><div className="sugs">{sugs.map((s) => <button key={s} onClick={() => send(s)}>{s}</button>)}</div>
      <div className="composer"><input className="i" placeholder="Type in English or Hinglish…" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} />
        <button className="btn p" onClick={() => send()} disabled={busy}>Send</button></div></div>
    </div>);
}

function FixTab({ seed, ask, feedback, log }) {
  const [text, setText] = useState(seed || ""); const [img, setImg] = useState(null); const [busy, setBusy] = useState(false); const [res, setRes] = useState(null);
  function pick(e) {
    const f = e.target.files?.[0]; if (!f) return; const r = new FileReader();
    r.onload = () => { const im = new Image(); im.onload = () => { const c = document.createElement("canvas"); const s = Math.min(1, 900 / Math.max(im.width, im.height)); c.width = im.width * s; c.height = im.height * s; c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); setImg(c.toDataURL("image/jpeg", 0.8)); }; im.src = r.result; };
    r.readAsDataURL(f);
  }
  async function go() { if (!text.trim() && !img) return; setBusy(true); setRes(null); setRes(await ask(text.trim() || "What's wrong in this photo?", img, "fix")); setBusy(false); }
  const d = res?.diagnosis; const s = d?.service && SERVICES[d.service];
  const urgTxt = { now: "Urgent: act today", this_week: "Fix this week", can_wait: "Can wait" };
  return (
    <div className="wrap">
      <h2>What's wrong?</h2><div className="cap">Describe it or add a photo. Get the likely cause, how urgent it is, and what to try yourself first.</div>
      <textarea className="i" placeholder="e.g. Water dripping from the indoor AC unit since morning" value={text} onChange={(e) => setText(e.target.value)} />
      <div className="acts"><label className="btn" style={{ cursor: "pointer" }}>📷 {img ? "Change photo" : "Add photo"}<input type="file" accept="image/*" capture="environment" hidden onChange={pick} /></label>
        {img && <button className="btn" onClick={() => setImg(null)}>Remove</button>}</div>
      {img && <img src={img} className="photo" alt="" />}
      <p className="m" style={{ marginTop: 8 }}>Please don't photograph bills, addresses or faces.</p>
      <button className="btn dark full" style={{ marginTop: 12 }} onClick={go} disabled={busy}>{busy ? "Checking…" : "Check it"}</button>
      {res && (<div className="card" style={{ marginTop: 16 }}>
        {d?.issue ? (<>
          <div className="row"><div className="tile">{s?.icon || "🏡"}</div><div style={{ flex: 1 }}><div className="t">{d.issue}</div>
            <div className={`urg ${d.urgency}`} style={{ fontSize: 13, marginTop: 3 }}>{urgTxt[d.urgency] || d.urgency}</div></div></div>
          <div className="m" style={{ marginTop: 8 }}>{res.reply}</div>
          {d.safety && <div className="warn">⚠️ {d.safety}</div>}
          {d.diy && <div className="tip">🛠️ <b>Try first:</b> {d.diy}</div>}
          {s && <div className="acts"><span className="chip ac" style={{ padding: "7px 10px" }}>If it needs a pro, in the UC app: {s.path}</span></div>}
        </>) : <div className="m">{res.reply}</div>}
        <div className="meta"><span className="chip ac">Tool: {res.tool}</span><span>Right tool?</span>
          {["👍", "👎"].map((f) => <button key={f} className={`fb ${log.find((l) => l.id === res.logId)?.fb === f ? "on" : ""}`} onClick={() => feedback(res.logId, f)}>{f}</button>)}</div>
      </div>)}
    </div>);
}

function JobSheet({ preset, known, onClose, onSave, ask }) {
  const [mode, setMode] = useState(preset ? "form" : "say");
  const [text, setText] = useState(""); const [busy, setBusy] = useState(false);
  const [f, setF] = useState({ service: "ac", item: "ac", pro_name: "", watch: "", brand: "", year: "", ...(preset || {}) });
  useEffect(() => { const k = known?.[f.item]; if (k && (k.brand || k.year)) setF((x) => ({ ...x, brand: x.brand || k.brand?.trim() || "", year: x.year || k.year || "" })); }, [f.item]);
  async function viaAgent() { if (!text.trim()) return; setBusy(true); const r = await ask(text, null, "after_job"); setBusy(false); onSave(r.tool === "after_job" ? r : { tool: "after_job", after_job: { service: "other", watch: [text] } }); }
  const appliance = APPLIANCES.includes(f.item);
  return (
    <div className="sheet-bg" onClick={onClose}><div className="sheet" onClick={(e) => e.stopPropagation()}><button className="xclose" aria-label="Close" onClick={onClose}>✕</button>
      <h3>{preset ? "Save today's job" : "A pro just came"}</h3><div className="cap">What they did and noticed becomes your home's memory. Their name goes to My Pros.</div>
      <div className="seg" style={{ margin: "8px 0" }}>{[["form", "Fill in"], ["say", "Just tell me"]].map(([k, l]) => <button key={k} className={mode === k ? "on" : ""} onClick={() => setMode(k)}>{l}</button>)}</div>
      {mode === "say" ? (<>
        <textarea className="i" placeholder="e.g. Ramesh serviced both ACs today. Said the bedroom AC's gas is low, check again before summer." value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn p full" style={{ marginTop: 14 }} onClick={viaAgent} disabled={busy}>{busy ? "Saving…" : "Save to my home record"}</button>
      </>) : (<>
        <label className="f">Service</label>
        <select className="i" value={f.service} onChange={(e) => { const s = e.target.value; setF({ ...f, service: s, item: ITEMS.find((i) => i.service === s)?.key || "" }); }}>
          {Object.entries(SERVICES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select>
        {appliance && <ApplianceFields k={f.item} v={{ ...f, last: "0" }} set={(v) => setF({ ...f, ...v, last: undefined })} />}
        {ITEMS.find((i) => i.key === f.item)?.care && (<><label className="f">How often do you usually book this?</label>
          <div className="seg">{CARE_FREQ.map((o) => <button key={o.v} className={f.freq === o.v ? "on" : ""} onClick={() => setF({ ...f, freq: o.v })}>{o.label}</button>)}</div></>)}
        <label className="f">{ITEMS.find((i) => i.key === f.item)?.care ? "Beautician / therapist's first name" : "Professional's first name"}</label>
        <input className="i" value={f.pro_name} onChange={(e) => setF({ ...f, pro_name: e.target.value })} placeholder="e.g. Ramesh" />
        <label className="f">What did they say to watch for?</label>
        <input className="i" value={f.watch} onChange={(e) => setF({ ...f, watch: e.target.value })} placeholder="e.g. drain pipe is old, may leak" />
        <button className="btn p full" style={{ marginTop: 16 }} onClick={() => onSave({ tool: "after_job", after_job: { ...f, brand: (f.brand || "").trim(), watch: f.watch ? [f.watch] : [] } })}>Save</button>
      </>)}
      <p className="m" style={{ marginTop: 10 }}>First names only. Don't add phone numbers.</p>
    </div></div>);
}

function ProsTab({ pros, setPros, onAdd, onJob }) {
  return (
    <div className="wrap">
      <div className="sec-row"><h2>My Pros</h2><button className="link" onClick={onAdd}>+ Add</button></div>
      <div className="cap">The people you trust, remembered. To get the same person again, open the service in the UC app and pick them from your previous professionals.</div>
      {pros.length === 0 && <div className="empty">No pros yet.<br />After a job, tap <b>“A pro just came”</b>.<br /><br /><button className="btn p" onClick={onJob}>A pro just came</button></div>}
      {pros.map((p, i) => (
        <div className="card" key={i}><div className="row">
          <div className="tile" style={{ borderRadius: "50%", fontWeight: 800, fontSize: 20 }}>{p.name[0]?.toUpperCase()}</div>
          <div style={{ flex: 1 }}><div className="t">{p.name}</div>
            <div className="m">{SERVICES[p.service]?.label || p.service} · {p.visits || 1} visit{(p.visits || 1) > 1 ? "s" : ""} · last {fmt(p.last)}</div>
            {p.note && <div className="tip">📝 {p.note}</div>}
            <div className="acts"><span className="chip ac" style={{ padding: "7px 10px" }}>Book again in the UC app: {SERVICES[p.service]?.path || "search the app"}</span>
              <button className="btn" onClick={() => setPros(pros.filter((_, j) => j !== i))}>Remove</button></div></div>
        </div></div>))}
      <p className="m" style={{ marginTop: 18 }}>Booking through the app keeps the visit history and support in one place.</p>
    </div>);
}
function ProSheet({ onClose, onSave }) {
  const [p, setP] = useState({ name: "", service: "bathroom", note: "" });
  return (
    <div className="sheet-bg" onClick={onClose}><div className="sheet" onClick={(e) => e.stopPropagation()}><button className="xclose" aria-label="Close" onClick={onClose}>✕</button>
      <h3>Save a pro</h3>
      <label className="f">First name</label><input className="i" value={p.name} onChange={(e) => setP({ ...p, name: e.target.value })} />
      <label className="f">Service</label><select className="i" value={p.service} onChange={(e) => setP({ ...p, service: e.target.value })}>{Object.entries(SERVICES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select>
      <label className="f">Why you liked them</label><input className="i" value={p.note} onChange={(e) => setP({ ...p, note: e.target.value })} placeholder="e.g. on time, explained everything" />
      <button className="btn p full" style={{ marginTop: 16 }} disabled={!p.name.trim()} onClick={() => onSave(p)}>Save</button>
    </div></div>);
}

function LogTab({ log, setLog, feedback }) {
  const calls = log.filter((l) => l.kind !== "enter"); const rated = calls.filter((l) => l.fb); const good = rated.filter((l) => l.fb === "👍").length;
  const byEntry = log.filter((l) => l.kind === "enter").reduce((a, l) => ((a[l.where] = (a[l.where] || 0) + 1), a), {});
  const byTool = calls.reduce((a, l) => ((a[l.tool] = (a[l.tool] || 0) + 1), a), {});
  const csv = () => {
    const rows = [["time", "type", "entry_point", "screen", "input", "photo", "tool", "source", "model", "latency_ms", "right_tool"],
      ...log.map((l) => [new Date(l.ts).toISOString(), l.kind || "agent", l.entry || "", l.where, l.input, l.photo || "", l.tool, l.source, l.model || "", l.ms || "", l.fb === "👍" ? "yes" : l.fb === "👎" ? "no" : ""])];
    const body = rows.map((r) => r.map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([body], { type: "text/csv" })); a.download = "urban-saathi-test-log.csv"; a.click();
  };
  return (
    <div className="wrap">
      <h2>Test log</h2><div className="cap">For user tests: which entry point people came through, every agent call, and whether it picked the right tool.</div>
      <div className="score" style={{ margin: "6px 0 12px" }}>
        {[[Object.values(byEntry).reduce((a, b) => a + b, 0), "Entries"], [calls.length, "Agent calls"], [rated.length ? `${Math.round((100 * good) / rated.length)}%` : "–", "Right tool"]].map(([v, l]) => (
          <div key={l} className="card" style={{ margin: 0, flex: 1, textAlign: "center" }}><b style={{ fontSize: 20 }}>{v}</b><div className="m">{l}</div></div>))}
      </div>
      <div className="m">By entry point: {Object.entries(byEntry).map(([k, v]) => `${k} ${v}`).join(" · ") || "none yet"}</div>
      <div className="m" style={{ marginBottom: 8 }}>By tool: {Object.entries(byTool).map(([k, v]) => `${k} ${v}`).join(" · ") || "none yet"}</div>
      <div className="acts"><button className="btn p" onClick={csv} disabled={!log.length}>Export CSV</button><button className="btn" onClick={() => setLog([])}>Clear</button></div>
      <table className="log" style={{ marginTop: 12 }}><thead><tr><th>Event</th><th>Tool</th><th>Right?</th></tr></thead><tbody>
        {log.map((l) => <tr key={l.id}><td>{l.input}{l.photo ? " 📷" : ""}<div className="m">{fmt(l.ts)} · {l.kind === "enter" ? "entry" : l.source}</div></td><td>{l.tool || "–"}</td>
          <td>{l.kind !== "enter" && ["👍", "👎"].map((f) => <button key={f} className={`fb ${l.fb === f ? "on" : ""}`} onClick={() => feedback(l.id, f)}>{f}</button>)}</td></tr>)}
      </tbody></table>
    </div>);
}
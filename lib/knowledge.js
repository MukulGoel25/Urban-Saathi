
export const CITIES = ["Delhi", "Gurugram", "Noida", "Ghaziabad", "Faridabad", "Mumbai", "Thane / Navi Mumbai", "Pune",
  "Bengaluru", "Hyderabad", "Chennai", "Kolkata", "Ahmedabad", "Jaipur", "Chandigarh", "Lucknow", "Other"];
export const HARD_WATER = ["Delhi", "Gurugram", "Noida", "Ghaziabad", "Faridabad", "Jaipur", "Bengaluru", "Ahmedabad", "Chandigarh", "Lucknow"];
export const HUMID = ["Mumbai", "Thane / Navi Mumbai", "Chennai", "Kolkata"];

export const SERVICES = {
  ac: { label: "AC service & repair", path: "AC & Appliance Repair → AC Service & Repair", icon: "❄️" },
  ro: { label: "Water purifier service", path: "AC & Appliance Repair → Water Purifier Service", icon: "💧" },
  chimney: { label: "Chimney cleaning / repair", path: "Cleaning → Kitchen Cleaning, or Appliance Repair → Chimney", icon: "🍳" },
  geyser: { label: "Geyser service", path: "Electrician, Plumber & Carpenter → Geyser", icon: "🚿" },
  washer: { label: "Washing machine check-up", path: "AC & Appliance Repair → Washing Machine Repair", icon: "🧺" },
  fridge: { label: "Refrigerator repair", path: "AC & Appliance Repair → Refrigerator Repair", icon: "🧊" },
  bathroom: { label: "Bathroom deep cleaning", path: "Cleaning & Pest Control → Bathroom Cleaning", icon: "🚽" },
  kitchen: { label: "Kitchen deep cleaning", path: "Cleaning & Pest Control → Kitchen Cleaning", icon: "🧽" },
  fullhome: { label: "Full home deep cleaning", path: "Cleaning & Pest Control → Living & Bedroom Cleaning", icon: "🏠" },
  sofa: { label: "Sofa & carpet cleaning", path: "Cleaning & Pest Control → Living & Bedroom Cleaning", icon: "🛋️" },
  pest: { label: "Pest control", path: "Cleaning & Pest Control → Pest Control", icon: "🪳" },
  plumbing: { label: "Plumber", path: "Electrician, Plumber & Carpenter → Plumber", icon: "🔧" },
  electrical: { label: "Electrician", path: "Electrician, Plumber & Carpenter → Electrician", icon: "💡" },
  carpentry: { label: "Carpenter", path: "Electrician, Plumber & Carpenter → Carpenter", icon: "🪚" },
  waterproofing: { label: "Leak & seepage / waterproofing", path: "Painting & Upgrade → Painting & waterproofing", icon: "🧱" },
  grouting: { label: "Tile grouting & sealant", path: "Painting & Upgrade → Tile Grouting & Sealant", icon: "▦" },
  salon: { label: "Salon at home", path: "Women's Salon & Spa / Men's Salon & Massage", icon: "💇" },
  facial: { label: "Facial & cleanup", path: "Women's Salon & Spa → Facial & cleanup", icon: "💆‍♀️" },
  waxing: { label: "Waxing & threading", path: "Women's Salon & Spa → Waxing", icon: "✨" },
  haircut_m: { label: "Men's haircut & beard", path: "Men's Salon & Massage → Haircut & beard", icon: "💈" },
  massage: { label: "Massage at home", path: "Men's Salon & Massage → Massage, or Women's Spa → Massage", icon: "💆" },
  spa: { label: "Spa & body therapy", path: "Women's Salon & Spa → Spa", icon: "🧖‍♀️" },
  other: { label: "Other home service", path: "Search in the app", icon: "🏡" },
};

export const ITEMS = [
  { key: "ac", label: "Air conditioner", ask: "ACs at home", every: 6, service: "ac" },
  { key: "ro", label: "Water purifier (RO)", ask: "Water purifier (RO)", every: 6, service: "ro" },
  { key: "chimney", label: "Kitchen chimney", ask: "Kitchen chimney", every: 6, service: "chimney" },
  { key: "geyser", label: "Geyser", ask: "Geyser", every: 12, service: "geyser" },
  { key: "washer", label: "Washing machine", ask: "Washing machine", every: 12, service: "washer" },
  { key: "bathroom", label: "Bathroom deep clean", ask: "Bathroom deep clean", every: 4, service: "bathroom", always: true },
  { key: "kitchen", label: "Kitchen deep clean", ask: "Kitchen deep clean", every: 6, service: "kitchen", always: true },
  { key: "pest", label: "Pest control", ask: "Pest control (cockroach / general)", every: 4, service: "pest", always: true },
  { key: "fullhome", label: "Full home deep clean", ask: "Full home deep clean", every: 12, service: "fullhome", always: true },
  { key: "sofa", label: "Sofa / carpet shampoo", ask: "Sofa / carpet", every: 12, service: "sofa" },
  { key: "fridge", label: "Refrigerator", ask: "Refrigerator", every: 24, service: "fridge" },
  { key: "facial", label: "Facial / cleanup", ask: "Facial / cleanup", every: 1, service: "facial", care: true },
  { key: "waxing", label: "Waxing / threading", ask: "Waxing / threading", every: 1, service: "waxing", care: true },
  { key: "haircut_m", label: "Men's haircut", ask: "Men's haircut & beard", every: 1, service: "haircut_m", care: true },
  { key: "massage", label: "Massage", ask: "Massage", every: 1, service: "massage", care: true },
  { key: "spa", label: "Spa / body therapy", ask: "Spa / body therapy", every: 2, service: "spa", care: true },
];
export const CARE_FREQ = [
  { v: "0.5", label: "Every 2 weeks" }, { v: "1", label: "Monthly" }, { v: "2", label: "Every 2 months" }, { v: "3", label: "Every 3 months" }, { v: "0", label: "Only when I feel like it" },
];
export const CARE_LAST = [
  { v: "", label: "Not sure" }, { v: "0", label: "This month" }, { v: "1", label: "~1 month ago" }, { v: "2", label: "~2 months ago" }, { v: "4", label: "3+ months ago" },
];

export const BRANDS = {
  ac: ["Voltas", "LG", "Daikin", "Samsung", "Blue Star", "Lloyd", "Hitachi", "Panasonic", "Carrier", "Whirlpool"],
  ro: ["Kent", "Aquaguard", "Livpure", "Pureit", "AO Smith", "Havells"],
  chimney: ["Elica", "Faber", "Hindware", "Glen", "Kaff", "Sunflame"],
  geyser: ["Racold", "AO Smith", "Bajaj", "Havells", "V-Guard", "Crompton"],
  washer: ["LG", "Samsung", "Whirlpool", "IFB", "Bosch", "Godrej"],
  fridge: ["LG", "Samsung", "Whirlpool", "Godrej", "Haier"],
};
export const APPLIANCES = Object.keys(BRANDS);
export const YEARS = (() => { const y = new Date().getFullYear(); const a = [{ v: "", label: "Don't know" }]; for (let i = y; i >= 2010; i--) a.push({ v: String(i), label: String(i) }); a.push({ v: "2009", label: "Before 2010" }); return a; })();

export const LAST = [
  { v: "", label: "Not sure" },
  { v: "1", label: "< 3 months ago" },
  { v: "4", label: "3–6 months ago" },
  { v: "9", label: "6–12 months ago" },
  { v: "15", label: "Over a year ago" },
  { v: "99", label: "Never" },
];

const MONTH = (d) => d.getMonth() + 1;

export function buildPlan(home, now = new Date()) {
  const m = MONTH(now);
  const city = home?.city || "Other";
  const out = [];
  for (const it of ITEMS) {
    const rec = home?.items?.[it.key];
    if (it.always ? rec?.has === false : !rec?.has) continue;
    let every = it.every;
    const why = [];
    if (it.key === "ro" && HARD_WATER.includes(city)) { every = 4; why.push(`${city} water is hard / high-TDS, so filters clog faster`); }
    if (it.key === "geyser" && HARD_WATER.includes(city)) { every = 9; why.push("hard water scales the heating element"); }
    if (it.key === "pest" && HUMID.includes(city)) { every = 3; why.push("humid climate brings pests back sooner"); }
    if (it.key === "sofa" && home?.pets) { every = 6; why.push("pets at home"); }
    if (it.key === "chimney" && home?.cooking === "daily") { every = 4; why.push("daily Indian cooking"); }
    if (it.key === "ac" && ["Chennai", "Mumbai", "Hyderabad", "Kolkata"].includes(city)) { every = 4; why.push("long cooling season"); }

    if (it.care) {
      const freq = rec?.freq === undefined || rec?.freq === "" ? it.every : Number(rec.freq);
      const ago = rec?.last === "" || rec?.last == null ? null : Number(rec.last);
      const fl = (CARE_FREQ.find((f) => Number(f.v) === freq) || { label: `every ${freq} months` }).label.toLowerCase();
      let status, reason, when;
      if (freq === 0) { status = "notdue"; reason = "You said you book this only when you feel like it, so no reminders."; when = "Your call"; }
      else if (ago === null) { status = "watch"; reason = `You usually go ${fl}. Tell us when you last booked and we'll time it.`; when = "Set last visit"; }
      else if (ago >= freq) { status = "due"; reason = `You usually go ${fl}; your last one was ${ago === 0 ? "this month" : `about ${ago} month${ago > 1 ? "s" : ""} ago`}.`; when = "This week"; }
      else { status = ago + 0.5 >= freq ? "watch" : "notdue"; reason = `You usually go ${fl}; last one was ${ago === 0 ? "this month" : `about ${ago} month ago`}.`; when = `In ~${Math.max(1, Math.round((freq - ago) * 4))} wk`; }
      if ([10, 11].includes(MONTH(now)) && status !== "notdue") reason += " Festive season: weekend slots fill up early.";
      out.push({ key: it.key, label: it.label, service: it.service, status, reason, when, diy: DIY[it.key] || "", every: freq, care: true, meta: "Self-care", brand: "", year: "", warranty: "" });
      continue;
    }
    const yr = Number(rec?.year) || 0;
    const age = yr ? now.getFullYear() - yr : null;
    const brand = rec?.brand || "";
    if (age !== null) {
      if (it.key === "ac" && age >= 8) why.push(`older unit (${yr}): ask for a gas and coil check`);
      if (it.key === "ro" && age >= 3) why.push(`${age} years old: the RO membrane usually needs changing every 2–3 years`);
      if (it.key === "geyser" && age >= 6) { every = Math.min(every, 6); why.push(`${age}-year-old geyser: check the anode rod and scaling`); }
      if (it.key === "washer" && age >= 8) why.push("older machine: check hoses and drum bearing");
      if (it.key === "chimney" && age >= 5) why.push("older chimney: the motor and filters wear faster");
    }
    const warranty = age !== null && age <= 1 && APPLIANCES.includes(it.key)
      ? `Bought in ${yr}: likely still under ${brand || "the brand's"} warranty. For a repair, contact ${brand || "the brand"} first; routine cleaning isn't usually covered.` : "";
    const meta = [brand, yr ? (yr === 2009 ? "bought before 2010" : `bought ${yr}${age ? ` · ${age} yr old` : ""}`) : ""].filter(Boolean).join(" · ");
    const since = rec?.last === "" || rec?.last == null ? null : Number(rec.last);
    let status, reason, when;
    if (since === null) {
      status = "watch"; reason = `You weren't sure when this was last done. Typical gap: every ${every} months.`; when = "Check soon";
    } else if (since >= 99) {
      status = since >= every ? "due" : "watch"; reason = "Never done in this home."; when = "Now";
    } else if (since >= every) {
      status = "due"; reason = `Last done about ${since} months ago; recommended every ${every} months.`; when = "Now";
    } else if (since >= every - 2) {
      status = "watch"; reason = `Last done about ${since} months ago; due in ~${Math.max(1, every - since)} month(s).`; when = `In ~${Math.max(1, every - since)} mo`;
    } else {
      status = "notdue"; reason = `Done ~${since} month(s) ago. Next around ${every - since} months from now.`; when = `In ~${every - since} mo`;
    }

    if (it.key === "ac" && [2, 3, 4].includes(m) && status !== "due" && (since === null || since >= 3)) {
      status = "due"; reason = "Summer is coming: slots fill up fast in April–May, and service before the first heat avoids a breakdown."; when = "Before summer";
    }
    if (it.key === "ac" && [11, 12, 1].includes(m) && status === "due" && since !== null && since < 12) {
      status = "watch"; reason = "Overdue, but you're not using it in winter. Book in Feb–Mar, before the heat."; when = "Feb–Mar";
    }
    if (it.key === "pest" && [8, 9, 10].includes(m) && status === "notdue") { status = "watch"; reason = "Post-monsoon is peak cockroach and mosquito season; keep an eye out."; }
    if (it.key === "fullhome" && [9, 10].includes(m) && status !== "notdue") { reason = "Diwali is close; deep-clean slots get booked 2–3 weeks ahead."; when = "Before Diwali"; }
    if (it.key === "geyser" && [10, 11].includes(m) && status === "watch") { status = "due"; reason = "Winter is coming: service the geyser before daily use starts."; when = "Before winter"; }

    const diy = DIY[it.key];
    out.push({ key: it.key, label: it.label, service: it.service, status, reason: [reason, ...why.map((w) => `(${w})`)].join(" "), when, diy, every, brand, year: yr || "", meta, warranty });
  }
  const rank = { due: 0, watch: 1, notdue: 2 };
  return out.sort((a, b) => rank[a.status] - rank[b.status]);
}

export const DIY = {
  ac: "Between services: wash the indoor filter every 2–3 weeks in summer.",
  ro: "If water tastes off or flow drops, it's usually the filter, not the machine.",
  chimney: "Wash the baffle filters in hot soapy water once a month.",
  geyser: "Run it on a timer; keep the thermostat at 50–55°C.",
  washer: "Run an empty hot cycle with a cup of vinegar monthly.",
  bathroom: "A weekly scrub keeps hard-water crust from building up.",
  kitchen: "Wipe tiles behind the stove weekly to stop grease from setting.",
  pest: "Seal gaps under the sink and don't leave food out overnight.",
  fullhome: "Your house help covers daily cleaning; this is the once-a-year reset.",
  sofa: "Vacuum weekly; blot spills, never rub.",
  facial: "Between visits: gentle cleanser and sunscreen daily does most of the work.",
  haircut_m: "A beard trim at home stretches the gap between visits.",
  fridge: "Clean the back coil and door seal every few months; keep 10 cm gap behind it.",
};

const ITEM_WORDS = [["ac", /\bacs?\b|air ?con/i], ["ro", /\bro\b|purifier|water filter/i], ["chimney", /chimney/i], ["geyser", /geyser|water heater/i],
  ["washer", /washing machine|\bwasher\b/i], ["fridge", /fridge|refrigerator/i], ["bathroom", /bathroom|toilet/i], ["kitchen", /kitchen/i],
  ["pest", /pest|cockroach|termite/i], ["fullhome", /full home|whole (house|home)|deep clean/i], ["sofa", /sofa|carpet/i], ["facial", /facial|clean-?up/i],
  ["waxing", /wax|threading/i], ["haircut_m", /haircut|hair cut|beard/i], ["massage", /massage/i], ["spa", /\bspa\b/i]];
export const findItem = (t) => ITEM_WORDS.find(([, re]) => re.test(t))?.[0] || "";
const NUM = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, ek: 1, do: 2, teen: 3, char: 4, paanch: 5, chhe: 6 };
export function parseAgo(t) {
  if (/\b(today|yesterday|this week|last week|just now|aaj|kal)\b/i.test(t)) return 0;
  if (/\b(last|pichhle) month\b/i.test(t)) return 1;
  if (/\b(last|pichhle) year\b|\bpichhle saal\b/i.test(t)) return 12;
  const m = t.match(/\b(\d+(?:\.\d+)?|a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|ek|do|teen|char|paanch|chhe)\s*(day|week|month|mahine|mahina|year|yr|saal|mo)s?\b/i);
  if (!m) return null;
  const n = isNaN(+m[1]) ? NUM[m[1].toLowerCase()] : +m[1]; const u = m[2].toLowerCase();
  return /^(y|saal)/.test(u) ? Math.round(n * 12) : /^(mo|mah)/.test(u) ? Math.round(n) : 0;
}
const parseYear = (t) => { const m = t.match(/\b(bought|purchased|installed|got (it|this|my)|new|since|from|in)\b[^.]*?\b(20[0-2]\d|19\d\d)\b/i); return m ? m[3] : ""; };
const parseBrand = (t, item) => (BRANDS[item] || []).find((b) => new RegExp(`\\b${b.replace(/ /g, "\\s*")}\\b`, "i").test(t)) || "";

export function applyUpdate(home, u) {
  const b = home && home.items ? JSON.parse(JSON.stringify(home)) : { city: home?.city || "Delhi", size: "2 BHK", items: {} };
  const cur = b.items[u.item] || {};
  b.items[u.item] = { ...cur, has: true, ...(u.last !== null && u.last !== undefined && u.last !== "" ? { last: String(u.last) } : {}), ...(u.brand ? { brand: u.brand } : {}), ...(u.year ? { year: String(u.year) } : {}) };
  return b;
}
export function updateReply(home, u) {
  const it = ITEMS.find((i) => i.key === u.item); if (!it) return "Updated your home record.";
  const after = applyUpdate(home, u); const p = buildPlan(after).find((x) => x.key === u.item);
  const bits = [];
  if (u.last !== null && u.last !== undefined && u.last !== "") bits.push(Number(u.last) === 0 ? "done recently" : `last ${it.care ? "booked" : "serviced"} ~${Number(u.last) >= 12 && Number(u.last) % 12 === 0 ? `${Number(u.last) / 12} year${Number(u.last) > 12 ? "s" : ""}` : `${u.last} month${Number(u.last) > 1 ? "s" : ""}`} ago`);
  if (u.brand) bits.push(u.brand); if (u.year) bits.push(`bought ${u.year}`);
  const isNew = !home?.items?.[u.item]?.has;
  const head = `Got it, I've ${isNew ? "added" : "updated"} your ${it.label}${bits.length ? ` (${bits.join(", ")})` : ""}${isNew ? " to your home record" : ""}.`;
  if (!p) return head;
  const ans = p.status === "due" ? `Yes, it's due now. ${p.reason}` : p.status === "watch" ? `Not yet, but keep an eye on it. ${p.reason}` : `No, you don't need it yet. ${p.reason}`;
  return `${head} ${ans}${p.warranty ? " " + p.warranty : ""}`;
}

const RULES = [
  { re: /\bgas\b.*\b(smell|leak)|\b(smell|leak)\w*\b.*\bgas\b|\blpg\b|cylinder.*(leak|smell)/i, s: "gas", urg: "now", issue: "Possible gas leak", diy: "Turn off the cylinder regulator, open doors and windows, and don't touch switches or light a flame.", safety: "Call your gas agency's emergency line now. This is not a job for a home-services app.", pro: "your gas agency's emergency line" },
  { re: /spark|burn(ing)? smell|smoke|shock|mcb|tripp|short circuit|buzz|(switch|socket|board|plug|wire)\w*.*\b(hot|warm|melt)|(hot|warm|melt)\w*.*\b(switch|socket|board|plug|wire)/i, s: "electrical", urg: "now", issue: "Possible electrical fault", diy: "Switch off the MCB for that circuit and don't touch the point.", safety: "Electrical faults can cause fires. Don't fix it yourself." },
  { re: /\bacs?\b|air ?con|not cooling|cooling/i, s: "ac", urg: "this_week", issue: "AC needs a check (cooling or water drip)", diy: "If water drips inside, the drain pipe is likely blocked: switch it off and keep a bucket under it. If it isn't cooling, clean the indoor filter first." },
  { re: /leak|drip|tap|flush|drain|clog|block|pipe|commode|sink/i, s: "plumbing", urg: "this_week", issue: "Plumbing leak or blockage", diy: "Close the valve under that fixture to stop water loss; for a slow drain, try hot water + baking soda first." },
  { re: /fridge|refrigerator|freezer/i, s: "fridge", urg: "this_week", issue: "Refrigerator problem", diy: "Check the door seal and leave 10 cm behind the fridge for airflow." },
  { re: /washing|washer|drum|spin/i, s: "washer", urg: "this_week", issue: "Washing machine problem", diy: "Clean the drain filter (bottom front panel) — the most common cause of not draining." },
  { re: /geyser|hot water|heater/i, s: "geyser", urg: "this_week", issue: "Geyser not heating / leaking", diy: "Check the switch and thermostat; if it's leaking, switch it off at the mains." },
  { re: /\bro\b|purifier|tds|water tast/i, s: "ro", urg: "this_week", issue: "Water purifier needs service", diy: "If the taste changed, the filter is likely due; use boiled water till then." },
  { re: /chimney|exhaust/i, s: "chimney", urg: "can_wait", issue: "Chimney not pulling smoke", diy: "Wash the baffle filters; most suction loss is grease." },
  { re: /cockroach|\bants?\b|termite|bed ?bug|\brats?\b|mice|lizard|pest|mosquito/i, s: "pest", urg: "this_week", issue: "Pest problem", diy: "Remove food and water sources overnight; gel bait works for a few cockroaches." },
  { re: /seepage|damp|moist|wall (is )?wet|paint (peel|flak)/i, s: "waterproofing", urg: "can_wait", issue: "Seepage / damp wall", diy: "Mark the patch edge with pencil; if it grows in a week, the source is active." },
  { re: /grout|tile|black lines/i, s: "grouting", urg: "can_wait", issue: "Tile grout worn or stained", diy: "A paste of baking soda and vinegar lifts light stains." },
  { re: /hinge|door|cabinet|drawer|wardrobe|drill|curtain|bed|lock/i, s: "carpentry", urg: "can_wait", issue: "Carpentry fix", diy: "Tighten loose hinge screws first; it fixes most sagging doors." },
  { re: /sofa|carpet|mattress|stain/i, s: "sofa", urg: "can_wait", issue: "Upholstery needs cleaning", diy: "Blot fresh spills; a mild soap solution works on most fabrics." },
  { re: /bathroom|toilet|shower|hard water|crust/i, s: "bathroom", urg: "can_wait", issue: "Bathroom needs a deep clean", diy: "Vinegar on a cloth, left for 15 minutes, softens hard-water crust." },
  { re: /kitchen|grease|oil/i, s: "kitchen", urg: "can_wait", issue: "Kitchen grease build-up", diy: "Hot water with dish soap and baking soda cuts fresh grease." },
  { re: /fan|switch|light|bulb|socket|wiring|inverter/i, s: "electrical", urg: "this_week", issue: "Electrical fix", diy: "Check the MCB and try a known-good bulb before calling someone." },
  { re: /facial|cleanup|clean-up/i, s: "facial", urg: "can_wait", issue: "Facial / cleanup", diy: "" },
  { re: /wax|threading/i, s: "waxing", urg: "can_wait", issue: "Waxing / threading", diy: "" },
  { re: /haircut|hair cut|beard|shave/i, s: "haircut_m", urg: "can_wait", issue: "Haircut & grooming", diy: "" },
  { re: /massage|back pain|body ache|stiff/i, s: "massage", urg: "can_wait", issue: "Massage at home", diy: "" },
  { re: /\bspa\b|body therapy|scrub/i, s: "spa", urg: "can_wait", issue: "Spa at home", diy: "" },
  { re: /salon/i, s: "salon", urg: "can_wait", issue: "Salon at home", diy: "" },
];

export const bookNote = (text, item) => {
  if (!/\b(book|schedule|appointment|send someone|call (a|someone)|bula)/i.test(text || "")) return "";
  const it = ITEMS.find((i) => i.key === item); const svc = SERVICES[it?.service || item];
  return svc ? ` I can't book for you, but in the UC app open ${svc.path}.` : " I can't book for you; search the service in the UC app.";
};
export function ruleAgent(text, home, history = []) {
  const t = (text || "").toLowerCase();
  const afterJob = /(came|visited|serviced|repaired|fixed|done|cleaned|installed)\b.*|\b(technician|pro|professional|didi|bhaiya|uncle)\b/i.test(t) &&
    /\b(today|yesterday|came|visited|done|did)\b/i.test(t);
  const lastItem = [...history].reverse().map((h) => findItem(h.text || "")).find(Boolean) || "";
  const item = findItem(t) || (/\b(it|this|that|its|iska|isko|wo)\b/i.test(t) ? lastItem : ""); const ago = parseAgo(t); const year = parseYear(text || ""); const brand = item ? parseBrand(text || "", item) : "";
  const told = /(service|clean|done|repair|check|chang|replac|fill|install|bought|purchas|got|book|went|had|was|were|did|last)/i.test(t);
  const addIt = /\b(add|track|save|remember)\b/i.test(t);
  const proName = ((text || "").match(/\b(?:save|remember|add)\s+([A-Z][a-z]+)/) || [])[1] || "";
  if (/\b(save|remember)\b/i.test(t) && (proName || /\b(didi|bhaiya|uncle|aunty|ji)\b/i.test(t)) && !/\bmy (ac|ro|chimney|geyser|fridge)\b/i.test(t)) {
    const r = RULES.find((x) => x.re.test(t)); const it = ITEMS.find((i) => i.key === item);
    const svc = it?.service || r?.s || "";
    return { tool: "save_pro", reply: `Saved ${proName || "them"} to My Pros${svc && SERVICES[svc] ? ` for ${SERVICES[svc].label.toLowerCase()}` : ""}. Next time it's due, rebook them from your past bookings in the UC app.`,
      pro: { name: proName || "Saved pro", service: svc, note: (text || "").slice(0, 80) }, source: "rules" };
  }
  if (item && !afterJob && ((ago !== null && told) || year || brand || addIt)) {
    const u = { item, last: ago, brand, year };
    return { tool: "update_item", reply: updateReply(home, u) + bookNote(text, item), update: u, source: "rules" };
  }
  const needQ = /\b(do i need|should i|is it time|time for|when (should|do|will) i|is my|is it due|due)\b/i.test(t);
  if (needQ && item && !afterJob) {
    const p = buildPlan(home).find((x) => x.key === item);
    const it = ITEMS.find((i) => i.key === item);
    if (!p) return { tool: "plan", reply: `You haven't added your ${it.label} yet. Tell me when it was last ${it.care ? "booked" : "serviced"} (e.g. "${it.care ? `${it.label} was last month` : `${it.label} serviced 8 months ago`}") and I'll work out when it's due.`, source: "rules" };
    return { tool: "plan", reply: p.status === "due" ? `Yes, your ${p.label.toLowerCase()} is due. ${p.reason}` : p.status === "watch" ? `Not yet. Keep an eye on it: ${p.reason}` : `No, you don't need it now. ${p.reason}`, source: "rules" };
  }
  if (needQ && !afterJob) {
    const plan = buildPlan(home);
    const r = RULES.find((x) => x.re.test(t));
    const p = r && plan.find((x) => x.service === r.s);
    if (p) return { tool: "plan", reply: p.status === "due" ? `Yes — ${p.label} is due. ${p.reason}` : p.status === "watch" ? `Not yet — keep an eye on it. ${p.reason}` : `No, you don't need it now. ${p.reason}`, source: "rules" };
  }
  if ((needQ || /\b(plan|due|next|remind|what should i|upcoming|this month)\b/i.test(t)) && !afterJob) {
    const pl = buildPlan(home); const due = pl.filter((p) => p.status === "due").map((p) => p.label); const watch = pl.filter((p) => p.status === "watch").map((p) => p.label);
    if (!pl.length) return { tool: "plan", reply: "Your home record is empty. Tap “Edit my home” on Home, or just tell me, e.g. “AC serviced 8 months ago”.", source: "rules" };
    return { tool: "plan", reply: `${due.length ? `Due now: ${due.join(", ")}.` : "Nothing is due right now."}${watch.length ? ` Keep an eye on: ${watch.join(", ")}.` : ""} Everything else can wait.`, source: "rules" };
  }
  const hit = RULES.find((r) => r.re.test(t));
  if (afterJob && hit) {
    const name = (text.match(/\b([A-Z][a-z]+)\b(?= (came|did|fixed|serviced|visited|bhaiya|didi|ji))/) || [])[1] || "";
    const it = ITEMS.find((i) => i.service === hit.s);
    return { tool: "after_job", reply: `Saved to your home record${name ? `, and ${name} to My Pros` : ""}. Note the date: if the same problem comes back, raise it from your booking in the app.`,
      after_job: { service: hit.s, item: it?.key || "", pro_name: name, warranty_days: 0, next_due_months: it?.every || 0, watch: hit.diy ? [hit.diy] : [] }, source: "rules" };
  }
  if (hit && hit.urg === "now") return { tool: "diagnose", reply: `${hit.issue}. Treat this as urgent. ${hit.diy} ${hit.safety || ""} ${hit.pro ? "" : `Call a professional: in the UC app open ${SERVICES[hit.s]?.path || "the right category"}.`}`.replace(/\s+/g, " ").trim(),
    diagnosis: { issue: hit.issue, service: hit.s, urgency: "now", diy: hit.diy, safety: hit.safety || "", uc_covers: !hit.pro }, source: "rules" };
  if (hit) return { tool: "diagnose", reply: `${hit.issue}. ${hit.urg === "this_week" ? "Worth fixing this week." : "This can wait — no rush."}`,
    diagnosis: { issue: hit.issue, service: hit.s, urgency: hit.urg, diy: hit.diy, safety: hit.safety || "", uc_covers: true }, source: "rules" };
  return { tool: "smalltalk", reply: "Tell me what's happening at home (e.g. \"AC is dripping water inside\"), or what a professional just did, and I'll take it from there.", source: "rules" };
}
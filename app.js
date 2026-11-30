const root = document.getElementById('app');

// --------------------------------------------------------------------- languages
// Customer-facing text can be shown in English, Yoruba, Hausa or Igbo. Text is looked up by its
// English wording ({a} marks a changing part), so pages keep working in English if a line is missing.
// DRAFT TRANSLATIONS: have native speakers review them before real customers use them.
const LANGS = { en: 'English', yo: 'Yorùbá', ha: 'Hausa', ig: 'Igbo' };
const TRANSLATED_PAGE = !['/staff', '/admin'].includes(location.pathname);
let LANG = 'en';
try {
  const asked = new URLSearchParams(location.search).get('lang');
  if (asked && LANGS[asked]) localStorage.setItem('ql.lang', asked);
  const saved = localStorage.getItem('ql.lang');
  if (TRANSLATED_PAGE && saved && LANGS[saved]) LANG = saved;
} catch { /* storage unavailable: stay in English */ }
document.documentElement.lang = LANG;

const WORDS = [
  // [English, Yoruba, Hausa, Igbo]
  ["No organization selected.", "Ẹ kò yan ilé-iṣẹ́ kankan.", "Ba a zabi wata ƙungiya ba.", "Ahọpụtaghị ụlọ ọrụ ọ bụla."],
  ["Skip the line. Join a queue or book a time.", "Ẹ má dúró lórí ìlà. Ẹ darapọ̀ mọ́ ìlà tàbí kí ẹ yan àkókò.", "Ka guji tsayuwa a layi. Shiga layi ko ka ɗauki lokaci.", "Ghara iguzo n'ahịrị. Banye n'ahịrị ma ọ bụ debe oge."],
  ["Branch", "Ẹ̀ka", "Reshe", "Alaka"],
  ["Sign in or create an account", "Wọlé tàbí ṣí àkọọ́lẹ̀", "Shiga ko buɗe asusu", "Banye ma ọ bụ mepụta akaụntụ"],
  ["Signed in as {a}. My account", "Ẹ ti wọlé bí {a}. Àkọọ́lẹ̀ mi", "An shiga a matsayin {a}. Asusuna", "Abanyela dị ka {a}. Akaụntụ m"],
  ["No services available at this branch.", "Kò sí iṣẹ́ kankan ní ẹ̀ka yìí.", "Babu wani sabis a wannan reshen.", "Enweghị ọrụ dị n'alaka a."],
  ["{n} min", "ìṣẹ́jú {n}", "minti {n}", "nkeji {n}"],
  [" · {n} waiting", " · {n} ń dúró", " · {n} suna jira", " · {n} na-eche"],
  ["Join queue now", "Darapọ̀ mọ́ ìlà báyìí", "Shiga layi yanzu", "Banye n'ahịrị ugbu a"],
  ["Book appointment", "Yan àkókò ìpàdé", "Ɗauki lokacin ganawa", "Debe oge nnọkọ"],
  ["Back", "Padà", "Koma", "Laghachi"],
  ["Try again", "Gbìyànjú lẹ́ẹ̀kan sí i", "Sake gwadawa", "Gbalịa ọzọ"],
  ["Phone number", "Nọ́ńbà fóònù", "Lambar waya", "Nọmba ekwentị"],
  ["6-digit code", "Kóòdù oní-nọ́ńbà mẹ́fà", "Lambar lamba shida", "Koodu nọmba isii"],
  ["Verification code", "Kóòdù ìmúdájú", "Lambar tabbatarwa", "Koodu nkwenye"],
  ["Verify and continue", "Jẹ́rìísí kí o tẹ̀síwájú", "Tabbatar ka ci gaba", "Kwenye ma gaa n'ihu"],
  ["Send code", "Fi kóòdù ránṣẹ́", "Aika lambar", "Zipu koodu"],
  ["Demo mode: no SMS is sent yet. Your code is {c}.", "Ipò àyẹ̀wò: a kò tíì fi SMS ránṣẹ́. Kóòdù yín ni {c}.", "Yanayin gwaji: ba a aika SMS ba tukuna. Lambar ku ita ce {c}.", "Ọnọdụ ule: ezipụbeghị SMS. Koodu gị bụ {c}."],
  ["We sent you a code by SMS.", "A ti fi kóòdù ránṣẹ́ sí yín nípasẹ̀ SMS.", "Mun aiko maka lambar ta SMS.", "Anyị zitere gị koodu site na SMS."],
  ["Confirm your phone number so we can keep your place.", "Jẹ́rìísí nọ́ńbà fóònù yín kí a lè pa ipò yín mọ́.", "Tabbatar da lambar wayarka domin mu riƙe maka matsayinka.", "Kwenye nọmba ekwentị gị ka anyị debe ọnọdụ gị."],
  ["Phone number (with country code)", "Nọ́ńbà fóònù (pẹ̀lú kóòdù orílẹ̀-èdè)", "Lambar waya (tare da lambar ƙasa)", "Nọmba ekwentị (ya na koodu mba)"],
  ["Getting your ticket…", "À ń gba tíkẹ́ẹ̀tì yín…", "Ana samo tikitinka…", "Na-enweta tiketi gị…"],
  ["Available times", "Àwọn àkókò tó wà", "Lokutan da ake da su", "Oge ndị dị"],
  ["Loading times…", "À ń gbé àwọn àkókò wọlé…", "Ana lodin lokuta…", "Na-ebufe oge…"],
  ["No times left on this day.", "Kò sí àkókò tó ṣẹ́kù lónìí.", "Babu sauran lokaci a wannan rana.", "Enweghị oge fọdụrụ n'ụbọchị a."],
  ["Book {a} on {b}?", "Ṣé ẹ fẹ́ yan {a} ní {b}?", "Ka ɗauki {a} a {b}?", "Debe {a} na {b}?"],
  ["Book: {a}", "Yan àkókò: {a}", "Ɗauki lokaci: {a}", "Debe oge: {a}"],
  ["Bring: {a}", "Ẹ mú wá: {a}", "Zo da: {a}", "Weta: {a}"],
  ["Date", "Ọjọ́", "Kwanan wata", "Ụbọchị"],
  ["You are #{n} in line", "Ipò yín lórí ìlà ni #{n}", "Kai ne na #{n} a layi", "Ị bụ #{n} n'ahịrị"],
  ["{n} person ahead · about {m} min", "Ènìyàn {n} wà níwájú yín · ní ìwọ̀n ìṣẹ́jú {m}", "Mutum {n} a gabanka · kusan minti {m}", "Mmadụ {n} dị n'ihu gị · ihe dị ka nkeji {m}"],
  ["{n} people ahead · about {m} min", "Ènìyàn {n} wà níwájú yín · ní ìwọ̀n ìṣẹ́jú {m}", "Mutane {n} a gabanka · kusan minti {m}", "Mmadụ {n} dị n'ihu gị · ihe dị ka nkeji {m}"],
  ["We'll update this page automatically. Keep it open.", "Ojú ewé yìí yóò máa ṣe àtúnṣe fúnra rẹ̀. Ẹ jẹ́ kó ṣí.", "Wannan shafin zai sabunta kansa. Ka bar shi a buɗe.", "Ibe a ga-emelite onwe ya. Debe ya mepere."],
  ["Go to {a} now", "Ẹ lọ sí {a} báyìí", "Je zuwa {a} yanzu", "Gaa na {a} ugbu a"],
  ["It is your turn. Show this ticket number.", "Ó ti tó ìgbà yín. Ẹ fi nọ́ńbà tíkẹ́ẹ̀tì yìí hàn.", "Lokacinka ne. Nuna wannan lambar tikiti.", "Oge gị eruola. Gosi nọmba tiketi a."],
  ["Being served at {a}", "À ń ṣe iṣẹ́ fún yín ní {a}", "Ana yi maka hidima a {a}", "Ana-eje gị ozi na {a}"],
  ["All done", "Ó ti parí", "An gama", "Emechala"],
  ["Thank you for visiting.", "A dúpẹ́ fún ìbẹ̀wò yín.", "Na gode da ziyararka.", "Daalụ maka ọbịbịa gị."],
  ["Ticket expired", "Tíkẹ́ẹ̀tì ti parí", "Tikitin ya ƙare", "Tiketi agwụla"],
  ["You were called but did not arrive. Please join the queue again.", "A pè yín ṣùgbọ́n ẹ kò dé. Ẹ jọ̀wọ́ ẹ tún darapọ̀ mọ́ ìlà.", "An kira ka amma ba ka zo ba. Da fatan ka sake shiga layi.", "Akpọrọ gị mana ị bịaghị. Biko banye n'ahịrị ọzọ."],
  ["Ticket cancelled", "A ti fagilé tíkẹ́ẹ̀tì", "An soke tikitin", "E kagburu tiketi"],
  ["Ticket closed", "A ti ti tíkẹ́ẹ̀tì", "An rufe tikitin", "Emechiri tiketi"],
  ["Ticket {n}", "Tíkẹ́ẹ̀tì {n}", "Tikiti {n}", "Tiketi {n}"],
  ["You're almost up. Please head to the branch now.", "Ó ti fẹ́rẹ̀ tó ìgbà yín. Ẹ jọ̀wọ́ ẹ lọ sí ẹ̀ka báyìí.", "Lokacinka ya kusa. Da fatan ka tafi reshe yanzu.", "Oge gị na-abịa nso. Biko gaa na alaka ugbu a."],
  ["QR code for this ticket", "Kóòdù QR fún tíkẹ́ẹ̀tì yìí", "Lambar QR ta wannan tikitin", "Koodu QR maka tiketi a"],
  ["Leave the queue", "Jáde kúrò lórí ìlà", "Bar layi", "Hapụ ahịrị"],
  ["Leave the queue? You will lose your place.", "Ṣé ẹ fẹ́ jáde kúrò lórí ìlà? Ẹ máa pàdánù ipò yín.", "Ka bar layi? Za ka rasa matsayinka.", "Hapụ ahịrị? Ị ga-efu ọnọdụ gị."],
  ["Confirmed", "A ti fìdí rẹ̀ múlẹ̀", "An tabbatar", "Akwadoro"],
  ["Checked in", "Ti wọlé", "An yi rajista", "Abanyela"],
  ["Completed", "Ti parí", "An kammala", "Emechara"],
  ["Cancelled", "A ti fagilé", "An soke", "E kagburu"],
  ["Missed", "Ti kọjá", "An rasa", "Efuola"],
  ["Upcoming", "Tó ń bọ̀", "Mai zuwa", "Na-abịa"],
  ["Called", "A ti pè", "An kira", "Akpọrọ"],
  ["Moved", "A ti gbé lọ", "An mayar", "Etinyela n'ebe ọzọ"],
  ["Waiting", "Ń dúró", "Ana jira", "Na-eche"],
  ["Status: {a}", "Ipò: {a}", "Matsayi: {a}", "Ọnọdụ: {a}"],
  ["Arrive 10 minutes early. Check in below once you are close.", "Ẹ dé ní ìṣẹ́jú mẹ́wàá ṣáájú. Ẹ forúkọ sílẹ̀ nísàlẹ̀ nígbà tí ẹ bá súnmọ́.", "Ka isa minti 10 da wuri. Ka yi rajista a ƙasa idan ka kusa.", "Bịa nkeji iri tupu oge. Banye n'okpuru mgbe ị nọ nso."],
  ["Bring with you", "Ẹ mú àwọn wọ̀nyí lọ́wọ́", "Ka zo da waɗannan", "Wetara ihe ndị a"],
  ["Track my place in line", "Tọpa ipò mi lórí ìlà", "Bi matsayina a layi", "Soro ọnọdụ m n'ahịrị"],
  ["I'm here: check in", "Mo ti dé: forúkọ sílẹ̀", "Ina nan: yi rajista", "Anọ m ebe a: banye"],
  ["Cancel appointment", "Fagilé ìpàdé", "Soke ganawa", "Kagbuo nnọkọ"],
  ["QR code for this appointment", "Kóòdù QR fún ìpàdé yìí", "Lambar QR ta wannan ganawa", "Koodu QR maka nnọkọ a"],
  ["Cancel this appointment?", "Ṣé ẹ fẹ́ fagilé ìpàdé yìí?", "Ka soke wannan ganawar?", "Kagbuo nnọkọ a?"],
  ["Now serving", "À ń ṣe iṣẹ́ fún báyìí", "Ana yi wa yanzu", "Ana-eje ozi ugbu a"],
  ["Please come to the counter", "Ẹ jọ̀wọ́ ẹ wá sí ibi iṣẹ́", "Don Allah zo wurin hidima", "Biko bịa n'ebe ọrụ"],
  ["Being served", "À ń ṣe iṣẹ́ fún un", "Ana yi masa hidima", "Ana-eje ya ozi"],
  ["Tap a service to get your queue number.", "Tẹ iṣẹ́ kan láti gba nọ́ńbà ìlà yín.", "Danna sabis don samun lambar layi.", "Pịa ọrụ iji nweta nọmba ahịrị gị."],
  ["No walk-in services are available here.", "Kò sí iṣẹ́ àìní-ìpàdé níbí.", "Babu sabis na shiga kai tsaye a nan.", "Enweghị ọrụ ndị na-abata n'ọnụ ụzọ ebe a."],
  ["Getting your number…", "À ń gba nọ́ńbà yín…", "Ana samo lambarka…", "Na-enweta nọmba gị…"],
  ["Please wait until your number is called.", "Ẹ jọ̀wọ́ ẹ dúró títí a ó fi pe nọ́ńbà yín.", "Da fatan ka jira har sai an kira lambarka.", "Biko chere ruo mgbe a ga-akpọ nọmba gị."],
  ["QR code to follow this ticket on your phone", "Kóòdù QR láti tọpa tíkẹ́ẹ̀tì yìí lórí fóònù yín", "Lambar QR don bin wannan tikitin a wayarka", "Koodu QR iji soro tiketi a na ekwentị gị"],
  ["Scan to follow your place in line on your phone.", "Ṣe àyẹ̀wò rẹ̀ láti tọpa ipò yín lórí ìlà lórí fóònù.", "Duba shi don bin matsayinka a layi a wayarka.", "Nyochaa ya iji soro ọnọdụ gị n'ahịrị na ekwentị gị."],
  ["Done", "Ó parí", "An gama", "Emechala"],
  ["Back to the queue", "Padà sí ìlà", "Koma zuwa layi", "Laghachi n'ahịrị"],
  // messages from the server
  ["Please verify your phone number first.", "Ẹ jọ̀wọ́ ẹ kọ́kọ́ jẹ́rìísí nọ́ńbà fóònù yín.", "Da fatan ka fara tabbatar da lambar wayarka.", "Biko buru ụzọ kwenye nọmba ekwentị gị."],
  ["Use international format, for example +2348012345678.", "Ẹ lo ọ̀nà àgbáyé, fún àpẹẹrẹ +2348012345678.", "Yi amfani da tsarin ƙasashen duniya, misali +2348012345678.", "Jiri ụdị mba ụwa, dịka +2348012345678."],
  ["That code is not valid or has expired.", "Kóòdù yẹn kò tọ̀nà tàbí ó ti parí.", "Lambar ba daidai ba ce ko ta ƙare.", "Koodu ahụ adịghị mma ma ọ bụ gwụla."],
  ["Enter the 6-digit code.", "Ẹ tẹ kóòdù oní-nọ́ńbà mẹ́fà.", "Shigar da lambar lamba shida.", "Tinye koodu nọmba isii."],
  ["Too many requests. Try again later.", "Ìbéèrè pọ̀ jù. Ẹ gbìyànjú lẹ́ẹ̀kan sí i lẹ́yìn náà.", "Buƙatu sun yi yawa. Sake gwadawa daga baya.", "Arịrịọ dị ọtụtụ. Gbalịa ọzọ n'oge ọzọ."],
  ["Too many codes requested. Try again in a few minutes.", "Ẹ ti béèrè kóòdù púpọ̀. Ẹ gbìyànjú lẹ́ẹ̀kan sí i lẹ́yìn ìṣẹ́jú díẹ̀.", "An nemi lambobi da yawa. Sake gwadawa bayan ƴan mintuna.", "Ịrịọla koodu ọtụtụ. Gbalịa ọzọ mgbe nkeji ole na ole gasịrị."],
  ["Too many attempts. Try again later.", "Ìgbìyànjú pọ̀ jù. Ẹ gbìyànjú lẹ́yìn náà.", "Yunƙuri ya yi yawa. Sake gwadawa daga baya.", "Mbọ dị ọtụtụ. Gbalịa ọzọ n'oge ọzọ."],
  ["Too many wrong codes. Request a new code.", "Kóòdù àìtọ̀ pọ̀ jù. Ẹ béèrè kóòdù tuntun.", "Lambobi marasa daidai sun yi yawa. Nemi sabuwar lambar.", "Koodu ezighi ezi dị ọtụtụ. Rịọ koodu ọhụrụ."],
  ["This branch is closed right now.", "Ẹ̀ka yìí ti tì báyìí.", "An rufe wannan reshen yanzu.", "Emechiri alaka a ugbu a."],
  ["You already have an active ticket for this service.", "Ẹ ti ní tíkẹ́ẹ̀tì tó ń ṣiṣẹ́ fún iṣẹ́ yìí.", "Kana da tikiti mai aiki na wannan sabis.", "Ị nwere tiketi na-arụ ọrụ maka ọrụ a."],
  ["This service is by appointment only.", "Iṣẹ́ yìí wà fún àwọn tó ní ìpàdé nìkan.", "Wannan sabis na ganawa ne kawai.", "Ọrụ a bụ naanị maka nnọkọ e debere."],
  ["That time is not available.", "Àkókò yẹn kò sí.", "Wannan lokacin babu shi.", "Oge ahụ adịghị."],
  ["That time was just taken. Please pick another.", "Ẹnìkan ṣẹ̀ṣẹ̀ gba àkókò yẹn. Ẹ jọ̀wọ́ ẹ yan òmíràn.", "Wani ya ɗauki wannan lokacin yanzu. Da fatan ka zaɓi wani.", "Onye ọzọ ejirila oge ahụ. Biko họrọ nke ọzọ."],
  ["You already have an appointment at that time.", "Ẹ ti ní ìpàdé ní àkókò yẹn.", "Kana da ganawa a wannan lokacin.", "Ị nwere nnọkọ n'oge ahụ."],
  ["You already have an active appointment for this service.", "Ẹ ti ní ìpàdé tó ń bọ̀ fún iṣẹ́ yìí.", "Kana da ganawa mai aiki na wannan sabis.", "Ị nwere nnọkọ na-arụ ọrụ maka ọrụ a."],
  ["It is too late to cancel this appointment online.", "Ó ti pẹ́ jù láti fagilé ìpàdé yìí lórí íntánẹ́ẹ̀tì.", "Ya yi latti a soke wannan ganawa ta intanet.", "Oge agafeela iji kagbuo nnọkọ a n'ịntanet."],
  ["Check-in opens 30 minutes before your appointment.", "Ìforúkọsílẹ̀ máa ṣí ní ìṣẹ́jú ọgbọ̀n ṣáájú ìpàdé yín.", "Rajista na buɗewa minti 30 kafin ganawarka.", "Ịbanye na-emepe nkeji iri atọ tupu nnọkọ gị."],
  ["This ticket can no longer be cancelled.", "A kò lè fagilé tíkẹ́ẹ̀tì yìí mọ́.", "Ba za a iya soke wannan tikitin ba kuma.", "Enweghị ike ikagbu tiketi a ọzọ."],
  ["This appointment can no longer be cancelled.", "A kò lè fagilé ìpàdé yìí mọ́.", "Ba za a iya soke wannan ganawar ba kuma.", "Enweghị ike ikagbu nnọkọ a ọzọ."],
  ["You are already in the queue for this service.", "Ẹ ti wà lórí ìlà fún iṣẹ́ yìí.", "Kana layi na wannan sabis.", "Ị nọ n'ahịrị maka ọrụ a."],
  ["This kiosk is not authorized.", "A kò fún kíósìkì yìí láṣẹ.", "Ba a ba wannan kiosk izini ba.", "Enyeghị kiosk a ikike."],
  ["Something went wrong. Please try again.", "Nǹkan kan ṣẹlẹ̀. Ẹ jọ̀wọ́ ẹ gbìyànjú lẹ́ẹ̀kan sí i.", "Wani abu ya faru. Da fatan ka sake gwadawa.", "Ihe ọ bụla emeghị nke ọma. Biko gbalịa ọzọ."],
  ["Not found.", "A kò rí i.", "Ba a samu ba.", "Achọtaghị ya."],
];

const EXACT = new Map();
const TEMPLATES = [];
for (const [en, yo, ha, ig] of WORDS) {
  const entry = { yo, ha, ig };
  if (!en.includes('{')) { EXACT.set(en, entry); continue; }
  const names = [];
  const pattern = en.split(/(\{\w+\})/).map((part) => {
    const m = part.match(/^\{(\w+)\}$/);
    if (m) { names.push(m[1]); return '(.+?)'; }
    return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }).join('');
  TEMPLATES.push({ re: new RegExp(`^${pattern}$`), names, entry, literal: en.replace(/\{\w+\}/g, '').length });
}
TEMPLATES.sort((x, y) => y.literal - x.literal); // most specific wording first

function tr(text) {
  if (LANG === 'en' || typeof text !== 'string') return text;
  const exact = EXACT.get(text);
  if (exact) return exact[LANG] || text;
  for (const t of TEMPLATES) {
    const m = text.match(t.re);
    if (m && t.entry[LANG]) {
      const vals = Object.fromEntries(t.names.map((n, i) => [n, tr(m[i + 1])]));
      return t.entry[LANG].replace(/\{(\w+)\}/g, (_, n) => (vals[n] == null ? '' : vals[n]));
    }
  }
  return text;
}
const ask = (message) => window.confirm(tr(message));

if (TRANSLATED_PAGE) {
  const bar = document.createElement('nav');
  bar.className = 'langbar';
  const pick = document.createElement('select');
  pick.setAttribute('aria-label', 'Language');
  for (const [code, name] of Object.entries(LANGS)) {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = name;
    opt.selected = code === LANG;
    pick.append(opt);
  }
  pick.addEventListener('change', () => {
    try { localStorage.setItem('ql.lang', pick.value); } catch { /* ignore */ }
    location.reload();
  });
  bar.append(pick);
  root.before(bar);
}


// ------------------------------------------------------------------ helpers

async function api(path, { method = 'GET', body } = {}) {
  const res = await fetch(path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'same-origin',
  });
  let json = null;
  try { json = await res.json(); } catch { /* not JSON */ }
  if (!res.ok || !json || !json.success) {
    const err = new Error((json && json.error && json.error.message) || 'Something went wrong. Please try again.');
    err.code = json && json.error && json.error.code;
    err.status = res.status;
    throw err;
  }
  return json.data;
}

// Builds DOM nodes. Text is always inserted as text, never as HTML.
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === false || v == null) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : (['placeholder', 'aria-label', 'alt', 'title'].includes(k) ? tr(String(v)) : String(v)));
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(tr(String(kid))));
  }
  return el;
}

const mount = (...nodes) => root.replaceChildren(...nodes.flat().filter((n) => n != null && n !== false));
const fmt = (iso, tz, opts) => new Date(iso).toLocaleString(LANG === 'en' ? undefined : LANG, { timeZone: tz, ...opts });
const WHEN = { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' };

const errorView = (e, retry) => h('div', { class: 'card error', role: 'alert' },
  h('p', {}, e.message || 'Something went wrong.'),
  retry && h('button', { class: 'btn', onclick: retry }, 'Try again'));

if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});

// ------------------------------------------------------------------- router

const path = location.pathname;
if (path === '/staff') staffPage();
else if (path === '/display') displayPage();
else if (path === '/kiosk') kioskPage();
else if (path === '/admin') adminPage();
else if (path === '/account') accountPage();
else if (path === '/start') startPage();
else if (path === '/platform') platformPage();
else if (path.startsWith('/t/')) ticketPage();
else if (path.startsWith('/b/')) bookingPage();
else homePage();

// ---------------------------------------------------------------- customers

async function homePage() {
  const st = { slug: null, data: null, branchId: null, token: null, me: null };

  try {
    const cfg = await api('/api/config');
    st.slug = new URLSearchParams(location.search).get('org') || cfg.defaultOrg;
    if (!st.slug) return mount(h('p', { class: 'muted' }, 'No organization selected.'));
    st.data = await api(`/api/orgs/${encodeURIComponent(st.slug)}`);
    st.branchId = st.data.branches[0] && st.data.branches[0].id;
    document.title = `${st.data.org.name} · QueueLess`;
    document.documentElement.style.setProperty('--accent', st.data.org.primaryColor);
    st.me = await api('/api/account/me').catch(() => null);
    return services();
  } catch (e) {
    return mount(errorView(e, homePage));
  }

  function services() {
    const { org, branches } = st.data;
    const branch = branches.find((b) => b.id === st.branchId);
    const list = st.data.services.filter((s) => s.branchId === st.branchId);
    mount(
      h('header', {}, h('h1', {}, org.name), h('p', { class: 'muted' }, 'Skip the line. Join a queue or book a time.')),
      branches.length > 1 && h('label', {}, 'Branch',
        h('select', { onchange: (e) => { st.branchId = e.target.value; services(); } },
          branches.map((b) => h('option', { value: b.id, selected: b.id === st.branchId }, b.name)))),
      branch && h('p', { class: 'muted' }, [branch.name, branch.address].filter(Boolean).join(' · ')),
      h('p', {}, h('a', { href: `/account?org=${encodeURIComponent(st.slug)}` }, st.me ? `Signed in as ${st.me.name}. My account` : 'Sign in or create an account')),
      list.length ? list.map(serviceCard) : h('p', { class: 'muted' }, 'No services available at this branch.'),
      !new URLSearchParams(location.search).get('org') && h('p', { class: 'muted' }, h('a', { href: '/start' }, 'Run a bank, clinic or office? Set up your own queue.')),
    );
  }

  function serviceCard(s) {
    return h('section', { class: 'card' },
      h('h2', {}, s.name),
      s.description && h('p', { class: 'muted' }, s.description),
      h('p', { class: 'meta' }, `${s.durationMinutes} min`, s.mode !== 'scheduled' && ` · ${s.waiting} waiting`),
      h('div', { class: 'row' },
        s.mode !== 'scheduled' && h('button', { class: 'btn primary', onclick: () => start(s, 'queue') }, 'Join queue now'),
        s.mode !== 'virtual' && h('button', { class: 'btn', onclick: () => start(s, 'book') }, 'Book appointment')));
  }

  function start(s, kind) {
    if (!st.token && !st.me) return verify(s, kind);
    return kind === 'queue' ? join(s) : book(s);
  }

  function back() { return h('button', { class: 'btn', onclick: services }, 'Back'); }

  function verify(s, kind) {
    const msg = h('p', { class: 'muted', role: 'status' });
    const phoneIn = h('input', {
      type: 'tel', inputmode: 'tel', autocomplete: 'tel', placeholder: '+2348012345678', 'aria-label': 'Phone number',
    });
    const codeIn = h('input', {
      type: 'text', inputmode: 'numeric', autocomplete: 'one-time-code', maxlength: '6',
      placeholder: '6-digit code', 'aria-label': 'Verification code',
    });
    const verifyBtn = h('button', { class: 'btn primary block' }, 'Verify and continue');
    const codeBox = h('div', { hidden: true }, h('label', {}, 'Verification code', codeIn), verifyBtn);
    const sendBtn = h('button', { class: 'btn primary block' }, 'Send code');

    sendBtn.addEventListener('click', async () => {
      sendBtn.disabled = true;
      msg.textContent = tr('');
      try {
        const r = await api('/api/otp/request', { method: 'POST', body: { slug: st.slug, phone: phoneIn.value } });
        codeBox.hidden = false;
        msg.textContent = tr(r.devCode
          ? `Demo mode: no SMS is sent yet. Your code is ${r.devCode}.`
          : 'We sent you a code by SMS.');
        codeIn.focus();
      } catch (e) {
        msg.textContent = tr(e.message);
      } finally {
        sendBtn.disabled = false;
      }
    });

    verifyBtn.addEventListener('click', async () => {
      verifyBtn.disabled = true;
      try {
        const r = await api('/api/otp/verify', {
          method: 'POST', body: { slug: st.slug, phone: phoneIn.value, code: codeIn.value },
        });
        st.token = r.token;
        start(s, kind);
      } catch (e) {
        msg.textContent = tr(e.message);
        verifyBtn.disabled = false;
      }
    });

    mount(
      h('h1', {}, s.name),
      h('p', { class: 'muted' }, 'Confirm your phone number so we can keep your place.'),
      h('label', {}, 'Phone number (with country code)', phoneIn),
      sendBtn,
      msg,
      codeBox,
      back(),
    );
  }

  async function join(s) {
    mount(h('p', { class: 'muted', role: 'status' }, 'Getting your ticket…'));
    try {
      const r = await api('/api/queue/join', {
        method: 'POST', body: { slug: st.slug, branchId: st.branchId, serviceId: s.id, token: st.token },
      });
      location.href = r.url;
    } catch (e) {
      if (e.code === 'PHONE_NOT_VERIFIED') { st.token = null; verify(s, 'queue'); return; }
      mount(errorView(e), back());
    }
  }

  function book(s) {
    const branch = st.data.branches.find((b) => b.id === st.branchId);
    const tz = branch.timezone;
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: tz }).format(new Date());
    const msg = h('p', { class: 'muted', role: 'status' });
    const slotsBox = h('div', { class: 'slots', role: 'group', 'aria-label': 'Available times' });
    const dateIn = h('input', { type: 'date', min: today, value: today, onchange: load });

    async function load() {
      slotsBox.replaceChildren();
      msg.textContent = tr('Loading times…');
      try {
        const r = await api(`/api/orgs/${encodeURIComponent(st.slug)}/services/${s.id}/slots?date=${dateIn.value}`);
        msg.textContent = tr(r.slots.length ? '' : 'No times left on this day.');
        slotsBox.replaceChildren(...r.slots.map((sl) => h('button', {
          class: 'btn slot', disabled: !sl.available, onclick: () => choose(sl),
        }, fmt(sl.start, tz, { hour: '2-digit', minute: '2-digit' }))));
      } catch (e) {
        msg.textContent = tr(e.message);
      }
    }

    async function choose(sl) {
      if (!ask(`Book ${s.name} on ${fmt(sl.start, tz, WHEN)}?`)) return;
      try {
        const r = await api('/api/bookings', {
          method: 'POST', body: { slug: st.slug, serviceId: s.id, start: sl.start, token: st.token },
        });
        location.href = r.url;
      } catch (e) {
        if (e.code === 'PHONE_NOT_VERIFIED') { st.token = null; verify(s, 'book'); return; }
        msg.textContent = tr(e.message);
        if (e.code === 'SLOT_FULL') load();
      }
    }

    mount(
      h('h1', {}, `Book: ${s.name}`),
      s.requiredDocuments && s.requiredDocuments.length > 0 && h('p', { class: 'muted' }, `Bring: ${s.requiredDocuments.join(', ')}`),
      h('label', {}, 'Date', dateIn),
      msg,
      slotsBox,
      back(),
    );
    load();
  }
}

async function ticketPage() {
  const id = location.pathname.split('/')[2];
  const k = new URLSearchParams(location.search).get('k') || '';
  let qr = null;
  let timer = null;
  let buzzed = false;

  async function load() {
    clearTimeout(timer);
    try {
      const t = await api(`/api/tickets/${id}?k=${encodeURIComponent(k)}${qr ? '' : '&qr=1'}`);
      if (t.nextTicketId) {
        location.replace(`/t/${t.nextTicketId}?k=${encodeURIComponent(k)}`);
        return undefined;
      }
      if (t.qr) qr = t.qr;
      render(t);
      if (['waiting', 'called', 'serving'].includes(t.status)) timer = setTimeout(load, 4000);
    } catch (e) {
      if (e.status === 404 || e.status === 400) return mount(errorView(e));
      timer = setTimeout(load, 8000);
    }
  }

  function statusView(t) {
    switch (t.status) {
      case 'waiting': return [
        h('p', { class: 'big' }, `You are #${t.position} in line`),
        h('p', { class: 'muted' }, `${t.ahead} ${t.ahead === 1 ? 'person' : 'people'} ahead · about ${t.etaMinutes} min`),
        h('p', { class: 'muted' }, "We'll update this page automatically. Keep it open."),
      ];
      case 'called': return [
        h('p', { class: 'big' }, `Go to ${t.counterName || 'the counter'} now`),
        h('p', { class: 'muted' }, 'It is your turn. Show this ticket number.'),
      ];
      case 'serving': return [h('p', { class: 'big' }, `Being served at ${t.counterName || 'the counter'}`)];
      case 'completed': return [h('p', { class: 'big' }, 'All done'), h('p', { class: 'muted' }, 'Thank you for visiting.')];
      case 'no_show': return [h('p', { class: 'big' }, 'Ticket expired'), h('p', { class: 'muted' }, 'You were called but did not arrive. Please join the queue again.')];
      case 'cancelled': return [h('p', { class: 'big' }, 'Ticket cancelled')];
      default: return [h('p', { class: 'big' }, 'Ticket closed')];
    }
  }

  function render(t) {
    if (t.almostUp && !buzzed) {
      buzzed = true;
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    }
    mount(
      h('header', {},
        h('p', { class: 'muted' }, `${t.serviceName} · ${t.branchName}`),
        h('div', { class: 'ticket-no', 'aria-label': `Ticket ${t.ticketNumber}` }, t.ticketNumber)),
      h('section', { class: 'card status', 'aria-live': 'polite' }, statusView(t)),
      t.almostUp && h('div', { class: 'banner', role: 'status' }, "You're almost up. Please head to the branch now."),
      qr && ['waiting', 'called', 'serving'].includes(t.status) && h('img', { class: 'qr', src: qr, alt: 'QR code for this ticket', width: 200, height: 200 }),
      t.status === 'waiting' && h('button', { class: 'btn danger block', onclick: cancel }, 'Leave the queue'),
      t.address && h('p', { class: 'muted' }, t.address),
    );
  }

  async function cancel() {
    if (!ask('Leave the queue? You will lose your place.')) return;
    try {
      await api(`/api/tickets/${id}/cancel`, { method: 'POST', body: { k } });
      load();
    } catch (e) {
      mount(errorView(e, load));
    }
  }

  load();
}

async function bookingPage() {
  const id = location.pathname.split('/')[2];
  const k = new URLSearchParams(location.search).get('k') || '';
  let qr = null;
  let timer = null;

  async function load() {
    clearTimeout(timer);
    try {
      const b = await api(`/api/bookings/${id}?k=${encodeURIComponent(k)}${qr ? '' : '&qr=1'}`);
      if (b.qr) qr = b.qr;
      render(b);
      if (b.status === 'confirmed') timer = setTimeout(load, 30000);
    } catch (e) {
      if (e.status === 404 || e.status === 400) return mount(errorView(e));
      timer = setTimeout(load, 30000);
    }
  }

  const LABEL = {
    confirmed: 'Confirmed', checked_in: 'Checked in', completed: 'Completed',
    cancelled: 'Cancelled', no_show: 'Missed',
  };

  function render(b) {
    mount(
      h('header', {},
        h('p', { class: 'muted' }, `${b.serviceName} · ${b.branchName}`),
        h('div', { class: 'ticket-no', 'aria-label': `Ticket ${b.ticketNumber}` }, b.ticketNumber)),
      h('section', { class: 'card status', 'aria-live': 'polite' },
        h('p', { class: 'big' }, fmt(b.start, b.timezone, WHEN)),
        h('p', { class: 'muted' }, `Status: ${LABEL[b.status] || b.status}`),
        b.status === 'confirmed' && h('p', { class: 'muted' }, 'Arrive 10 minutes early. Check in below once you are close.')),
      b.requiredDocuments && b.requiredDocuments.length > 0 && h('section', { class: 'card' },
        h('h2', {}, 'Bring with you'),
        h('ul', { class: 'list' }, b.requiredDocuments.map((d) => h('li', {}, d)))),
      b.ticketId && h('a', { class: 'btn primary block', href: `/t/${b.ticketId}?k=${encodeURIComponent(k)}` }, 'Track my place in line'),
      b.canCheckIn && h('button', { class: 'btn primary block', onclick: checkIn }, "I'm here: check in"),
      b.canCancel && h('button', { class: 'btn danger block', onclick: cancel }, 'Cancel appointment'),
      qr && ['confirmed', 'checked_in'].includes(b.status) && h('img', { class: 'qr', src: qr, alt: 'QR code for this appointment', width: 200, height: 200 }),
      b.address && h('p', { class: 'muted' }, b.address),
    );
  }

  async function checkIn() {
    try {
      const r = await api(`/api/bookings/${id}/check-in`, { method: 'POST', body: { k } });
      location.href = `/t/${r.ticketId}?k=${encodeURIComponent(k)}`;
    } catch (e) {
      mount(errorView(e, load));
    }
  }

  async function cancel() {
    if (!ask('Cancel this appointment?')) return;
    try {
      await api(`/api/bookings/${id}/cancel`, { method: 'POST', body: { k } });
      load();
    } catch (e) {
      mount(errorView(e, load));
    }
  }

  load();
}

// -------------------------------------------------------------------- staff

async function staffPage() {
  const st = { counterId: localStorage.getItem('ql.counter') || '', msg: '', last: '' };
  let timer = null;
  const pwForm = passwordForm();

  // Built once and reused, so typing is not wiped when the queue refreshes.
  function passwordForm() {
    const msg = h('p', { class: 'muted', role: 'status' });
    const current = h('input', { type: 'password', autocomplete: 'current-password' });
    const next = h('input', { type: 'password', autocomplete: 'new-password', minlength: '10' });
    const btn = h('button', { class: 'btn block', type: 'button' }, 'Change password');
    btn.addEventListener('click', async () => {
      try {
        await api('/api/staff/password', { method: 'POST', body: { current: current.value, next: next.value } });
        current.value = '';
        next.value = '';
        msg.textContent = tr('Password changed.');
      } catch (e) {
        msg.textContent = tr(e.message);
      }
    });
    return h('details', { class: 'card' },
      h('summary', {}, 'Change password'),
      h('label', {}, 'Current password', current),
      h('label', {}, 'New password (10+ characters)', next),
      btn,
      msg);
  }

  const svcName = (d, id) => (d.services.find((s) => s.id === id) || {}).name || '';

  function moveSelect(t, d) {
    const others = d.services.filter((s) => s.id !== t.serviceId);
    if (!others.length) return null;
    return h('label', {}, 'Move to another service',
      h('select', {
        onchange: (e) => {
          const v = e.target.value;
          if (v) act(`/api/staff/tickets/${t.id}/transfer`, { serviceId: v }, () => 'Customer moved.');
        },
      }, h('option', { value: '' }, 'Choose…'), others.map((s) => h('option', { value: s.id }, s.name))));
  }

  function prioritySelect(t, d) {
    if (!d.rules.length) return null;
    return h('label', {}, 'Priority',
      h('select', {
        onchange: (e) => {
          const v = e.target.value;
          if (v) act(`/api/staff/tickets/${t.id}/priority`, { ruleId: v === 'none' ? null : v }, () => 'Priority updated.');
        },
      },
      h('option', { value: '' }, t.priority > 0 ? 'Change…' : 'Add priority…'),
      d.rules.map((r) => h('option', { value: r.id }, r.name)),
      t.priority > 0 && h('option', { value: 'none' }, 'Remove priority')));
  }

  function waitingCard(t, d) {
    return h('section', { class: 'card' },
      h('div', { class: 'row between' },
        h('strong', {}, t.ticketNumber),
        h('span', { class: 'muted' }, `${svcName(d, t.serviceId)}${t.priority > 0 ? ' · priority' : ''}`)),
      prioritySelect(t, d),
      moveSelect(t, d));
  }

  async function load(force) {
    clearTimeout(timer);
    try {
      const d = await api('/api/staff/queue');
      const sig = JSON.stringify(d);
      if (force || sig !== st.last) {
        st.last = sig;
        render(d);
      }
      timer = setTimeout(load, 4000);
    } catch (e) {
      if (e.status === 401) return loginView();
      timer = setTimeout(load, 8000);
      return undefined;
    }
    return undefined;
  }

  function loginView(message) {
    const msg = h('p', { class: 'muted', role: 'alert' }, message || '');
    const email = h('input', { type: 'email', autocomplete: 'username', required: true });
    const password = h('input', { type: 'password', autocomplete: 'current-password', required: true });
    const form = h('form', {},
      h('label', {}, 'Email', email),
      h('label', {}, 'Password', password),
      h('button', { class: 'btn primary block', type: 'submit' }, 'Sign in'),
      msg);
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      try {
        await api('/api/staff/login', { method: 'POST', body: { email: email.value, password: password.value } });
        st.last = '';
        load(true);
      } catch (e) {
        msg.textContent = tr(e.message);
      }
    });
    mount(h('h1', {}, 'Staff sign in'), form);
  }

  async function act(path, body, okMsg) {
    try {
      const r = await api(path, { method: 'POST', body });
      st.msg = okMsg ? okMsg(r) : '';
    } catch (e) {
      st.msg = e.message;
    }
    load(true);
  }

  async function logout() {
    await api('/api/staff/logout', { method: 'POST' }).catch(() => {});
    clearTimeout(timer);
    loginView();
  }

  function activeCard(t, d) {
    const service = d.services.find((s) => s.id === t.serviceId);
    const counter = d.counters.find((c) => c.id === t.counterId);
    const base = `/api/staff/tickets/${t.id}`;
    return h('section', { class: 'card' },
      h('div', { class: 'ticket-no' }, t.ticketNumber),
      h('p', { class: 'muted' }, `${service ? service.name : ''} · ${counter ? counter.name : ''} · ${t.status === 'called' ? 'called' : 'serving'}`),
      h('div', { class: 'row' },
        t.status === 'called' && h('button', { class: 'btn primary', onclick: () => act(`${base}/start`) }, 'Start serving'),
        t.status === 'called' && h('button', { class: 'btn', onclick: () => act(`${base}/recall`, undefined, () => 'Recalled.') }, 'Recall'),
        t.status === 'called' && h('button', { class: 'btn danger', onclick: () => act(`${base}/skip`, undefined, () => 'Marked no-show.') }, 'No-show'),
        t.status === 'serving' && h('button', { class: 'btn primary', onclick: () => act(`${base}/complete`, undefined, () => 'Completed.') }, 'Complete')),
      moveSelect(t, d));
  }

  function render(d) {
    if (!d.counters.find((c) => c.id === st.counterId)) st.counterId = (d.counters[0] && d.counters[0].id) || '';
    const nameOf = (id) => (d.services.find((s) => s.id === id) || {}).name || '';
    mount(
      h('header', { class: 'row between' },
        h('h1', {}, d.branch.name),
        h('div', { class: 'row' },
          d.role !== 'staff' && h('a', { class: 'btn small', href: '/admin' }, 'Admin'),
          h('button', { class: 'btn small', onclick: logout }, 'Sign out'))),
      st.msg && h('div', { class: 'banner', role: 'status' }, st.msg),
      h('label', {}, 'My counter',
        h('select', {
          onchange: (e) => { st.counterId = e.target.value; localStorage.setItem('ql.counter', st.counterId); },
        }, d.counters.map((c) => h('option', { value: c.id, selected: c.id === st.counterId }, c.name)))),
      h('h2', {}, 'Call next'),
      d.services.map((s) => {
        const n = d.waiting.filter((t) => t.serviceId === s.id).length;
        return h('button', {
          class: 'btn primary block', disabled: n === 0,
          onclick: () => act('/api/staff/call-next', { serviceId: s.id, counterId: st.counterId }, (r) => `Called ${r.ticketNumber}.`),
        }, `${s.name}: ${n} waiting`);
      }),
      h('h2', {}, 'At counters now'),
      d.active.length ? d.active.map((t) => activeCard(t, d)) : h('p', { class: 'muted' }, 'No one is being served.'),
      h('h2', {}, 'Waiting'),
      d.waiting.length
        ? d.waiting.slice(0, 20).map((t) => waitingCard(t, d))
        : h('p', { class: 'muted' }, 'The queue is empty.'),
      pwForm,
    );
  }

  load(true);
}

// ---------------------------------------------------------------- TV display

async function displayPage() {
  root.classList.add('wide');
  const params = new URLSearchParams(location.search);
  let slug = null;
  let shown = false;

  async function load() {
    try {
      if (!slug) slug = params.get('org') || (await api('/api/config')).defaultOrg;
      const branch = params.get('branch') ? `?branch=${encodeURIComponent(params.get('branch'))}` : '';
      render(await api(`/api/orgs/${encodeURIComponent(slug)}/display${branch}`));
      shown = true;
    } catch (e) {
      if (!shown) mount(errorView(e));
    }
    setTimeout(load, 3000);
  }

  function render(d) {
    mount(
      h('header', { class: 'row between' },
        h('h1', {}, d.branch),
        h('p', { class: 'muted' }, new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))),
      h('h2', {}, 'Now serving'),
      h('div', { class: 'tv-grid', 'aria-live': 'polite' }, d.counters.map((c) => h('div',
        { class: `card tv-card${c.ticketNumber ? ' active' : ''}` },
        h('p', { class: 'muted' }, c.name),
        h('div', { class: 'tv-no' }, c.ticketNumber || '-'),
        c.status && h('p', { class: 'muted' }, c.status === 'called' ? 'Please come to the counter' : 'Being served')))),
      h('h2', {}, 'Waiting'),
      h('div', { class: 'row' }, d.waiting.map((w) => h('div', { class: 'card tv-wait' }, h('strong', {}, w.waiting), ` ${w.name}`))),
    );
  }

  load();
}

// -------------------------------------------------------------------- kiosk

async function kioskPage() {
  root.classList.add('wide');
  const params = new URLSearchParams(location.search);
  const key = params.get('key') || '';
  let timer = null;
  let slug;
  let data;
  let branchId;

  try {
    slug = params.get('org') || (await api('/api/config')).defaultOrg;
    data = await api(`/api/orgs/${encodeURIComponent(slug)}`);
    branchId = params.get('branch') || (data.branches[0] && data.branches[0].id);
  } catch (e) {
    return mount(errorView(e));
  }
  document.documentElement.style.setProperty('--accent', data.org.primaryColor);

  function menu() {
    clearTimeout(timer);
    const list = data.services.filter((s) => s.branchId === branchId && s.mode !== 'scheduled');
    mount(
      h('h1', {}, data.org.name),
      h('p', { class: 'muted' }, 'Tap a service to get your queue number.'),
      list.length ? list.map((s) => h('button', { class: 'btn primary block kiosk-btn', onclick: () => take(s) }, s.name))
        : h('p', { class: 'muted' }, 'No walk-in services are available here.'),
    );
  }

  async function take(s) {
    mount(h('p', { class: 'muted', role: 'status' }, 'Getting your number…'));
    try {
      const r = await api('/api/kiosk/ticket', { method: 'POST', body: { key, slug, branchId, serviceId: s.id } });
      mount(
        h('p', { class: 'muted' }, s.name),
        h('div', { class: 'ticket-no' }, r.ticketNumber),
        h('p', {}, 'Please wait until your number is called.'),
        h('img', { class: 'qr', src: r.qr, alt: 'QR code to follow this ticket on your phone', width: 200, height: 200 }),
        h('p', { class: 'muted' }, 'Scan to follow your place in line on your phone.'),
        h('button', { class: 'btn block', onclick: menu }, 'Done'),
      );
      timer = setTimeout(menu, 20000);
    } catch (e) {
      mount(errorView(e), h('button', { class: 'btn block', onclick: menu }, 'Back'));
    }
  }

  return menu();
}

// -------------------------------------------------------------------- admin

async function adminPage() {
  const st = { days: 7, branchId: '', flash: '' };
  let stats;
  let cfg;
  let staffList = [];
  const query = () => `days=${st.days}${st.branchId ? `&branch=${encodeURIComponent(st.branchId)}` : ''}`;
  const mins = (s) => (s == null ? '-' : `${Math.round((s / 60) * 10) / 10} min`);
  const pct = (a, b) => (b > 0 ? `${Math.round((a / b) * 100)}%` : '-');
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  async function load() {
    try {
      const branchQ = st.branchId ? `?branch=${encodeURIComponent(st.branchId)}` : '';
      [stats, cfg] = await Promise.all([api(`/api/admin/analytics?${query()}`), api(`/api/admin/config${branchQ}`)]);
      st.branchId = cfg.branch.id;
      staffList = cfg.role === 'org_admin' ? await api('/api/admin/staff') : [];
      render();
    } catch (e) {
      if (e.status === 401) {
        mount(h('p', {}, 'Please sign in first.'), h('a', { class: 'btn primary block', href: '/staff' }, 'Go to staff sign in'));
        return;
      }
      mount(errorView(e, load), h('a', { class: 'btn block', href: '/staff' }, 'Back to staff page'));
    }
  }

  async function save(method, path, body, okText) {
    try {
      await api(path, { method, body: { ...body, branchId: st.branchId } });
      st.flash = okText;
    } catch (e) {
      st.flash = e.message;
    }
    window.scrollTo(0, 0);
    load();
  }

  const card = (title, ...kids) => h('section', { class: 'card' }, h('h2', {}, title), ...kids);
  const stat = (label, value) => h('div', { class: 'card stat' }, h('b', {}, String(value)), label);
  const table = (head, rows) => h('div', { class: 'scroll' }, h('table', { class: 't' },
    h('thead', {}, h('tr', {}, head.map((x) => h('th', {}, x)))),
    h('tbody', {}, rows.map((r) => h('tr', {}, r.map((cell) => h('td', {}, String(cell))))))));

  function bars(values, label) {
    const max = Math.max(1, ...values);
    return h('div', { class: 'bars', role: 'img', 'aria-label': 'Bar chart' }, values.map((v, i) => {
      const bar = h('div', { class: 'bar', title: `${label(i)}: ${v}` });
      bar.style.height = `${Math.max(2, Math.round((v / max) * 100))}%`;
      return bar;
    }));
  }

  function controls() {
    return h('div', { class: 'inline' },
      cfg.role === 'org_admin' && cfg.branches.length > 1 && h('label', {}, 'Branch',
        h('select', { onchange: (e) => { st.branchId = e.target.value; st.flash = ''; load(); } },
          cfg.branches.map((b) => h('option', { value: b.id, selected: b.id === st.branchId }, b.name)))),
      h('label', {}, 'Period',
        h('select', { onchange: (e) => { st.days = Number(e.target.value); st.flash = ''; load(); } },
          [7, 30, 90].map((n) => h('option', { value: n, selected: n === st.days }, `Last ${n} days`)))),
      h('a', { class: 'btn', href: `/api/admin/export.csv?${query()}`, download: '' }, 'Download CSV'));
  }

  function overview() {
    const s = stats.summary;
    const a = stats.appointments;
    const daily = stats.daily;
    return [
      h('div', { class: 'stats' },
        stat('Customers served', s.served), stat('Average wait', mins(s.avgWait)),
        stat('Average service time', mins(s.avgService)), stat('Walk-in no-show rate', pct(s.noShows, s.served + s.noShows)),
        stat('Appointments attended', a.attended), stat('Appointment no-show rate', pct(a.noShows, a.attended + a.noShows))),
      h('p', { class: 'muted' }, `${s.joined} tickets joined · ${s.cancelled} cancelled · ${s.noShows} no-shows. Appointments: ${a.total} past, ${a.attended} attended, ${a.noShows} missed, ${a.cancelled} cancelled.`),
      card('By service', table(['Service', 'Served', 'Avg wait', 'Avg service', 'No-shows'],
        stats.services.map((x) => [x.name, x.served, mins(x.avgWait), mins(x.avgService), x.noShows]))),
      card('By counter (staff workload)', table(['Counter', 'Served', 'Avg service', 'Busy time'],
        stats.counters.map((x) => [x.name, x.served, mins(x.avgService), mins(x.busySeconds)]))),
      card('Busiest hours (when customers join)', bars(stats.hours, (i) => `${String(i).padStart(2, '0')}:00`),
        h('div', { class: 'bar-labels' }, ['00', '06', '12', '18', '23'].map((x) => h('span', {}, x)))),
      daily.length > 0 && card('Customers per day', bars(daily.map((d) => d.joined), (i) => daily[i].day),
        h('div', { class: 'bar-labels' }, h('span', {}, daily[0].day), h('span', {}, daily[daily.length - 1].day))),
    ];
  }

  const MODE_LABEL = { virtual: 'Walk-in queue only', scheduled: 'Appointments only', both: 'Walk-in and appointments' };

  function modeSelect(value) {
    return h('select', {}, ['virtual', 'scheduled', 'both'].map((m) => h('option', { value: m, selected: m === value }, MODE_LABEL[m])));
  }

  function numInput(value, min, max) {
    return h('input', { type: 'number', inputmode: 'numeric', min: String(min), max: String(max), value: String(value) });
  }

  function serviceForm(s) {
    const name = h('input', { value: s.name, maxlength: '150' });
    const mode = modeSelect(s.mode);
    const duration = numInput(s.durationMinutes, 1, 480);
    const capacity = numInput(s.capacity, 1, 20);
    const grace = numInput(s.noShowGraceMinutes, 0, 240);
    const cancel = numInput(s.cancellationDeadlineMinutes, 0, 10080);
    const active = h('input', { type: 'checkbox', checked: s.isActive });
    return h('details', { class: 'card' },
      h('summary', {}, `${s.name}${s.isActive ? '' : ' (off)'}`),
      h('label', {}, 'Name', name),
      h('label', {}, 'Type', mode),
      h('div', { class: 'inline' },
        h('label', {}, 'Minutes per customer', duration),
        h('label', {}, 'Customers at once (per slot)', capacity)),
      h('div', { class: 'inline' },
        h('label', {}, 'No-show after (minutes)', grace),
        h('label', {}, 'Cancel up to (minutes before)', cancel)),
      h('label', { class: 'check' }, active, 'Available to customers'),
      h('button', {
        class: 'btn primary block',
        onclick: () => save('PUT', `/api/admin/services/${s.id}`, {
          name: name.value, mode: mode.value, durationMinutes: Number(duration.value), capacity: Number(capacity.value),
          noShowGraceMinutes: Number(grace.value), cancellationDeadlineMinutes: Number(cancel.value), isActive: active.checked,
        }, `Saved ${name.value}.`),
      }, 'Save service'));
  }

  function newServiceForm() {
    const name = h('input', { maxlength: '150', placeholder: 'For example: Account opening' });
    const mode = modeSelect('both');
    const duration = numInput(15, 1, 480);
    const capacity = numInput(1, 1, 20);
    return h('details', { class: 'card' },
      h('summary', {}, 'Add a service'),
      h('label', {}, 'Name', name),
      h('label', {}, 'Type', mode),
      h('div', { class: 'inline' },
        h('label', {}, 'Minutes per customer', duration),
        h('label', {}, 'Customers at once', capacity)),
      h('button', {
        class: 'btn primary block',
        onclick: () => save('POST', '/api/admin/services', {
          name: name.value, mode: mode.value, durationMinutes: Number(duration.value), capacity: Number(capacity.value),
        }, `Added ${name.value}.`),
      }, 'Add service'));
  }

  function counterRow(c) {
    const name = h('input', { value: c.name, maxlength: '100' });
    const active = h('input', { type: 'checkbox', checked: c.isActive });
    return h('div', { class: 'inline' },
      h('label', {}, 'Counter name', name),
      h('label', { class: 'check' }, active, 'In use'),
      h('button', {
        class: 'btn',
        onclick: () => save('PUT', `/api/admin/counters/${c.id}`, { name: name.value, isActive: active.checked }, 'Counter saved.'),
      }, 'Save'));
  }

  function newCounterForm() {
    const name = h('input', { maxlength: '100', placeholder: 'For example: Counter 3' });
    return h('div', { class: 'inline' },
      h('label', {}, 'New counter', name),
      h('button', { class: 'btn primary', onclick: () => save('POST', '/api/admin/counters', { name: name.value }, 'Counter added.') }, 'Add'));
  }

  function hoursForm() {
    const rows = DAYS.map((label, weekday) => {
      const found = cfg.hours.find((x) => x.weekday === weekday);
      return {
        weekday, label,
        open: h('input', { type: 'checkbox', checked: !!found }),
        opens: h('input', { type: 'time', value: found ? found.opens : '08:00' }),
        closes: h('input', { type: 'time', value: found ? found.closes : '16:00' }),
      };
    });
    return card(`Opening hours (${cfg.branch.timezone})`,
      rows.map((r) => h('div', { class: 'inline' },
        h('label', { class: 'check' }, r.open, r.label), h('label', {}, 'Opens', r.opens), h('label', {}, 'Closes', r.closes))),
      h('button', {
        class: 'btn primary block',
        onclick: () => save('PUT', '/api/admin/hours', {
          hours: rows.filter((r) => r.open.checked).map((r) => ({ weekday: r.weekday, opens: r.opens.value, closes: r.closes.value })),
        }, 'Opening hours saved.'),
      }, 'Save opening hours'),
      h('p', { class: 'muted' }, 'Unticked days are closed. Customers can only join the queue or book while a branch is open.'));
  }

  const ROLE = { staff: 'Staff', branch_manager: 'Branch manager', org_admin: 'Organization admin' };

  function randomPassword() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
    return Array.from(crypto.getRandomValues(new Uint8Array(14)), (b) => chars[b % chars.length]).join('');
  }

  function staffRow(u) {
    const pw = h('input', { type: 'text', autocomplete: 'off', placeholder: 'New password (10+ characters)', maxlength: '72' });
    return h('details', { class: 'card' },
      h('summary', {}, `${u.email}${u.isActive ? '' : ' (off)'}`),
      h('p', { class: 'muted' }, `${ROLE[u.role] || u.role}${u.branchName ? ` · ${u.branchName}` : ''}`),
      h('div', { class: 'inline' },
        h('label', {}, 'Reset password', pw),
        h('button', { class: 'btn small', type: 'button', onclick: () => { pw.value = randomPassword(); } }, 'Generate')),
      h('button', {
        class: 'btn block',
        onclick: () => save('PUT', `/api/admin/staff/${u.id}`, { password: pw.value }, `Password reset for ${u.email}. Share it securely.`),
      }, 'Reset password'),
      h('button', {
        class: `btn block${u.isActive ? ' danger' : ''}`,
        onclick: () => save('PUT', `/api/admin/staff/${u.id}`, { isActive: !u.isActive }, `${u.email} ${u.isActive ? 'deactivated' : 'reactivated'}.`),
      }, u.isActive ? 'Deactivate (blocks sign-in)' : 'Reactivate'));
  }

  function staffSection() {
    const email = h('input', { type: 'email', autocomplete: 'off' });
    const role = h('select', {}, Object.entries(ROLE).map(([v, l]) => h('option', { value: v }, l)));
    const branch = h('select', {}, cfg.branches.map((b) => h('option', { value: b.id, selected: b.id === st.branchId }, b.name)));
    const pw = h('input', { type: 'text', autocomplete: 'off', placeholder: '10+ characters', maxlength: '72' });
    return h('div', {},
      h('h2', {}, 'Staff'),
      staffList.map(staffRow),
      h('details', { class: 'card' },
        h('summary', {}, 'Add a staff member'),
        h('label', {}, 'Email', email),
        h('label', {}, 'Role', role),
        h('label', {}, 'Branch (not needed for organization admins)', branch),
        h('div', { class: 'inline' },
          h('label', {}, 'Temporary password', pw),
          h('button', { class: 'btn small', type: 'button', onclick: () => { pw.value = randomPassword(); } }, 'Generate')),
        h('p', { class: 'muted' }, 'Share the password securely. They can change it after signing in at the staff screen.'),
        h('button', {
          class: 'btn primary block',
          onclick: () => save('POST', '/api/admin/staff', { email: email.value, role: role.value, branchId: branch.value, password: pw.value }, `Added ${email.value}.`),
        }, 'Add staff member')));
  }

  function smsSection() {
    const sms = cfg.sms;
    const phone = h('input', { type: 'tel', inputmode: 'tel', placeholder: '+2348012345678' });
    const msg = h('p', { class: 'muted', role: 'status' });
    const btn = h('button', { class: 'btn primary block', type: 'button' }, 'Send test text');
    btn.addEventListener('click', async () => {
      btn.disabled = true;
      try {
        await api('/api/admin/sms-test', { method: 'POST', body: { phone: phone.value } });
        msg.textContent = tr('Sent. Check your phone.');
      } catch (e) {
        msg.textContent = tr(e.message);
      } finally {
        btn.disabled = false;
      }
    });
    return card('Text messages',
      h('p', {}, sms.enabled ? `On (${sms.provider}).` : 'Not set up yet. Add your SMS provider settings in Render.'),
      sms.demoCodes && h('div', { class: 'banner' }, 'Demo codes are still shown on screen. Once the test text arrives, set DEV_SHOW_OTP to false in Render.'),
      sms.enabled && h('label', {}, 'Send a test text to', phone),
      sms.enabled && btn,
      msg);
  }

  function linkField(label, value) {
    return h('label', {}, label, h('input', { readonly: true, value, onfocus: (e) => e.target.select() }));
  }

  function linksSection() {
    const base = location.origin;
    const slug = cfg.org.slug;
    const kioskBox = h('div', {});
    if (st.kioskUrl) {
      kioskBox.append(
        h('div', { class: 'banner' }, 'Copy this kiosk link now. It is not shown again.'),
        linkField('Kiosk link (open it on the tablet)', st.kioskUrl),
        h('button', {
          class: 'btn block', type: 'button',
          onclick: () => { if (navigator.clipboard) navigator.clipboard.writeText(st.kioskUrl).catch(() => {}); },
        }, 'Copy kiosk link'));
    }
    return card('Your links',
      linkField('Customers: share this link or QR', `${base}/?org=${slug}`),
      linkField('Waiting-room TV screen', `${base}/display?org=${slug}`),
      h('p', { class: 'muted' }, cfg.org.hasKiosk
        ? 'A kiosk link exists. Creating a new one stops the old one from working.'
        : 'No kiosk link yet. Create one to let walk-in customers take a number on a tablet.'),
      kioskBox,
      h('button', {
        class: 'btn block', type: 'button',
        onclick: async () => {
          try {
            const r = await api('/api/admin/kiosk-key', { method: 'POST', body: {} });
            st.kioskUrl = `${base}/kiosk?org=${encodeURIComponent(r.slug)}&key=${r.key}`;
            st.flash = 'Kiosk link created.';
          } catch (e) {
            st.flash = e.message;
          }
          load();
        },
      }, cfg.org.hasKiosk ? 'Create a new kiosk link' : 'Create kiosk link'));
  }

  function brandingForm() {
    const name = h('input', { value: cfg.org.name, maxlength: '150' });
    const color = h('input', { type: 'color', value: cfg.org.primaryColor });
    return card('Branding',
      h('label', {}, 'Organization name', name),
      h('label', {}, 'Brand color', color),
      h('button', {
        class: 'btn primary block',
        onclick: () => save('PUT', '/api/admin/org', { name: name.value, primaryColor: color.value }, 'Branding saved.'),
      }, 'Save branding'));
  }

  function render() {
    mount(
      h('header', { class: 'row between' },
        h('div', {}, h('h1', {}, 'Admin'), h('p', { class: 'muted' }, cfg.branch.name)),
        h('a', { class: 'btn small', href: '/staff' }, 'Staff screen')),
      st.flash && h('div', { class: 'banner', role: 'status' }, st.flash),
      cfg.org.isActive === false && h('div', { class: 'banner', role: 'status' }, 'Waiting for approval: customers cannot use your queue yet. You can set everything up meanwhile.'),
      controls(),
      overview(),
      h('h2', {}, 'Services'),
      cfg.services.map(serviceForm),
      newServiceForm(),
      h('h2', {}, 'Counters'),
      h('section', { class: 'card' }, cfg.counters.map(counterRow), newCounterForm()),
      hoursForm(),
      cfg.role === 'org_admin' && staffSection(),
      cfg.role === 'org_admin' && smsSection(),
      cfg.role === 'org_admin' && linksSection(),
      cfg.role === 'org_admin' && brandingForm(),
    );
  }

  load();
}

// ------------------------------------------------------------------ account

async function accountPage() {
  const params = new URLSearchParams(location.search);
  let slug;
  let cfg;
  try {
    cfg = await api('/api/config');
    slug = params.get('org') || cfg.defaultOrg;
  } catch (e) {
    return mount(errorView(e));
  }
  const orgQuery = slug ? `?org=${encodeURIComponent(slug)}` : '';
  const home = h('a', { class: 'btn block', href: `/${orgQuery}` }, 'Back to the queue');
  const WHEN_SHORT = { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' };
  const STATUS = {
    waiting: 'Waiting', called: 'Called', serving: 'Being served', completed: 'Completed', cancelled: 'Cancelled',
    no_show: 'Missed', transferred: 'Moved', confirmed: 'Upcoming', checked_in: 'Checked in',
  };

  // Phone check shared by sign-up and password reset (the same OTP the queue uses).
  function phoneBlock(onToken) {
    const msg = h('p', { class: 'muted', role: 'status' });
    const phone = h('input', { type: 'tel', inputmode: 'tel', autocomplete: 'tel', placeholder: '+2348012345678', 'aria-label': 'Phone number' });
    const code = h('input', { type: 'text', inputmode: 'numeric', autocomplete: 'one-time-code', maxlength: '6', placeholder: '6-digit code', 'aria-label': 'Verification code' });
    const verifyBtn = h('button', { class: 'btn primary block' }, 'Verify phone');
    const codeBox = h('div', { hidden: true }, h('label', {}, 'Verification code', code), verifyBtn);
    const sendBtn = h('button', { class: 'btn primary block' }, 'Send code');
    sendBtn.addEventListener('click', async () => {
      sendBtn.disabled = true;
      msg.textContent = tr('');
      try {
        const r = await api('/api/otp/request', { method: 'POST', body: { slug, phone: phone.value } });
        codeBox.hidden = false;
        msg.textContent = tr(r.devCode ? `Demo mode: no SMS is sent yet. Your code is ${r.devCode}.` : 'We sent you a code by SMS.');
      } catch (e) {
        msg.textContent = tr(e.message);
      } finally {
        sendBtn.disabled = false;
      }
    });
    verifyBtn.addEventListener('click', async () => {
      verifyBtn.disabled = true;
      try {
        const r = await api('/api/otp/verify', { method: 'POST', body: { slug, phone: phone.value, code: code.value } });
        onToken(r.token);
      } catch (e) {
        msg.textContent = tr(e.message);
        verifyBtn.disabled = false;
      }
    });
    return h('div', {}, h('label', {}, 'Phone number (with country code)', phone), sendBtn, msg, codeBox);
  }

  function signedOut(initial) {
    let tab = initial || 'login';
    const view = h('div', {});
    const tabs = h('div', { class: 'row' });

    function draw() {
      tabs.replaceChildren(
        h('button', { class: `btn${tab === 'login' ? ' primary' : ''}`, onclick: () => { tab = 'login'; draw(); } }, 'Sign in'),
        h('button', { class: `btn${tab === 'signup' ? ' primary' : ''}`, onclick: () => { tab = 'signup'; draw(); } }, 'Create account'));
      view.replaceChildren(tab === 'login' ? loginForm() : tab === 'signup' ? signupFlow() : resetFlow());
    }

    function loginForm() {
      const msg = h('p', { class: 'muted', role: 'alert' });
      const email = h('input', { type: 'email', autocomplete: 'username', required: true });
      const password = h('input', { type: 'password', autocomplete: 'current-password', required: true });
      const form = h('form', {},
        h('label', {}, 'Email', email), h('label', {}, 'Password', password),
        h('button', { class: 'btn primary block', type: 'submit' }, 'Sign in'), msg,
        h('button', { class: 'btn small', type: 'button', onclick: () => { tab = 'reset'; draw(); } }, 'Forgot password?'));
      form.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        try {
          await api('/api/account/login', { method: 'POST', body: { email: email.value, password: password.value } });
          signedIn();
        } catch (e) {
          msg.textContent = tr(e.message);
        }
      });
      return form;
    }

    function signupFlow() {
      const box = h('div', {});
      box.append(h('p', { class: 'muted' }, 'First, confirm your phone number.'),
        phoneBlock((token) => box.replaceChildren(signupForm(token))));
      return box;
    }

    function signupForm(token) {
      const msg = h('p', { class: 'muted', role: 'alert' });
      const name = h('input', { autocomplete: 'name', maxlength: '100', required: true });
      const email = h('input', { type: 'email', autocomplete: 'email', required: true });
      const password = h('input', { type: 'password', autocomplete: 'new-password', minlength: '10', maxlength: '72', required: true });
      const form = h('form', {},
        h('p', { class: 'muted' }, 'Phone confirmed. Now set up your account.'),
        h('label', {}, 'Your name', name), h('label', {}, 'Email', email),
        h('label', {}, 'Password (10 characters or more)', password),
        h('p', { class: 'muted' }, 'We store your name, email, phone number and your visit history so you can join queues faster. You can delete your account at any time.'),
        h('button', { class: 'btn primary block', type: 'submit' }, 'Create account'), msg);
      form.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        try {
          await api('/api/account/signup', {
            method: 'POST', body: { slug, token, name: name.value, email: email.value, password: password.value },
          });
          signedIn();
        } catch (e) {
          msg.textContent = tr(e.message);
        }
      });
      return form;
    }

    function resetFlow() {
      if (!cfg.smsEnabled) {
        return h('div', {},
          h('p', {}, 'Password reset needs SMS, which is not switched on yet.'),
          h('p', { class: 'muted' }, 'Please contact the branch to get help with your account.'));
      }
      const box = h('div', {});
      box.append(h('p', { class: 'muted' }, 'Confirm the phone number on your account.'), phoneBlock((token) => {
        const msg = h('p', { class: 'muted', role: 'alert' });
        const password = h('input', { type: 'password', autocomplete: 'new-password', minlength: '10', maxlength: '72' });
        const btn = h('button', { class: 'btn primary block', type: 'button' }, 'Set new password');
        btn.addEventListener('click', async () => {
          try {
            await api('/api/account/reset', { method: 'POST', body: { slug, token, next: password.value } });
            tab = 'login';
            draw();
          } catch (e) {
            msg.textContent = tr(e.message);
          }
        });
        box.replaceChildren(h('label', {}, 'New password', password), btn, msg);
      }));
      return box;
    }

    draw();
    mount(h('h1', {}, 'Your account'), tabs, view, home);
  }

  function historyList(d) {
    const rows = [
      ...d.bookings.map((b) => ({ at: b.at, node: h('a', { class: 'card', href: `/b/${b.id}` },
        h('strong', {}, `${b.serviceName} · ${b.ticketNumber}`),
        h('p', { class: 'muted' }, `Appointment ${fmt(b.at, b.timezone, WHEN_SHORT)} · ${STATUS[b.status] || b.status}`)) })),
      ...d.tickets.map((t) => ({ at: t.at, node: h('a', { class: 'card', href: `/t/${t.id}` },
        h('strong', {}, `${t.serviceName} · ${t.ticketNumber}`),
        h('p', { class: 'muted' }, `${fmt(t.at, undefined, WHEN_SHORT)} · ${STATUS[t.status] || t.status}`)) })),
    ].sort((a, b) => new Date(b.at) - new Date(a.at));
    return rows.length ? rows.map((r) => r.node) : h('p', { class: 'muted' }, 'No visits yet. Join a queue or book a time while signed in and it will show up here.');
  }

  function signedInView(me, history) {
    const msg = h('p', { class: 'muted', role: 'status' });
    const current = h('input', { type: 'password', autocomplete: 'current-password' });
    const next = h('input', { type: 'password', autocomplete: 'new-password', minlength: '10', maxlength: '72' });
    const changeBtn = h('button', { class: 'btn block', type: 'button' }, 'Change password');
    changeBtn.addEventListener('click', async () => {
      try {
        await api('/api/account/password', { method: 'POST', body: { current: current.value, next: next.value } });
        current.value = '';
        next.value = '';
        msg.textContent = tr('Password changed.');
      } catch (e) {
        msg.textContent = tr(e.message);
      }
    });
    const delPw = h('input', { type: 'password', autocomplete: 'current-password' });
    const delBtn = h('button', { class: 'btn danger block', type: 'button' }, 'Delete my account');
    delBtn.addEventListener('click', async () => {
      if (!ask('Delete your account? Your saved details are removed and this cannot be undone.')) return;
      try {
        await api('/api/account/delete', { method: 'POST', body: { password: delPw.value } });
        location.href = `/${orgQuery}`;
      } catch (e) {
        msg.textContent = tr(e.message);
      }
    });
    mount(
      h('header', {}, h('h1', {}, `Hello, ${me.name}`), h('p', { class: 'muted' }, `${me.email} · phone ${me.phoneHint}`)),
      home,
      h('h2', {}, 'Your visits'),
      historyList(history),
      h('h2', {}, 'Settings'),
      h('details', { class: 'card' }, h('summary', {}, 'Change password'),
        h('label', {}, 'Current password', current), h('label', {}, 'New password (10+ characters)', next), changeBtn),
      h('details', { class: 'card' }, h('summary', {}, 'Delete account'),
        h('p', { class: 'muted' }, 'Your past tickets stay with the organization, but are no longer linked to you.'),
        h('label', {}, 'Confirm with your password', delPw), delBtn),
      msg,
      h('button', {
        class: 'btn block',
        onclick: async () => { await api('/api/account/logout', { method: 'POST' }).catch(() => {}); location.reload(); },
      }, 'Sign out'),
    );
  }

  async function signedIn() {
    try {
      const me = await api('/api/account/me');
      const history = slug ? await api(`/api/account/history?slug=${encodeURIComponent(slug)}`) : { tickets: [], bookings: [] };
      signedInView(me, history);
    } catch (e) {
      if (e.status === 401) return signedOut();
      mount(errorView(e, signedIn));
    }
    return undefined;
  }

  return signedIn();
}

// --------------------------------------------------------- organization sign-up

function startPage() {
  const TYPES = [['bank', 'Bank'], ['hospital', 'Hospital or clinic'], ['government', 'Government office'], ['other', 'Other business']];
  const ZONES = ['Africa/Lagos', 'Africa/Accra', 'Africa/Nairobi', 'Africa/Johannesburg', 'Africa/Cairo', 'Europe/London', 'UTC'];
  const slugify = (v) => v.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
  let slugEdited = false;

  const msg = h('p', { class: 'muted', role: 'alert' });
  const name = h('input', { maxlength: '150', autocomplete: 'organization', required: true });
  const slug = h('input', { maxlength: '40', autocapitalize: 'none', autocorrect: 'off', required: true });
  const preview = h('p', { class: 'muted' });
  const type = h('select', {}, TYPES.map(([v, l]) => h('option', { value: v }, l)));
  const branch = h('input', { maxlength: '150', value: 'Main branch', required: true });
  const address = h('input', { maxlength: '300', autocomplete: 'street-address' });
  const zone = h('select', {}, ZONES.map((z) => h('option', { value: z }, z)));
  const email = h('input', { type: 'email', autocomplete: 'email', required: true });
  const password = h('input', { type: 'password', autocomplete: 'new-password', minlength: '10', maxlength: '72', required: true });
  const consent = h('input', { type: 'checkbox', required: true });
  const submit = h('button', { class: 'btn primary block', type: 'submit' }, 'Request my organization');

  const showPreview = () => { preview.textContent = slug.value ? `Customers will use: ${location.origin}/?org=${slug.value}` : ''; };
  name.addEventListener('input', () => { if (!slugEdited) { slug.value = slugify(name.value); showPreview(); } });
  slug.addEventListener('input', () => { slugEdited = true; slug.value = slugify(slug.value); showPreview(); });

  const form = h('form', {},
    h('label', {}, 'Organization name', name),
    h('label', {}, 'Web address name', slug), preview,
    h('label', {}, 'Type of organization', type),
    h('label', {}, 'First branch name', branch),
    h('label', {}, 'Branch address (optional)', address),
    h('label', {}, 'Time zone', zone),
    h('h2', {}, 'Your administrator account'),
    h('label', {}, 'Your email', email),
    h('label', {}, 'Password (10 characters or more)', password),
    h('label', { class: 'check' }, consent, 'I am authorized to set this up for my organization and will look after customers\' personal data responsibly.'),
    submit, msg);

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    submit.disabled = true;
    msg.textContent = '';
    try {
      const r = await api('/api/org-signup', {
        method: 'POST',
        body: {
          name: name.value, slug: slug.value, type: type.value, branchName: branch.value, address: address.value,
          timezone: zone.value, email: email.value, password: password.value, consent: consent.checked,
        },
      });
      mount(
        h('h1', {}, 'Request received'),
        h('div', { class: 'banner', role: 'status' }, 'Your organization is waiting for approval. We review every request so that nobody can pretend to be a bank or hospital.'),
        h('p', {}, 'Meanwhile you can sign in and set everything up: services, counters, opening hours and staff.'),
        h('a', { class: 'btn primary block', href: '/staff' }, 'Sign in to set up'),
        h('p', { class: 'muted' }, `Once approved, customers will use ${location.origin}/?org=${r.slug}`),
      );
    } catch (e) {
      msg.textContent = e.message;
      submit.disabled = false;
    }
  });

  mount(
    h('h1', {}, 'Set up your queue'),
    h('p', { class: 'muted' }, 'Let customers join queues and book appointments from their phones. We start you with sensible services, counters and opening hours that you can change.'),
    form,
    h('a', { class: 'btn block', href: '/' }, 'Back'),
  );
}

// ------------------------------------------------------------- platform owner

async function platformPage() {
  const when = (iso) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

  async function load() {
    try {
      render(await api('/api/platform/orgs'));
    } catch (e) {
      if (e.status === 401) { loginView(); return; }
      mount(errorView(e, load));
    }
  }

  function loginView() {
    const msg = h('p', { class: 'muted', role: 'alert' });
    const email = h('input', { type: 'email', autocomplete: 'username', required: true });
    const password = h('input', { type: 'password', autocomplete: 'current-password', required: true });
    const form = h('form', {}, h('label', {}, 'Email', email), h('label', {}, 'Password', password),
      h('button', { class: 'btn primary block', type: 'submit' }, 'Sign in'), msg);
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      try {
        await api('/api/platform/login', { method: 'POST', body: { email: email.value, password: password.value } });
        load();
      } catch (e) {
        msg.textContent = e.message;
      }
    });
    mount(h('h1', {}, 'Platform sign in'), form);
  }

  async function setActive(org, active) {
    const text = active ? `Approve ${org.name}? Customers will be able to use it.` : `Suspend ${org.name}? Customers will no longer be able to use it.`;
    if (!window.confirm(text)) return;
    try {
      await api(`/api/platform/orgs/${org.id}/status`, { method: 'POST', body: { active } });
    } catch (e) {
      window.alert(e.message);
    }
    load();
  }

  function orgCard(o) {
    return h('section', { class: 'card' },
      h('h2', {}, o.name),
      h('p', { class: 'muted' }, `${o.slug} · ${o.type || 'type not set'} · requested ${when(o.createdAt)}`),
      h('p', {}, o.isActive ? 'Live' : 'Not live: waiting for approval or suspended'),
      h('p', { class: 'muted' }, `Administrator: ${o.adminEmail || 'none'} · ${o.branches} branch(es) · ${o.tickets} tickets`),
      o.isActive
        ? h('button', { class: 'btn danger block', onclick: () => setActive(o, false) }, 'Suspend')
        : h('button', { class: 'btn primary block', onclick: () => setActive(o, true) }, 'Approve'));
  }

  function render(orgs) {
    const waiting = orgs.filter((o) => !o.isActive).length;
    const msg = h('p', { class: 'muted', role: 'status' });
    const current = h('input', { type: 'password', autocomplete: 'current-password' });
    const next = h('input', { type: 'password', autocomplete: 'new-password', minlength: '10', maxlength: '72' });
    const change = h('button', { class: 'btn block', type: 'button' }, 'Change password');
    change.addEventListener('click', async () => {
      try {
        await api('/api/platform/password', { method: 'POST', body: { current: current.value, next: next.value } });
        current.value = '';
        next.value = '';
        msg.textContent = 'Password changed.';
      } catch (e) {
        msg.textContent = e.message;
      }
    });
    mount(
      h('header', { class: 'row between' }, h('h1', {}, 'Organizations'),
        h('button', {
          class: 'btn small',
          onclick: async () => { await api('/api/platform/logout', { method: 'POST' }).catch(() => {}); loginView(); },
        }, 'Sign out')),
      h('p', { class: 'muted' }, `${orgs.length} total · ${waiting} not live`),
      orgs.map(orgCard),
      h('details', { class: 'card' }, h('summary', {}, 'Change password'),
        h('label', {}, 'Current password', current), h('label', {}, 'New password (10+ characters)', next), change, msg),
    );
  }

  load();
}

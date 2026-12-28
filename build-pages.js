// Builds one plain page per free settlement, plus sitemap.xml. Run: node build-pages.js
const fs = require('fs'), path = require('path');
const BASE = 'https://rel8ble.github.io/owed/';
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const DATA = eval(html.match(/const DATA = (\[[\s\S]*?\n\])\.map/)[1]);
const FREE = Number(html.match(/const FREE_VISIBLE = (\d+)/)[1]);
const UPDATED = html.match(/const UPDATED = "([^"]+)"/)[1];

// Extra facts, only where checked against news coverage or the settlement site
const NOTES = {
  'John Deere Right to Repair': 'The official site says claims must be submitted online or received by December 31, 2026. A mailed form has to arrive by then, so this late the online form is the safer choice.',
  'NYC Central Booking Detentions': 'Central Booking is where people are held after an arrest, before they see a judge. The court gave final approval on December 16, 2026, and the city pays up to $21.5 million in total. The three lawsuits were about conditions inside, so the claim is about being held there, not about how your case ended. File online by January 7, 2027, or mail the form with a postmark by that date. Pick a check, PayPal, Venmo or Zelle. The form asks for your Social Security number, so type the official address yourself and never answer a message that asks for it.',
  'Renkim Data Breach': 'You choose the $40 payment, payment for lost time up to $60, or up to $4,000 for losses you can document. A settlement news site says the form asks for an ID from your notice.',
  'Amazon Returns and Refunds': 'The court moved the claim deadline from December 1, 2026 to March 9, 2027, so many older articles show the wrong date. There are two groups. People in Subclass A are paid automatically and file nothing. People in Subclass B must file a claim, and settlement news sites say that takes the Notice ID, a code and return documents. Those sites also report that corrected notices are due out by January 8, 2027. The final approval hearing is June 21, 2027, so nobody is paid before then. The deadline, the two groups and the hearing date come from the official site.',
  'Capital One Cash Advance Fees': 'This is about cash advance fees on credit cards. It is separate from the Capital One 360 Savings settlement. No per-person estimate has been published. Two settlement news sites say the form asks for the Unique ID and PIN from your notice. The final approval hearing is set for May 6, 2027. The official site blocks automated reading, so these facts come from two settlement news sites.',
  'Puffy Mattress Discounts (California)': 'File the claim form if you want the $110 in cash. If you do nothing you get store credit instead. One form covers all of your orders.',
  'Genesys Hotline Privacy (California)': 'The $390 is an estimate, and no payment can be more than $1,250. The hotline itself is not accused of anything. The claim is signed under penalty of perjury.',
  'North Memorial Health MyChart Tracking': 'The payment is a flat $21, and you can also take one year of a privacy protection service. No documents are needed. Filing online asks for the LoginID and PIN from your mailed notice, which you can request from the administrator. One line on the official claim page says February 10, 2026. Every other official page says February 10, 2027.',
  'OnTrac (LaserShip) Data Breach': 'This is for people who were sent a breach notice, mostly current and former workers and vendors. Getting a package delivered by OnTrac does not qualify you. You choose one: a flat $45 with no documents, or up to $4,000 for losses you can document. The form asks for the Class Member ID and PIN on your notice. A separate OnTrac incident found in 2026 is not part of this settlement.',
  'High 5 Casino and Vegas (Washington)': 'You must have bought coins. People who only played for free get no payment. Your share depends on how much you spent, and it is paid over several years. Some articles still show an older November 13, 2026 deadline. The official notice and claim form say January 4, 2027.',
  'Costa Del Mar Sunglasses (Florida)': 'You can claim up to five pairs without documents. No per-pair estimate has been published. People in Florida who were charged more than $11.95 for certain Costa repairs are paid automatically.',
  'American Express Robocalls': 'This is for people who got calls meant for someone else. The $100 is an estimate that assumes half of the group files. The form asks for the Claimant Identification Number from your notice. If you did not get one, ask the administrator.',
  '7Tabz 7-OH Products': 'Bought at a store: $40 on a sworn claim with no receipt, plus up to $85 more with proof of purchase. Bought directly from 7Tabz: $100 is paid automatically once the court approves, plus up to $85 for purchases you can show. Without proof the limit is one claim per household, and you must name where and about when you bought it.',
  'LocalMed Dental Booking Privacy': 'LocalMed is the online booking tool many dental offices use, so you may not know the name. Everyone with a valid claim shares the fund, and no estimate has been published. Filing online asks for the login ID and PIN from your notice, which you can request by email.',
  'iPhone Siri and Apple Intelligence': 'The base payment is $25 per eligible device, up to a $95 maximum. On November 16, 2026 the class lawyers estimated at least $61 per device, based on claims so far. The final amount depends on how many people file. The form asks for your serial number, or the email and phone number on your Apple Account. Mailed forms must be postmarked by December 21, 2026.',
  'Equifax Credit Score Error': 'The $95 to $280 range is an estimate and depends on how many people file. Filing online asks for the claim ID and PIN from your notice. This is separate from the older Equifax data breach settlement.',
  'ARcare Data Breach': 'You choose one: an estimated $100 cash payment with no documents, or up to $5,000 for losses you can document. The final cash amount depends on how many people file. Filing online asks for the claim ID and PIN from your notice.',
  'DaVita Data Breach': 'The cash payment is estimated at $50 and can go up or down. Up to $2,500 is for losses you can document. Filing online asks for the ID and PIN from your notice.',
  'Medstreaming (Picis) Data Breach': 'You choose one: $20 with no documents, or up to $2,500 for losses you can document. Filing online asks for the Notice ID and PIN on your postcard.',
  'Columbia University Data Breach': 'The $8,500 top figure is for losses you can document. You can pick a cash payment instead, and its size depends on what is left in the fund.',
  'Bigfork Valley Hospital Data Breach': 'The $2,500 top figure is for losses you can document. Without documents you can only claim lost time, at $20 an hour up to $80.',
  'Yuma Regional Medical Center Data Breach': 'The $4,000 top figure is for losses you can document. There is also a share of the fund that needs no documents, and its size depends on how many people file.',
  'GoodRx Data Privacy': 'No receipts are needed, and the notice ID is optional. Everyone with a valid claim gets an equal share of what is left of the $32 million fund after fees. Fortune worked out on December 23, 2026 that it comes to a little over $3 each if every claim is approved, based on more than 6.3 million claims by November 23. That is a news estimate, not an official figure.',
  'Upgrade Website Tracking': 'The claim form asks for the Class Member ID from your notice. Opening an account without applying for anything does not count.',
  'DISA Global Solutions Data Breach': 'DISA runs background checks and drug tests for employers, so you may not know the name. The $2,500 top figure is for losses you can document. Without documents you can claim an equal share of the cash fund, and no estimate has been published. The form asks for the Class Member ID from your notice.',
  'Generic Prescription Drug Prices': 'This one is a payout program run by state attorneys general, not a class action. You can take an equal share, or a claim based on what you estimate you spent, and proof may be requested later. Residents of Alabama, Arkansas, Hawaii and Texas can only get a fixed amount from one part of it.',
  'Covenant Health Data Breach': 'Two settlement news sites say the deadline was moved from December 30, 2026 to February 11, 2027. Some lists still show December 30, so file by then if you can. The two sites disagree on whether you can take both payments or only one. Filing online asks for the Class Member ID from your postcard. The official site blocks automated reading, so these facts come from settlement news sites.',
  'Dovenmuehle Mortgage Pay-by-Phone Fees (California)': 'You do not file a claim. A check is mailed if the court approves the settlement, and people who paid more fees get more. The hearing is April 23, 2027. The date shown is only for choosing an electronic payment instead.',
  'Extra Space Storage Restitution Fund (NYC)': 'This is a city restitution fund, not a class action. It closes August 1, 2027 or when the money runs out, so sooner is safer. Send copies of whatever documents you have, such as a lease, receipts, photos or auction notices. The city reviews each claim, and meeting the conditions does not mean you will be paid.',
  'Mavis Discount Tire (Pennsylvania)': 'This is a state Attorney General settlement, not a class action, and there is no separate claim form. You file a complaint with enough support, such as invoices, and the Attorney General decides who is paid. Mavis denies the allegations.',
  'Glenn Beck Cruise Thru History Refunds': 'You need proof of purchase showing the number of tickets, the date and the amount paid, plus proof of any credit or refund you got. Credits are subtracted. If claims are larger than the fund, everyone gets a reduced share. The court hearing is January 11, 2027.',
  'Gateway Community Services Data Breach': 'The $75 is an estimate and can go up or down. Filing online asks for the LoginID and PIN from your notice, which you can request by email.',
  'Community Counseling of Bristol County Data Breach': 'You choose the $45 or documented losses. Filing online asks for the LoginID and PIN from your notice, which you can request by email.',
  'DoorDash Delivery Workers (NYC)': 'You do not file a claim for this one. Workers who were underpaid were emailed their amount on October 29, 2026. Choose how you want to be paid on the official site by the date shown, or a check is mailed to your last known address. The city says payments began going out on December 18, 2026 to workers who had given electronic payment details. Everyone else is due a mailed check in early 2027. Source: NYC Department of Consumer and Worker Protection.',
  'Spokeo Name Search': 'Expected payments differ by state. The official site lists Alabama $123 to $184, California $135 to $202, Illinois $37 to $56, Indiana and Louisiana $8 to $12, Nevada $10 to $14, Ohio $499 to $748, South Dakota $17 to $26 and Washington $22 to $33.',
  'Ford Transit Trail': 'The $6,000 is per eligible vehicle, and you need paperwork showing you bought or leased it. Vehicles used commercially are not covered. The claim also asks for the VIN and a completed W-9.',
  'Allstate Structural Damage (Arizona)': 'The notice says you get 50% of the net depreciation that was withheld, plus 10% yearly interest. People who already got all of their depreciation back receive a one-time $10 to $360. The form asks for your policy number, claim number and date of loss.',
  'RealPage Rent Price-Fixing': 'You need documents that show the rent you paid. Mailed forms must be received, not just postmarked, by January 29, 2027.',
  'Doctors Imaging Group Data Breach': 'The top figure is for documented losses, so keep receipts or statements. The claim form asks for the ID and PIN printed on your notice.',
  'Academy Mortgage Data Breach': 'The top figure is for documented losses, so keep receipts or statements. Settlement news sites say there is also a smaller cash payment that needs no documents. The claim form asks for the ID printed on your notice.'
};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-settlement';
const nice = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const proof = { y: 'Yes, expect to show a receipt, record or other paperwork.', n: 'No receipt needed for the basic claim.', '-': 'Not stated. Check the official site.' };

const free = DATA.filter(r => r[3] >= UPDATED).sort((a, b) => a[3] < b[3] ? -1 : a[3] > b[3] ? 1 : 0).slice(0, FREE);
// A page that was published once stays published, so search links never go stale
const pages = DATA.filter(r => r[3] >= UPDATED && (free.includes(r) || fs.existsSync(path.join(__dirname, slug(r[0])))))
  .sort((a, b) => a[3] < b[3] ? -1 : a[3] > b[3] ? 1 : 0).map(r => ({ r, slug: slug(r[0]) }));
const AUTO = new Set(['DoorDash Delivery Workers (NYC)']);   // paid without a claim form

const page = ({ r, slug: s }) => {
  const [name, who, pay, dl, pr, url] = r, host = new URL(url).hostname.replace(/^www\./, '');
  const auto = AUTO.has(name);
  const title = auto ? `${name} settlement: how you get paid, choose by ${nice(dl)}` : `${name} settlement: who qualifies and how to claim by ${nice(dl)}`;
  const desc = `${who}. Listed payout: ${pay}. Claim deadline: ${nice(dl)}. Official claim site and what you need.`;
  const payLine = pay === 'Varies' ? 'Varies by claim' : pay;
  const others = pages.filter(p => p.slug !== s).slice(0, 5);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${BASE}${s}/">
<meta property="og:image" content="${BASE}og.png">
<meta name="twitter:card" content="summary_large_image">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${BASE}${s}/">
<meta name="theme-color" content="#f2eddf">
<style>
*{box-sizing:border-box;margin:0}
body{font:17px/1.6 "IBM Plex Sans","Segoe UI",system-ui,sans-serif;background:#f2eddf;color:#111110}
main,header,footer{max-width:720px;margin:0 auto;padding:0 22px}
header{padding-top:22px;font-weight:700}header a{text-decoration:none;font-size:1.25rem}
a{color:#1d4f91}h1{font:400 clamp(2rem,6vw,3rem)/1.1 Georgia,serif;margin:34px 0 14px;text-wrap:balance}
h2{font:400 1.5rem/1.2 Georgia,serif;margin:34px 0 8px}
dl{border-top:1px solid #11111030;margin:24px 0}dl div{display:grid;grid-template-columns:150px 1fr;gap:12px;padding:12px 0;border-bottom:1px solid #11111030}
dt{color:#4f4c45}dd{margin:0;font-weight:600;overflow-wrap:anywhere}
.btn{display:inline-block;background:#111110;color:#fffdf6;padding:13px 20px;text-decoration:none;font-weight:600;margin:6px 0}
.box{background:#fffdf6;border:1px solid #11111030;padding:20px;margin:34px 0}.box p{margin:6px 0 12px}
li{margin:6px 0}footer{font-size:.86rem;color:#4f4c45;padding-top:26px;padding-bottom:44px}
@media(max-width:480px){dl div{grid-template-columns:1fr;gap:2px}}
</style>
</head>
<body>
<header><a href="../">Owed</a></header>
<main>
<h1>${esc(name)} settlement</h1>
<p>${auto ? `You do not need to file a claim. Choose how you get paid by <b>${nice(dl)}</b>.` : `You may be able to file a claim until <b>${nice(dl)}</b> if this describes you: ${esc(who)}.`}</p>
<dl>
<div><dt>Who qualifies</dt><dd>${esc(who)}</dd></div>
<div><dt>Listed payout</dt><dd>${esc(payLine)}</dd></div>
<div><dt>${auto ? 'Payment choice deadline' : 'Claim deadline'}</dt><dd id="dl" data-d="${dl}">${nice(dl)}</dd></div>
<div><dt>Proof needed</dt><dd>${auto ? 'No claim form needed.' : proof[pr]}</dd></div>
<div><dt>Official site</dt><dd><a href="${esc(url)}" rel="noopener">${esc(host)}</a></dd></div>
</dl>
${NOTES[name] ? `<p>${esc(NOTES[name])}</p>\n` : ''}<p><a class="btn" href="${esc(url)}" rel="noopener">Go to the official ${auto ? 'settlement' : 'claim'} site</a></p>
<p><a href="../deadlines.ics">Add settlement deadlines to your calendar</a> (free)</p>
${auto ? '<h2>How to get paid</h2>\n<ol>\n<li>Open the official site above and check the amount you were emailed.</li>\n<li>Pick your payment method there.</li>\n<li>Or do nothing, and a check is mailed to your last known address.</li>\n</ol>\n<p>Waiting for the money? See <a href="../doordash-nyc-settlement-payout-date/">DoorDash payout dates and what to do if yours is missing</a>, also <a href="../acuerdo-doordash-nyc-fecha-de-pago/" lang="es">en español</a>.</p>' : `<h2>How to file</h2>
<ol>
<li>Open the official site above and read who is covered.</li>
<li>Fill in the claim form there. Filing is free.</li>
<li>Save your confirmation number and watch the site for payment dates.</li>
</ol>`}
<p>Only file if you truly qualify. Payment amounts and dates depend on the court and on how many people file.</p>
<div class="box">
<h2 style="margin-top:0">You may qualify for others</h2>
<p>Owed lists ${DATA.length} settlements with who qualifies, the payout and the official link. The ${FREE} closing soonest are free to read. The full list is $5, one time.</p>
<a class="btn" href="../">See the list</a>
</div>
<h2>Also closing soon</h2>
<ul>
${others.map(o => `<li><a href="../${o.slug}/">${esc(o.r[0])}</a>, closes ${nice(o.r[3])}</li>`).join('\n')}
</ul>
</main>
<footer>Owed is an independent directory. It is not a law firm, the court or the settlement administrator, and it never handles claims or money. Last checked ${nice(UPDATED)}.</footer>
<script>
const d=document.getElementById('dl'),n=Math.round((new Date(d.dataset.d+'T00:00:00')-new Date().setHours(0,0,0,0))/864e5);
d.textContent+=n<0?' (closed)':n===0?' (today)':' ('+n+' day'+(n===1?'':'s')+' left)';
</script>
</body>
</html>
`;
};

for (const p of pages) {
  fs.mkdirSync(path.join(__dirname, p.slug), { recursive: true });
  fs.writeFileSync(path.join(__dirname, p.slug, 'index.html'), page(p));
}
// Guides and the calendar feed
const open = DATA.filter(r => r[3] >= UPDATED).sort((a, b) => a[3] < b[3] ? -1 : a[3] > b[3] ? 1 : 0);
const guides = require('./guides.js')({ open, pages, slug, esc, nice, UPDATED, BASE, FREE });
for (const g of guides) { fs.mkdirSync(path.join(__dirname, g.slug), { recursive: true }); fs.writeFileSync(path.join(__dirname, g.slug, 'index.html'), g.html); }
const ice = s => s.replace(/[\;,]/g, m => '\\' + m);
const fold = l => { const out = []; while (l.length > 70) { out.push(l.slice(0, 70)); l = ' ' + l.slice(70); } return [...out, l].join('\r\n'); };
const day = (d, n) => new Date(Date.parse(d + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10).replace(/-/g, '');
const href = r => { const p = pages.find(p => p.r === r); return p ? BASE + p.slug + '/' : BASE; };
fs.writeFileSync(path.join(__dirname, 'deadlines.ics'), ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Owed//Settlement deadlines//EN', 'X-WR-CALNAME:Settlement deadlines (Owed)', 'REFRESH-INTERVAL;VALUE=DURATION:P1D', 'X-PUBLISHED-TTL:P1D',
  ...open.flatMap(r => ['BEGIN:VEVENT', 'UID:' + slug(r[0]) + '@rel8ble.github.io', 'DTSTAMP:' + day(UPDATED, 0) + 'T120000Z', 'DTSTART;VALUE=DATE:' + day(r[3], 0), 'DTEND;VALUE=DATE:' + day(r[3], 1),
    'SUMMARY:' + ice('Deadline: ' + r[0] + ' settlement'), 'DESCRIPTION:' + ice('Listed payout: ' + r[2] + '. Only file if you truly qualify. Filing is free on the official site. ' + href(r)), 'URL:' + href(r),
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Settlement deadline in 3 days', 'TRIGGER:-P3D', 'END:VALARM', 'END:VEVENT']), 'END:VCALENDAR', ''].map(fold).join('\r\n'));
const urls = [BASE, ...guides.map(g => BASE + g.slug + '/'), ...pages.map(p => BASE + p.slug + '/')];
// lastmod moves only when that page really changed since the last commit
const oldMod = new Map([...fs.readFileSync(path.join(__dirname, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)</g)].map(m => [m[1], m[2]]));
const dirty = new Set(require('child_process').execSync('git status --porcelain -uall', { cwd: __dirname, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).split('\n').map(l => l.slice(3).trim()).filter(f => f.endsWith('index.html')).map(f => BASE + f.replace(/index\.html$/, '')));
const mod = u => u !== BASE && !dirty.has(u) && oldMod.get(u) || new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u}</loc><lastmod>${mod(u)}</lastmod></url>`).join('\n')}
</urlset>
`);
// Small iframe other sites can embed: the next deadlines, always current
fs.mkdirSync(path.join(__dirname, 'widget'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'widget', 'index.html'), require('./widget.js')({ rows: open.map(r => [r[0], r[2], r[3], href(r)]), BASE }));
// Crawlable links on the home page
const links = `<!--guides--><div aria-label="Settlement guides" role="navigation" style="max-width:1140px;margin:0 auto;padding:28px;font-size:.9rem;line-height:1.9"><b>Closing soon:</b> ${pages.map(p => `<a href="${p.slug}/">${esc(p.r[0])}</a>`).join(' · ')}<br><b>Guides:</b> ${guides.map(g => `<a href="${g.slug}/">${esc(g.title)}</a>`).join(' · ')}</div><!--/guides-->`;
let out = html.includes('<!--guides-->') ? html.replace(/<!--guides-->[\s\S]*?<!--\/guides-->/, () => links) : html.replace('<footer', () => links + '\n<footer');
if (!out.includes('rel="canonical"')) out = out.replace('<meta name="theme-color"', `<link rel="canonical" href="${BASE}">\n<meta name="theme-color"`);
out = out.replace(/Free to browse\./g, 'The 12 closing soonest are free to read.');
fs.writeFileSync(path.join(__dirname, 'index.html'), out);
console.log(urls.join('\n'));

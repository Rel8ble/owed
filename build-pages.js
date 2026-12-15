// Builds one plain page per free settlement, plus sitemap.xml. Run: node build-pages.js
const fs = require('fs'), path = require('path');
const BASE = 'https://rel8ble.github.io/owed/';
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const DATA = eval(html.match(/const DATA = (\[[\s\S]*?\n\])\.map/)[1]);
const FREE = Number(html.match(/const FREE_VISIBLE = (\d+)/)[1]);
const UPDATED = html.match(/const UPDATED = "([^"]+)"/)[1];

// Extra facts, only where checked against news coverage or the settlement site
const NOTES = {
  'iPhone Siri and Apple Intelligence': 'The listed payment is $25 per eligible device. It can rise to as much as $95 depending on how many people file.',
  'Ford Transit Trail': 'The $6,000 is per eligible vehicle, and you need paperwork showing you bought or leased it.',
  'Doctors Imaging Group Data Breach': 'The top figure is for documented losses, so keep receipts or statements. The claim form asks for the ID and PIN printed on your notice.',
  'Academy Mortgage Data Breach': 'The top figure is for documented losses, so keep receipts or statements. The claim form asks for the ID printed on your notice.'
};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-settlement';
const nice = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const proof = { y: 'Yes, expect to show a receipt, record or other paperwork.', n: 'No receipt needed for the basic claim.', '-': 'Not stated. Check the official site.' };

const free = DATA.filter(r => r[3] >= UPDATED).sort((a, b) => a[3] < b[3] ? -1 : a[3] > b[3] ? 1 : 0).slice(0, FREE);
const pages = free.map(r => ({ r, slug: slug(r[0]) }));

const page = ({ r, slug: s }) => {
  const [name, who, pay, dl, pr, url] = r, host = new URL(url).hostname.replace(/^www\./, '');
  const title = `${name} settlement: who qualifies and how to claim by ${nice(dl)}`;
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
<p>${esc(who)}? You may be able to file a claim until <b>${nice(dl)}</b>.</p>
<dl>
<div><dt>Who qualifies</dt><dd>${esc(who)}</dd></div>
<div><dt>Listed payout</dt><dd>${esc(payLine)}</dd></div>
<div><dt>Claim deadline</dt><dd id="dl" data-d="${dl}">${nice(dl)}</dd></div>
<div><dt>Proof needed</dt><dd>${proof[pr]}</dd></div>
<div><dt>Official site</dt><dd><a href="${esc(url)}" rel="noopener">${esc(host)}</a></dd></div>
</dl>
${NOTES[name] ? `<p>${esc(NOTES[name])}</p>\n` : ''}<p><a class="btn" href="${esc(url)}" rel="noopener">Go to the official claim site</a></p>
<h2>How to file</h2>
<ol>
<li>Open the official site above and read who is covered.</li>
<li>Fill in the claim form there. Filing is free.</li>
<li>Save your confirmation number and watch the site for payment dates.</li>
</ol>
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
const urls = [BASE, ...pages.map(p => BASE + p.slug + '/')];
fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`).join('\n')}
</urlset>
`);
// Crawlable links on the home page
const links = `<!--guides--><div aria-label="Settlement guides" role="navigation" style="max-width:1140px;margin:0 auto;padding:28px;font-size:.9rem;line-height:1.9"><b>Closing soon:</b> ${pages.map(p => `<a href="${p.slug}/">${esc(p.r[0])}</a>`).join(' · ')}</div><!--/guides-->`;
let out = html.includes('<!--guides-->') ? html.replace(/<!--guides-->[\s\S]*?<!--\/guides-->/, () => links) : html.replace('<footer', () => links + '\n<footer');
if (!out.includes('rel="canonical"')) out = out.replace('<meta name="theme-color"', `<link rel="canonical" href="${BASE}">\n<meta name="theme-color"`);
out = out.replace(/Free to browse\./g, 'The 12 closing soonest are free to read.');
fs.writeFileSync(path.join(__dirname, 'index.html'), out);
console.log(urls.join('\n'));

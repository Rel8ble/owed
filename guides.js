// Longer guides for Owed. Used by build-pages.js.
module.exports = ({ open, pages, slug, esc, nice, UPDATED, BASE, FREE }) => {
  const link = r => { const p = pages.find(p => p.r === r); return p ? `<a href="../${p.slug}/">${esc(r[0])}</a>` : esc(r[0]); };
  const proof = { y: 'Yes', n: 'Not for the basic claim', '-': 'See official site' };
  const table = rows => `<div class="t"><table><thead><tr><th>Deadline</th><th>Settlement</th><th>Listed payout</th><th>Proof</th></tr></thead><tbody>
${rows.map(r => `<tr><td>${nice(r[3])}</td><td>${link(r)}</td><td>${esc(r[2] === 'Varies' ? 'Varies by claim' : r[2])}</td><td>${proof[r[4]]}</td></tr>`).join('\n')}
</tbody></table></div>`;
  const soon = open.filter(r => r[3] < '2027-02-01');
  const noProof = soon.filter(r => r[4] === 'n');
  const easy = open.filter(r => r[4] === 'n');
  const embed = `<iframe src="${BASE}widget/" title="Class action settlement deadlines" width="100%" height="430" style="border:1px solid #ccc;max-width:480px" loading="lazy"></iframe>`;
  const list = [{
    slug: 'settlements-no-proof-required',
    title: 'Class action settlements with no proof required',
    desc: `${easy.length} open class action settlements where the basic claim does not ask for a receipt, with deadlines and listed payouts.`,
    body: `<p>These ${easy.length} open settlements do not ask for a receipt or other paperwork for the basic claim. Open a linked name to see who qualifies and the official site.</p>
${table(easy)}
<h2>What "no proof" does and does not mean</h2>
<ul><li><b>You still have to qualify.</b> Claim forms are signed under penalty of perjury, and administrators do check claims. If it does not describe you, skip it.</li><li><b>You may still need your notice.</b> Data breach claims often ask for the ID or PIN from the letter or email you were sent.</li><li><b>The top figure often does need paperwork.</b> Where a payout says "up to", the highest amounts are usually for losses you can document. The no-paperwork payment is smaller.</li><li><b>Filing is free.</b> Never pay anyone to send in a claim.</li></ul>
<h2>Keep these after you file</h2>
<ul><li>The confirmation number or a screenshot of the last page.</li><li>The official web address, so you can check for payment dates.</li><li>Any notice you were sent.</li></ul>`
  }, {
    slug: 'embed-settlement-deadlines',
    title: 'Free settlement deadline widget for your blog or site',
    desc: 'Paste one line of code to show the next class action settlement deadlines on your site. Free, and it updates itself.',
    body: `<p>Write about saving money, consumer rights or data breaches? You can show the next settlement deadlines on your page. It is free, needs no account, and updates when our list does.</p>
<h2>Preview</h2>
${embed.replace(' loading="lazy"', '')}
<h2>Copy this code</h2>
<textarea readonly rows="5" aria-label="Embed code" onclick="this.select()" style="width:100%;font:14px/1.5 Consolas,monospace;padding:12px;border:1px solid #11111030;background:#fffdf6">${esc(embed)}</textarea>
<h2>Good to know</h2>
<ul><li>In WordPress, add a Custom HTML block and paste it there.</li><li>Closed settlements drop off the widget on their own.</li><li>The widget itself sets no cookies and has no ads or trackers.</li><li>Names link to pages on Owed, which is where readers find who qualifies and the official site. Some entries are part of our $5 full list.</li></ul>`
  }, {
    slug: 'settlement-deadlines-january-2027',
    title: 'Class action settlement deadlines through January 2027',
    desc: `${soon.length} class action settlements with claim deadlines through January 31, 2027: deadline, listed payout and whether you need proof.`,
    body: `<p>These ${soon.length} settlements stop taking claims on or before January 31, 2027. ${noProof.length} of them do not need receipts for the basic claim. Open a name to see who qualifies and the official site.</p>
${table(soon)}
<h2>Before you file</h2>
<ul><li>Read who qualifies first. Claim forms are signed under penalty of perjury.</li><li>Find your notice. Many data breach claims ask for the ID and PIN printed on it.</li><li>A figure marked "up to" is usually for losses you can document. The no-paperwork payment is often much smaller.</li><li>Do not wait for the last day. Mailed forms usually have to be postmarked by the deadline.</li></ul>
<p>Want a reminder? <a href="../deadlines.ics">Add these deadlines to your calendar</a>. It is free.</p>`
  }, {
    slug: 'is-my-settlement-email-real',
    title: 'Is my class action settlement email or letter real? 7 checks',
    desc: 'How to tell a real class action settlement notice from a scam before you enter any details.',
    body: `<p>Real settlement notices often look like junk mail, and scammers copy them. These checks take about five minutes.</p>
<ol>
<li><b>Do not click the link in the message.</b> Type the settlement's web address yourself, or find it through a news story or the court notice.</li>
<li><b>Look for the case name and number.</b> A real notice names the court, the parties and a case number. Search for them together.</li>
<li><b>Check that other places report the same site.</b> News coverage should list the same web address and the same deadline.</li>
<li><b>Never pay to file.</b> Filing a claim is free. A fee to "release" your money is a scam.</li>
<li><b>Compare the company to your own history.</b> If you never dealt with the company, ask how it would have your details. With data breaches the answer can be a vendor whose name you do not know.</li>
<li><b>Be careful with your Social Security number.</b> Some settlements do ask for tax details when they pay. Only give them on the official site you found yourself.</li>
<li><b>Call the administrator.</b> Use the phone number on the official site, not the one in the message.</li>
</ol>
<h2>Lost your claim ID or PIN?</h2>
<p>Contact the settlement administrator through the official site. They can look up your notice. Many settlements also accept a printed claim form by mail.</p>
<h2>Got a notice for one of these?</h2>
<p>These open settlements list an official site you can compare against your notice.</p>
<ul>${pages.map(p => `<li><a href="../${p.slug}/">${esc(p.r[0])}</a>: ${esc(new URL(p.r[5]).hostname.replace(/^www\./, ''))}</li>`).join('\n')}</ul>`
  }];
  return list.map(g => ({ slug: g.slug, title: g.title, html: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(g.title)}</title>
<meta name="description" content="${esc(g.desc)}">
<link rel="canonical" href="${BASE}${g.slug}/">
<meta property="og:image" content="${BASE}og.png">
<meta name="twitter:card" content="summary_large_image">
<meta property="og:title" content="${esc(g.title)}">
<meta property="og:description" content="${esc(g.desc)}">
<meta property="og:url" content="${BASE}${g.slug}/">
<meta name="theme-color" content="#f2eddf">
<style>
*{box-sizing:border-box;margin:0}
body{font:17px/1.6 "IBM Plex Sans","Segoe UI",system-ui,sans-serif;background:#f2eddf;color:#111110}
main,header,footer{max-width:780px;margin:0 auto;padding:0 22px}
header{padding-top:22px;font-weight:700}header a{text-decoration:none;font-size:1.25rem}
a{color:#1d4f91}h1{font:400 clamp(2rem,6vw,3rem)/1.1 Georgia,serif;margin:34px 0 14px;text-wrap:balance}
h2{font:400 1.5rem/1.2 Georgia,serif;margin:34px 0 8px}li{margin:8px 0}p{margin:10px 0}
.t{overflow-x:auto;margin:22px 0}table{border-collapse:collapse;width:100%;min-width:560px;font-size:.95rem}th,td{text-align:left;padding:10px 12px 10px 0;border-bottom:1px solid #11111030;vertical-align:top}th{color:#4f4c45;font-weight:600}
.btn{display:inline-block;background:#111110;color:#fffdf6;padding:13px 20px;text-decoration:none;font-weight:600;margin:6px 0}
.box{background:#fffdf6;border:1px solid #11111030;padding:20px;margin:34px 0}
footer{font-size:.86rem;color:#4f4c45;padding-top:26px;padding-bottom:44px}
</style>
</head>
<body>
<header><a href="../">Owed</a></header>
<main>
<h1>${esc(g.title)}</h1>
${g.body}
<div class="box">
<h2 style="margin-top:0">See what else is open</h2>
<p>Owed lists ${open.length} open settlements. The ${FREE} closing soonest are free to read. The full list is $5, one time.</p>
<a class="btn" href="../">See the list</a>
</div>
</main>
<footer>Owed is an independent directory. It is not a law firm, the court or the settlement administrator, and it never handles claims or money. Last checked ${nice(UPDATED)}.</footer>
</body>
</html>
` }));
};

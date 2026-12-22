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
  const need = { 'Equifax Credit Score Error': 'Claim ID and PIN', 'ARcare Data Breach': 'Claim ID and PIN', 'DaVita Data Breach': 'ID and PIN', 'Medstreaming (Picis) Data Breach': 'Notice ID and PIN', 'Upgrade Website Tracking': 'Class Member ID', 'DISA Global Solutions Data Breach': 'Class Member ID', 'Doctors Imaging Group Data Breach': 'ID and PIN', 'Academy Mortgage Data Breach': 'Notice ID', 'American Express Robocalls': 'Claimant Identification Number', 'LocalMed Dental Booking Privacy': 'Login ID and PIN (can be requested by email)', 'iHeartMedia Data Breach': 'Login ID and PIN (can be requested by email)', 'Costa Del Mar Sunglasses (Florida)': 'Unique ID and PIN, if you have them', 'GoodRx Data Privacy': 'Optional', 'iPhone Siri and Apple Intelligence': 'Serial number, or your Apple Account email and phone', 'Allstate Structural Damage (Arizona)': 'Policy and claim numbers' };
  const ids = open.filter(r => need[r[0]]);
  const months = [{ ym: '2026-12', slug: 'december-2026', label: 'December 2026' }, { ym: '2027-02', slug: 'february-2027', label: 'February 2027' }, { ym: '2027-03', slug: 'march-2027', label: 'March 2027' }];
  const list = [{
    slug: 'class-action-claim-id-or-pin',
    title: 'Lost your class action claim ID or PIN? How to file without it',
    desc: 'Where to find a class action claim ID or PIN, how to file if you lost the notice, and which open settlements ask for one.',
    body: `<p>Many claim forms stop at the first screen and ask for a claim ID, notice ID or PIN. It comes from the letter, postcard or email that told you about the settlement. Losing it does not always mean you lose your claim.</p>
<h2>Where to look first</h2>
<ul><li><b>Your email, including spam.</b> Search for the company name with the word "settlement", then for "claim ID" and "notice ID".</li><li><b>Postcards and letters.</b> The number is often printed near your name and address.</li><li><b>An old address or email.</b> Notices go to the contact details the company had on file, which may be years out of date.</li></ul>
<h2>If you cannot find it</h2>
<ol><li>Open the official settlement site and look for "I lost my notice", "Contact" or "FAQ".</li><li>Call or email the administrator listed there. Give your name and the address or email you used with that company, and ask for your ID.</li><li>Ask whether a printed claim form is accepted. Some settlements take one by mail without the number.</li><li>Do this well before the deadline. A reply can take days.</li></ol>
<h2>If you never got a notice</h2>
<p>That can mean you are not in the group. In many data breach settlements only people who were sent a notice qualify. Ask the administrator to check, and never make up a number or use someone else's.</p>
<h2>What these open settlements ask for</h2>
<div class="t"><table><thead><tr><th>Deadline</th><th>Settlement</th><th>The form asks for</th></tr></thead><tbody>
${ids.map(r => `<tr><td>${nice(r[3])}</td><td>${link(r)}</td><td>${need[r[0]]}</td></tr>`).join('\n')}
</tbody></table></div>
<p>Anyone who offers to sell you a claim ID, or asks for money to find one, is running a scam.</p>`
  }, {
    slug: 'how-long-do-class-action-settlements-take-to-pay',
    title: 'How long does a class action settlement take to pay out?',
    desc: 'Why class action checks take months after the claim deadline, each step before payment, and how to find the date for yours.',
    body: `<p>Usually months after the claim deadline, and longer if someone appeals. There is no standard date. Payment waits for each of these steps.</p>
<ol>
<li><b>The claim deadline passes.</b> Nobody can work out the shares until all the claims are in.</li>
<li><b>The final approval hearing.</b> A judge decides whether the deal is fair. Courts often move this date.</li>
<li><b>The appeal window.</b> In federal court it is generally 30 days from the final order. State courts set their own.</li>
<li><b>Any appeal.</b> This is the big delay. One objection taken to a higher court can add a year or more.</li>
<li><b>Claims review.</b> The administrator removes duplicates and may ask you to fix a problem. Answer quickly, because those letters have a deadline too.</li>
<li><b>Payment.</b> Checks, PayPal, Venmo or prepaid cards go out, often in batches.</li>
</ol>
<h2>How to find the date for yours</h2>
<ul><li>Open the official site and look for "Important dates", "Updates" or "FAQ".</li><li>Look for the words "final approval" and "effective date". Payment timing is normally counted from the effective date.</li><li>Have your claim number ready if you contact the administrator.</li></ul>
<h2>Do not miss the money</h2>
<ul><li>Moved, or changed your email? Tell the administrator.</li><li>Cash checks quickly. They expire.</li><li>Digital payments often arrive from a company name you will not recognize. Check it against the official site before you click anything.</li></ul>
<h2>Why was it less than the headline?</h2>
<p>Lawyer fees and running costs come out of the fund first, and many funds are then split between everyone who filed. More claims means a smaller share each.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'class-action-settlement-payout-dates',
    title: 'Class action settlement payout dates: who has paid and who is still waiting',
    desc: 'When do Rite Aid, HSHS, AT&T, Google Play, Fortnite, Capital One 360, 23andMe, Kaiser and other settlements pay? Status as of December 21, 2026.',
    body: `<p>Status as of December 21, 2026, for settlements whose claim deadline has passed. Payout timing changes, so always check the official site before you rely on a date. "Reported" means we could not read the official site and the date comes from other sources, named in each line.</p>
<div class="t"><table><thead><tr><th>Settlement</th><th>Claim deadline</th><th>Payment status</th></tr></thead><tbody>
<tr><td>Kaiser Permanente web tracking</td><td>Mar 12, 2026</td><td><b>Paid.</b> The official site said on Nov 20, 2026 that checks and electronic payment emails have been sent.</td></tr>
<tr><td>23andMe data breach</td><td>Feb 17, 2026</td><td><b>Paid</b> (reported). Payments went out Sept 29 to 30, 2026, per the administrator as quoted in two news reports. Some claims were still under review in October.</td></tr>
<tr><td>Apple Siri (Lopez, $95M)</td><td>Jul 2, 2025</td><td><b>Paid</b> (reported). Payments started Jan 23, 2026, per local news reports. This is not the newer Siri and Apple Intelligence case, which is still open to claims.</td></tr>
<tr><td>Harvard Pilgrim Health Care data breach</td><td>Aug 25, 2025</td><td><b>Reported paid</b>, starting Dec 3, 2025, per ClaimDepot only. Final approval was Aug 4, 2025.</td></tr>
<tr><td>Arthur J. Gallagher data breach</td><td>Feb 10, 2025</td><td><b>Reported paid</b> in December 2025, per ClaimDepot only.</td></tr>
<tr><td>Avast (FTC refunds)</td><td>Jun 5, 2025</td><td><b>Paid.</b> The FTC says refunds went out in December 2025 and October 2026 and all available funds have been sent.</td></tr>
<tr><td>Fortnite / Epic Games (FTC refunds)</td><td>Jul 9, 2025</td><td><b>Paying in rounds.</b> The FTC sent rounds in December 2024 and June 2025 and says more payments are expected. No date given for the next one.</td></tr>
<tr><td>Rite Aid data breach ($6.8M)</td><td>Jul 7, 2025</td><td><b>Waiting, no payment date announced.</b> Final approval was granted July 2025. See <a href="../rite-aid-settlement-payout-date/">Rite Aid details</a>. The settlement website no longer loads, and we found no report of payments as of December 2026.</td></tr>
<tr><td>HSHS (Hospital Sisters) data breach ($7.6M)</td><td>Nov 14, 2025</td><td><b>Waiting, no payment date announced.</b> Final approval was granted Dec 10, 2025. The settlement website no longer loads, and we found no report of payments as of December 2026.</td></tr>
<tr><td>Google Play Store (state attorneys general, $700M)</td><td>No claim needed for most people</td><td><b>Waiting.</b> Final order signed Aug 18, 2026. As of early December the settlement site said payments had not started, per two reports. Payments go out automatically by PayPal or Venmo.</td></tr>
<tr><td>AT&amp;T data breach ($177M)</td><td>Dec 18, 2025</td><td><b>Waiting.</b> Final approval Oct 2, 2026, but objectors can still appeal. The administrator said in November that payments are not expected in 2026.</td></tr>
<tr><td>Capital One 360 Savings ($425M)</td><td>Elections closed</td><td><b>Waiting on an appeal</b> filed June 2026. The administrator warns payment may be delayed over a year.</td></tr>
<tr><td>Google Assistant privacy ($68M)</td><td>Aug 27, 2026</td><td><b>Waiting.</b> Final approval Oct 13, 2026. No payment date announced yet.</td></tr>
<tr><td>Amazon Prime (FTC refunds, not a class action)</td><td>Jul 27, 2026</td><td><b>Paying in rounds.</b> The FTC says refunds will arrive by April 2027. Payments expire 60 days after they are sent.</td></tr>
</tbody></table></div>
<h2>Why yours has not arrived</h2>
<ul><li><b>An appeal.</b> One objector can hold up every payment for a year or more.</li><li><b>Your claim was flagged.</b> Look for a "deficiency" letter or email asking you to fix something. It has its own deadline.</li><li><b>Old contact details.</b> Tell the administrator if you moved or changed your email.</li><li><b>The email looked like spam.</b> Digital payments often come from a company name you do not know. See <a href="../is-my-settlement-email-real/">how to check a settlement email</a>.</li></ul>
<p>Background on each step: <a href="../how-long-do-class-action-settlements-take-to-pay/">how long settlements take to pay</a>. Owed is not a law firm and is not affiliated with any company listed.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'rite-aid-settlement-payout-date',
    title: 'Rite Aid settlement payout date: what we know',
    desc: 'No payment date has been announced for the $6.8 million Rite Aid data breach settlement as of December 21, 2026. Status, estimated amount and who to call.',
    body: `<p><b>Short answer:</b> as of December 21, 2026, we found no announced payout date for the $6.8 million Rite Aid data breach settlement, and no report that payments have gone out.</p>
<h2>Where it stands</h2>
<ul><li><b>Claims closed</b> on July 7, 2025. There is no way to file now.</li><li><b>The court approved the settlement</b> on July 30, 2025 (Bianucci v. Rite Aid, No. 2:24-cv-3356, federal court in Pennsylvania), according to <a href="https://shublawyers.com/news/breaking-news/rite-aid-data-breach-final-approval-of-6-8-million-settlement/" rel="noopener">a law firm for the class</a>. In August 2025 that firm said payments might come later that year.</li><li><b>The official site, riteaiddatasettlement.com, did not load</b> when we tried it on December 21, 2026.</li></ul>
<h2>When payments are supposed to go out</h2>
<p>The settlement agreement calls for payment within 30 days after the approval becomes final or all claims have been processed, whichever is later, according to <a href="https://settlementinsight.com/rite-aid-settlement-payout-date" rel="noopener">Settlement Insight</a>, which read the agreement. Neither date has been made public that we could find. Be careful with any site that names an exact day without quoting the administrator or the court.</p>
<h2>How much it may pay</h2>
<p>The same report cites Bloomberg Law figures from the approval: about $38.28 for most cash claims and about twice that for California residents. These are estimates, not confirmed payments. Losses backed by documents could be claimed up to $10,000.</p>
<h2>Who to ask</h2>
<p>The administrator is Kroll Settlement Administration. The phone line listed for this settlement is (833) 421-7672, and the mailing address is Rite Aid Data Breach Settlement Administrator, c/o Kroll Settlement Administration LLC, PO Box 225391, New York, NY 10150-5391. Write to them if you have moved since you filed.</p>
<h2>Watch for scams</h2>
<p>Nobody needs a fee, a password or a one-time code to send you a settlement payment. See <a href="../is-my-settlement-email-real/">how to check a settlement email</a>.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with Rite Aid or Kroll.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'liberty-mutual-settlement-deadline',
    title: 'Liberty Mutual settlement deadline: which one is still open',
    desc: 'The Liberty Mutual and Safeco Texas depreciation settlement takes claims until March 17, 2027. Who qualifies, what it pays, and which others have closed.',
    body: `<p><b>Short answer:</b> one Liberty Mutual settlement we found is still taking claims. It is for Texas property policyholders and closes <b>March 17, 2027</b>. Checked December 21, 2026.</p>
<div class="t"><table><thead><tr><th>Settlement</th><th>Claim deadline</th><th>Status</th></tr></thead><tbody>
<tr><td>Texas depreciation (Liberty Mutual and Safeco)</td><td>March 17, 2027</td><td><b>Open</b></td></tr>
<tr><td>California homeowners not renewed ($9.9M)</td><td>None</td><td><b>No claim form.</b> Payments would be automatic. The court gave early approval on Nov 24, 2026; no final hearing date was published as of early December.</td></tr>
<tr><td>401(k) plan ($13.4M)</td><td>Aug 22, 2026</td><td>Closed</td></tr>
<tr><td>New Mexico underinsured motorist ($6.5M)</td><td>Apr 30, 2026</td><td>Closed</td></tr>
</tbody></table></div>
<h2>Who qualifies for the Texas one</h2>
<ul><li>You had a personal property policy in Texas from Liberty Mutual Personal Insurance Company, Liberty Insurance Corporation or Safeco Insurance Company of Indiana.</li><li>You made a claim for structural damage between May 25, 2020 and May 5, 2025.</li><li>Labor or similar costs were taken off your payment as depreciation, or that pushed your loss below the deductible.</li></ul>
<p>Some policies are excluded, such as those that clearly allowed labor depreciation. The notice has the full list.</p>
<h2>What it pays</h2>
<ul><li><b>Never paid back to you:</b> 51.5% of the amount withheld, plus 4.875% simple interest.</li><li><b>Paid back later:</b> a flat $25 to $500, depending on how much was withheld.</li></ul>
<h2>How to file</h2>
<ol><li>Find the claim form mailed to you. It has your Unique ID and PIN.</li><li>File at the official site, <a href="https://www.cortinasdepreciationsettlement.com/" rel="noopener">cortinasdepreciationsettlement.com</a>, or mail the signed form, postmarked by March 17, 2027.</li><li>No form? Ask the administrator through the official site or at 877-318-7647.</li></ol>
<p>The final approval hearing was set for December 17, 2026. We have not seen the result yet. Nothing is paid until the court approves it and any appeals end.</p>
<p>These facts come from the court notice and settlement news sites. Only file if you truly qualify. Owed is not a law firm and is not affiliated with Liberty Mutual or Safeco.</p>
<h2>Other open settlements</h2>
${table(open.slice(0, 8))}`
  }, {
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
<p>Already filed and waiting for money? See <a href="../class-action-settlement-payout-dates/">payout dates for settlements that have closed</a>, including <a href="../rite-aid-settlement-payout-date/">Rite Aid</a>, HSHS, Harvard Pilgrim and AT&amp;T.</p>
${table(soon)}
<h2>Before you file</h2>
<ul><li>Read who qualifies first. Claim forms are signed under penalty of perjury.</li><li>Find your notice. Many data breach claims ask for the ID and PIN printed on it.</li><li>A figure marked "up to" is usually for losses you can document. The no-paperwork payment is often much smaller.</li><li>Do not wait for the last day. Mailed forms usually have to be postmarked by the deadline.</li></ul>
<p>Want a reminder? <a href="../deadlines.ics">Add these deadlines to your calendar</a>. It is free.</p>`
  }, ...months.map(m => {
    const rows = open.filter(r => r[3].startsWith(m.ym));
    const np = rows.filter(r => r[4] === 'n');
    return {
      slug: `settlement-deadlines-${m.slug}`,
      title: `Class action settlement deadlines in ${m.label}`,
      desc: `${rows.length} open class action settlements with claim deadlines in ${m.label}: the date, listed payout and whether you need proof.`,
      body: `<p>${rows.length ? `These ${rows.length} settlements stop taking claims during ${m.label}. ${np.length} of them do not need receipts for the basic claim.` : `No open settlement on our list closes in ${m.label} right now.`} Open a name to see who qualifies and the official claim site.</p>
${rows.length ? table(rows) : ''}
<h2>Before you file</h2>
<ul><li>Read who qualifies first. Claim forms are signed under penalty of perjury.</li><li>Find your notice. Many data breach claims ask for the ID and PIN printed on it.</li><li>A figure marked "up to" is usually for losses you can document. The no-paperwork payment is often much smaller.</li><li>Do not wait for the last day. Mailed forms usually have to be postmarked by the deadline.</li></ul>
<h2>Other months</h2>
<ul>${months.filter(o => o !== m).map(o => `<li><a href="../settlement-deadlines-${o.slug}/">Deadlines in ${o.label}</a></li>`).join('')}<li><a href="../settlement-deadlines-january-2027/">Everything closing through January 2027</a></li></ul>
<p>Want a reminder? <a href="../deadlines.ics">Add these deadlines to your calendar</a>. It is free.</p>`
    };
  }), {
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

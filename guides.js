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
  const need = { 'Equifax Credit Score Error': 'Claim ID and PIN', 'ARcare Data Breach': 'Claim ID and PIN', 'DaVita Data Breach': 'ID and PIN', 'Medstreaming (Picis) Data Breach': 'Notice ID and PIN', 'Upgrade Website Tracking': 'Class Member ID', 'DISA Global Solutions Data Breach': 'Class Member ID', 'Doctors Imaging Group Data Breach': 'ID and PIN', 'Academy Mortgage Data Breach': 'Notice ID', 'American Express Robocalls': 'Claimant Identification Number', 'LocalMed Dental Booking Privacy': 'Login ID and PIN (can be requested by email)', 'iHeartMedia Data Breach': 'Login ID and PIN (can be requested by email)', 'Costa Del Mar Sunglasses (Florida)': 'Unique ID and PIN, if you have them', 'Barton Gilman Law Firm Data Breach': 'Unique ID and PIN', 'ExpressVPN Automatic Renewals (California)': 'Notice ID', 'GoodRx Data Privacy': 'Optional', 'iPhone Siri and Apple Intelligence': 'Serial number, or your Apple Account email and phone', 'Allstate Structural Damage (Arizona)': 'Policy and claim numbers' };
  const ids = open.filter(r => need[r[0]]);
  const months = [{ ym: '2026-12', slug: 'december-2026', label: 'December 2026' }, { ym: '2027-02', slug: 'february-2027', label: 'February 2027' }, { ym: '2027-03', slug: 'march-2027', label: 'March 2027' }];
  const list = [{
    slug: 'what-is-this-settlement-payment',
    title: 'What is this settlement payment? Look up a check, Zelle or PayPal deposit',
    desc: 'Got a check, Zelle or PayPal payment from a settlement you do not recognize? Type the name or exact amount to see which class action it matches and how to check it is real.',
    body: ''
  }, {
    slug: 'super-ego-holding-lawsuit-payout-date',
    title: 'Super Ego lawsuit payout date: no claim form yet, tentative settlement reported',
    desc: 'The Super Ego Holding truck driver lawsuit has no payout date and no claim form. A tentative settlement was reported for December 11, 2026. What has to happen before drivers are paid.',
    body: `<p><b>Short answer:</b> there is <b>no payout date and no claim form</b>. One report, <a href="https://www.talkingwreckless.com/p/were-all-a-little-clyde-especially" rel="noopener">The Tea, December 25, 2026</a>, says the two sides reached a <b>tentative settlement on December 11, 2026</b>. It gives no amount, and we found no second source or court document that confirms it. Checked December 26, 2026.</p>
<p>The case is Atkinson v. Super Ego Holding, LLC, No. 1:22-cv-04127, in federal court in Chicago. The drivers' lawyers run a <a href="https://superegoclassaction.com/" rel="noopener">case website</a>. When we read it on December 26, its latest status report was from August 2025 and it did not mention a settlement.</p>
<h2>Where the case stands</h2>
<div class="t"><table><thead><tr><th>Date</th><th>What happened</th><th>Source</th></tr></thead><tbody>
<tr><td>August 5, 2022</td><td>Lawsuit filed</td><td>Case website</td></tr>
<tr><td>August 6, 2025</td><td>Third amended complaint filed</td><td>Case website</td></tr>
<tr><td>Mid-September 2026</td><td>All-day settlement conference, reported to have made significant progress</td><td><a href="https://lawfold.com/super-ego-holding-lawsuit/" rel="noopener">Lawfold</a></td></tr>
<tr><td>September 15, 2026</td><td>Judge dismissed several claims against the chief executive personally. The companies stayed in the case</td><td><a href="https://landline.media/super-ego-ceo-sheds-some-claims-in-driver-led-class-action-lawsuit/" rel="noopener">Land Line</a></td></tr>
<tr><td>December 11, 2026</td><td>Tentative settlement</td><td>One report, The Tea</td></tr></tbody></table></div>
<h2>What the drivers say</h2>
<p>Drivers say they were promised 88% of each load, then shown altered paperwork with a lower price. They also challenge deductions from their pay. These are allegations. The companies contest them, and no court has ruled that they happened. Super Ego says it leases equipment and that the carriers employ the drivers.</p>
<h2>Who the lawsuit is about</h2>
<p>The case website describes truckers who were paid a percentage of the load and worked for one of these carriers:</p>
<ul><li>Kordun Express, Inc.</li><li>Floyd, Inc.</li><li>Rocket Expediting LLC</li><li>Haidar Dawood LLC</li><li>Trytime Transport Inc.</li><li>Windy City National Trans, Inc.</li><li>Jordan Holdings, Inc., doing business as JHI Transport</li><li>Twin Carrier, LLC</li></ul>
<p>The site gives a start date of August 5, 2012. A final settlement could use different dates or a different group.</p>
<h2>What has to happen before anyone is paid</h2>
<ol><li>The two sides sign a full agreement and file it.</li><li>A judge gives early approval, and drivers are sent a notice. The notice says whether you need to file a claim.</li><li>The judge holds a final hearing.</li><li>The time to appeal runs out, and any appeal is settled.</li></ol>
<p>That usually takes many months. See <a href="../how-long-do-class-action-settlements-take-to-pay/">how long settlements take to pay</a>.</p>
<h2>What drivers can do now</h2>
<ul><li>Keep lease agreements, weekly settlement statements, load confirmation sheets, fuel receipts and 1099s.</li><li>Ask the drivers' lawyers through the case website whether you are covered, and give them your current address. Hughes Socol Piers Resnick and Dym in Chicago is one of the firms.</li><li>Do not pay anyone who offers to file a claim. There is no claim to file yet.</li></ul>
<h2>The insurance money is a separate case</h2>
<p>On December 10, 2026, nine drivers and the estate of a tenth asked to join a different case in DuPage County, Illinois, North River Insurance v. Super Ego Holding, No. 2023LA000108. It is about $12.9 million in insurance premiums that they say came out of drivers' pay. As of a <a href="https://www.talkingwreckless.com/p/super-ego-drivers-want-the-129-million" rel="noopener">December 14 report</a>, the judge had not ruled, and nothing is being paid.</p>
<p>Owed is not a law firm and is not affiliated with Super Ego, the drivers or their lawyers.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>.</p>
<h2>Settlements that are open now</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'amazon-prime-dc-settlement-refund',
    title: 'Amazon Prime DC settlement refund: who gets paid and how to pick your payment',
    desc: 'Amazon Prime refunds for DC ZIP codes 20019 and 20020 opened on December 23, 2026. Who is covered, the real email address, the May 20, 2027 date and when the money comes.',
    body: `<p><b>Short answer:</b> if you paid for Amazon Prime with a default delivery address in DC ZIP code <b>20019 or 20020</b> between June 9, 2022 and April 5, 2026, you may get part of your Prime fees back. Notices are going out now. Pick a payment method and the refund comes <b>within 60 days</b>. This is from the <a href="https://oag.dc.gov/release/attorney-general-schwalb-announces-amazon-prime" rel="noopener">DC Attorney General's announcement of December 23, 2026</a>. Checked December 26, 2026.</p>
<h2>Who is covered</h2>
<ul><li>You were a paid Prime member with a default delivery address in 20019 or 20020 at some point in those dates.</li><li>You paid more than $5 for Prime in that time.</li></ul>
<p>Moved away since, or canceled Prime? The Attorney General says current and former members are being notified.</p>
<h2>Why Amazon is paying</h2>
<p>The Attorney General sued in 2024, saying Amazon left these two ZIP codes out of its own faster delivery service without telling people, while still charging the full Prime price. Amazon agreed to pay $7.25 million in refunds and $1 million in penalties.</p>
<h2>What to do</h2>
<ol><li>Search the email account tied to your Prime membership for the subject line <b>"DC Prime Subscription Settlement"</b>. The Attorney General says the real sender is dcsubscriptionsettlement@e.epiqnotice.com.</li><li>No email? Check your paper mail. Letters go to people with no email on file or whose email bounced.</li><li>Type the official address yourself: <a href="https://www.dcsubscriptionsettlement.com/" rel="noopener">dcsubscriptionsettlement.com</a>. Enter the ID and PIN from your notice and choose how you want to be paid.</li><li>No notice, but you think you are covered? Write to admin@dcsubscriptionsettlement.com.</li></ol>
<h2>Dates to know</h2>
<div class="t"><table><thead><tr><th>When</th><th>What happens</th></tr></thead><tbody>
<tr><td>Now</td><td>Notices are being sent and payment choices are open</td></tr>
<tr><td>Within 60 days of your choice</td><td>Your refund is sent</td></tr>
<tr><td>May 20, 2027</td><td>Last day to choose, per the <a href="https://www.classaction.org/media/amazon-prime-dc-delivery-settlement-notice-2026.pdf" rel="noopener">settlement notice</a></td></tr>
<tr><td>May 2027</td><td>If you did nothing, the administrator tries your Prime account or mails a check to your last known address</td></tr></tbody></table></div>
<h2>How much will I get?</h2>
<p>Part of the Prime fees you paid while the delivery exclusion was in place, so it differs by person. Your notice shows your amount.</p>
<h2>This is not the national Amazon refund</h2>
<p>Two other Amazon payouts are easy to mix up with this one. The FTC's Amazon Prime refunds are about sign-ups and cancellations and cover the whole country. The <a href="../amazon-returns-and-refunds-settlement/">Amazon returns and refunds settlement</a> is about missing refunds. Being in one does not put you in another.</p>
<h2>Watch for fakes</h2>
<p>You never pay to receive this refund, and nobody needs your Amazon password. See <a href="../is-my-settlement-email-real/">7 checks for a settlement email</a>.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with Amazon, the Attorney General or the administrator.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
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
    desc: 'When do DoorDash NYC, NCAA volunteer coach, PPL CDPAP, Travel Guard, Allianz, YouTube Face Blur, Aidvantage, Cencora, SunTrust, Google cellular data, T-Mobile, ATM fee, Blue Cross, AT&T, Rite Aid, Kaiser and other settlements pay? Updated December 27, 2026.',
    body: `<p>Last updated December 27, 2026, for settlements whose claim deadline has passed. Payout timing changes, so always check the official site before you rely on a date. "Reported" means we could not read the official site and the date comes from other sources, named in each line.</p>
<div class="t"><table><thead><tr><th>Settlement</th><th>Claim deadline</th><th>Payment status</th></tr></thead><tbody>
<tr><td>T-Mobile 2021 data breach ($350M)</td><td>Closed</td><td><b>Second payment sent</b> Nov 30, 2026 (reported). The deadline to ask for a reissue is reported as <b>Dec 30, 2026</b>. See <a href="../t-mobile-settlement-second-payment/">T-Mobile details</a>.</td></tr>
<tr><td>DoorDash delivery workers, New York City ($131.5M)</td><td>No claim needed. Choose payment by Jan 27, 2027</td><td><b>Paying now.</b> Electronic payments began Dec 18, 2026, per the city. Checks follow in February 2027. See <a href="../doordash-nyc-settlement-payout-date/">DoorDash details</a>.</td></tr>
<tr><td>Cash App security ($15M)</td><td>Nov 18, 2024</td><td><b>Paying now.</b> The <a href="https://cashappsecuritysettlement.com/" rel="noopener">official site</a> says payments began Oct 7, 2026 and are ongoing.</td></tr>
<tr><td>YouTube Face Blur, Illinois ($6M)</td><td>Nov 30, 2025</td><td><b>Second payment sent</b> (reported). About $1,000 from Nov 25, 2026, after $991.86 in May. See <a href="../youtube-face-blur-settlement-second-payment/">YouTube Face Blur details</a>.</td></tr>
<tr><td>Hetero, Aurobindo and Vivimed blood pressure pills ($15.26M)</td><td>Jun 2, 2026</td><td><b>Paying</b> since Dec 2, 2026 (reported). Two people showed $321.30 and $514.08 by Venmo. See <a href="../hetero-aurobindo-vivimed-settlement-payment/">what this payment is</a>.</td></tr>
<tr><td>Werner truck drivers ($18M)</td><td>No claim needed</td><td><b>Checks going out</b> (one report, OpenClassActions, citing Werner's quarterly filing). Approved Jul 24, 2026. $20 or $40 base plus a share for weeks worked. The administrator is Atticus.</td></tr>
<tr><td>Cencora / Lash Group data breach ($40M)</td><td>Jan 19, 2026</td><td><b>Paying</b> (one report, OpenClassActions). Electronic payments Nov 30, 2026, with paper checks planned for Dec 8. See <a href="../cencora-settlement-payout-date/">Cencora details</a>.</td></tr>
<tr><td>Aidvantage robocalls, Knox v. Maximus ($3M)</td><td>Aug 24, 2026</td><td><b>Checks issued</b> Dec 11, 2026 (reported by OpenClassActions and ClaimDepot). One check was $1,148.77. See <a href="../aidvantage-settlement-check-knox-v-maximus/">Aidvantage details</a>.</td></tr>
<tr><td>NCAA volunteer coaches, all sports but baseball ($303M)</td><td>Jun 2, 2026</td><td><b>First of three payments expected mid-December 2026</b>, per the <a href="https://ncaavolunteercoachlawsuit.com/home/" rel="noopener">official site</a>, which had not confirmed it was sent on Dec 27. Tax and bank forms are due <b>Jan 13, 2027</b>. See <a href="../ncaa-volunteer-coach-settlement-payout-date/">NCAA details</a>.</td></tr>
<tr><td>PPL home care workers, New York CDPAP ($162M)</td><td>No claim needed</td><td><b>Expected early 2027</b>, per the workers' lawyers. Approved in November 2026, about $680 on average. See <a href="../ppl-cdpap-settlement-payout-date/">PPL details</a>.</td></tr>
<tr><td>Travel Guard travel insurance fees, California and Washington ($24M)</td><td>Aug 13, 2024</td><td><b>Due by Jan 7, 2027.</b> The <a href="https://www.travelfeesettlement.com/" rel="noopener">official site</a> says the settlement took effect Nov 23, 2026, after an appeal ended. See <a href="../travel-guard-settlement-payout-date/">Travel Guard details</a>.</td></tr>
<tr><td>Allianz travel insurance fees (California and Washington)</td><td>Apr 11, 2024</td><td><b>Due by Jan 22, 2027.</b> The <a href="https://assistancefeesettlement.com/" rel="noopener">official site</a> says the settlement took effect Nov 23, 2026, after an appeal ended. See <a href="../allianz-settlement-payout-date/">how the amount is worked out</a>.</td></tr>
<tr><td>Blue Cross Blue Shield subscribers ($2.67B)</td><td>Nov 5, 2021</td><td><b>First payments started</b> May 11, 2026, per the <a href="https://www.bcbssettlement.com/" rel="noopener">official site</a>, which has a claim status page. We found no date for the end of the round.</td></tr>
<tr><td>ATM fees, Visa and Mastercard ($197.5M)</td><td>Jan 22, 2025</td><td><b>Digital payments canceled.</b> They went out April to June 2026, and the <a href="https://atmclassaction.com/" rel="noopener">official site</a> now says all have been canceled, with no new date. See <a href="../atm-surcharge-settlement-payout-date/">ATM settlement details</a>.</td></tr>
<tr><td>SunTrust overdraft fees, Georgia ($240M maximum)</td><td>Sep 14, 2026</td><td><b>Paying now.</b> Payments began Nov 25, 2026 by check and Zelle, per the official site. Amounts differ by account. See <a href="../suntrust-overdraft-settlement-payout-date/">SunTrust details</a>.</td></tr>
<tr><td>Google cellular data, California Android users ($350M)</td><td>No claim needed</td><td><b>Paying</b> (reported). People show $14.27 by Zelle and PayPal since Dec 9, 2026. See <a href="../cellular-data-class-action-settlement-payment/">the $14.27 payment explained</a>.</td></tr>
<tr><td>Google cellular data, other states ($135M)</td><td>No claim needed</td><td><b>Waiting on appeals</b> (one report, Settlement Insight). Approved Aug 21, 2026.</td></tr>
<tr><td>People Data Labs, Colorado cell numbers ($6.36M)</td><td>Sep 29, 2026</td><td><b>Appears to have started</b> (one report, OpenClassActions). One person showed $382.27 by PayPal dated Dec 11, 2026. See <a href="../people-data-labs-settlement-payout-date/">People Data Labs details</a>.</td></tr>
<tr><td>Poppi soda ($8.9M)</td><td>Sep 26, 2025</td><td><b>Appears to have started</b> about Dec 1, 2026 (one report, OpenClassActions). People show small amounts such as $1.98 and $5.30. See <a href="../poppi-settlement-payout-date/">Poppi details</a>.</td></tr>
<tr><td>Zantac (GSK, Pfizer, Sanofi)</td><td>No public claim form</td><td><b>No public date.</b> Paid privately through each person's law firm. See <a href="../zantac-settlement-payout-date/">Zantac details</a>.</td></tr>
<tr><td>Oracle privacy ($115M)</td><td>Oct 17, 2024</td><td><b>Paid or finishing.</b> The <a href="https://www.katzprivacysettlement.com/" rel="noopener">official site</a> gives $37.42 per valid claim, with payments due to finish by Dec 7, 2026.</td></tr>
<tr><td>Equifax 2017 data breach</td><td>Jan 22, 2024</td><td><b>Final payments sent</b> in late 2024, per Equifax. See <a href="../equifax-settlement-payout-date/">Equifax details</a>.</td></tr>
<tr><td>Kaiser Permanente web tracking</td><td>Mar 12, 2026</td><td><b>Paid.</b> The official site said on Nov 20, 2026 that checks and electronic payment emails have been sent. See <a href="../kaiser-settlement-payout-date/">Kaiser details</a>.</td></tr>
<tr><td>23andMe data breach</td><td>Feb 17, 2026</td><td><b>Paid</b> (reported). Payments went out Sept 29 to 30, 2026, per the administrator as quoted in two news reports. Some claims were still under review in October.</td></tr>
<tr><td>Apple Siri (Lopez, $95M)</td><td>Jul 2, 2025</td><td><b>Paid</b> (reported). Payments started Jan 23, 2026, per local news reports. This is not the newer Siri and Apple Intelligence case in the next line.</td></tr>
<tr><td>Apple Siri and Apple Intelligence (iPhone 15 Pro and 16, $250M)</td><td>Dec 21, 2026</td><td><b>Waiting.</b> The final approval hearing is set for Feb 24, 2027. Nothing can be paid before that. See <a href="../iphone-siri-and-apple-intelligence-settlement/">Siri settlement details</a>.</td></tr>
<tr><td>Harvard Pilgrim Health Care data breach</td><td>Aug 25, 2025</td><td><b>Paid out.</b> The official site lists an approximate payment date of Dec 3, 2025 and speaks of the money as distributed. See <a href="../harvard-pilgrim-settlement-payout-date/">Harvard Pilgrim details</a>.</td></tr>
<tr><td>Arthur J. Gallagher data breach</td><td>Feb 10, 2025</td><td><b>Unclear.</b> Two trackers disagree: one says payments went out in December 2025, the other says the official site still described payment as ahead in December 2026. See <a href="../arthur-j-gallagher-data-breach-payout-date/">Gallagher details</a>.</td></tr>
<tr><td>Avast (FTC refunds)</td><td>Jun 5, 2025</td><td><b>Paid.</b> The FTC says refunds went out in December 2025 and October 2026 and all available funds have been sent.</td></tr>
<tr><td>Fortnite / Epic Games (FTC refunds)</td><td>Jul 9, 2025</td><td><b>Paying in rounds.</b> The FTC sent rounds in December 2024 and June 2025 and says more payments are expected. No date given for the next one.</td></tr>
<tr><td>Rite Aid data breach ($6.8M)</td><td>Jul 7, 2025</td><td><b>Waiting, no payment date announced.</b> Final approval was granted July 2025. See <a href="../rite-aid-settlement-payout-date/">Rite Aid details</a>. The settlement website no longer loads, and we found no report of payments as of December 2026.</td></tr>
<tr><td><a href="../hshs-settlement-payout-date/">HSHS (Hospital Sisters) data breach</a> ($7.6M)</td><td>Nov 14, 2025</td><td><b>Unclear.</b> Approved Dec 10, 2025. We found no official payment announcement, but unverified reader comments under local news stories suggest some payments may have gone out in 2026. The settlement website no longer loads. The court notice lists the administrator at (844) 496-1105.</td></tr>
<tr><td>Google Play Store (state attorneys general, $700M)</td><td>No claim needed for most people</td><td><b>Waiting.</b> Final order signed Aug 18, 2026. As of early December the settlement site said payments had not started, per two reports. Payments go out automatically by PayPal or Venmo.</td></tr>
<tr><td>AT&amp;T data breach ($177M)</td><td>Dec 18, 2025</td><td><b>Waiting.</b> Approved Oct 2, 2026, but on Dec 16 the court said it had not yet entered a final judgment. The administrator said in November that payments are not expected in 2026. See <a href="../att-data-breach-settlement-payout-date/">AT&amp;T details</a>.</td></tr>
<tr><td>Super Ego Holding truck drivers</td><td>No claim form yet</td><td><b>No payout date.</b> One report says a tentative settlement was reached Dec 11, 2026. Nothing has been approved. See <a href="../super-ego-holding-lawsuit-payout-date/">Super Ego details</a>.</td></tr>
<tr><td>Capital One 360 Savings ($425M)</td><td>Elections closed</td><td><b>Waiting on an appeal</b> filed June 2026. The administrator warns payment may be delayed over a year.</td></tr>
<tr><td>Google Assistant privacy ($68M)</td><td>Aug 27, 2026</td><td><b>Waiting.</b> Final approval Oct 13, 2026. No payment date announced yet.</td></tr>
<tr><td>Amazon Prime delivery, Washington DC ($7.25M)</td><td>No claim form. Choose payment by May 20, 2027</td><td><b>Refunds open</b> since Dec 23, 2026, per the DC Attorney General. Sent within 60 days of choosing a payment method. See <a href="../amazon-prime-dc-settlement-refund/">DC Prime details</a>.</td></tr>
<tr><td>Amazon Prime (FTC refunds, not a class action)</td><td>Jul 27, 2026</td><td><b>Paying in rounds.</b> The FTC says refunds will arrive by April 2027. Payments expire 60 days after they are sent.</td></tr>
</tbody></table></div>
<h2>Why yours has not arrived</h2>
<ul><li><b>An appeal.</b> One objector can hold up every payment for a year or more.</li><li><b>Your claim was flagged.</b> Look for a "deficiency" letter or email asking you to fix something. It has its own deadline.</li><li><b>Old contact details.</b> Tell the administrator if you moved or changed your email.</li><li><b>The email looked like spam.</b> Digital payments often come from a company name you do not know. See <a href="../is-my-settlement-email-real/">how to check a settlement email</a>.</li></ul>
<p>Background on each step: <a href="../how-long-do-class-action-settlements-take-to-pay/">how long settlements take to pay</a>. Owed is not a law firm and is not affiliated with any company listed.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 't-mobile-settlement-second-payment',
    title: 'T-Mobile settlement second payment: missing yours? The reported cutoff is December 30',
    desc: 'A second T-Mobile data breach payment went out November 30, 2026. Who got it, the reported $108 amount, and the reported December 30 deadline to ask for a reissue.',
    body: `<p><b>Short answer:</b> a second payment from the $350 million T-Mobile data breach settlement went out on <b>November 30, 2026</b>. If yours failed or never came, the deadline to ask for a reissue is reported as <b>December 30, 2026</b>. Checked December 24, 2026.</p>
<p>The official site, <a href="https://www.t-mobilesettlement.com/" rel="noopener">t-mobilesettlement.com</a>, blocks automated reading, so these facts come from two reports that quote it: <a href="https://www.androidauthority.com/t-mobile-data-breach-settlement-second-payout-3741921/" rel="noopener">Android Authority</a> and <a href="https://openclassactions.com/news/data-breaches/t-mobile-data-breach-settlement-residual-payment-november-2026.php" rel="noopener">OpenClassActions</a>. Confirm the dates there before you rely on them.</p>
<h2>Who got the second payment</h2>
<ul><li>People who filed a claim over the August 2021 breach. You did not have to do anything new.</li><li>OpenClassActions says only people whose first payment was delivered were included.</li><li>It came the same way as the first one, for example Zelle, direct deposit or a virtual prepaid card.</li></ul>
<h2>How much?</h2>
<p>The administrator has not published an amount. Many people report getting $108. That comes from consumer posts and one emailed notice, not from an official source, and yours may differ.</p>
<h2>If yours is missing</h2>
<ol><li>Search your email, including spam, for "T-Mobile Data Breach Settlement" and "prepaid". Prepaid cards have been redeemed through MyPrepaidCenter.</li><li>Check the account or app that received your first payment, around November 30.</li><li>Moved, or closed that account? Open the official site yourself and use its contact details to ask for a reissue. Do it before December 30.</li><li>Have your claim number and your current address ready.</li></ol>
<h2>Dates to know</h2>
<div class="t"><table><thead><tr><th>Date</th><th>What happens</th></tr></thead><tbody>
<tr><td>November 30, 2026</td><td>Second payment sent</td></tr><tr><td>December 30, 2026</td><td>Last day to ask for a reissue (one report)</td></tr><tr><td>January 29, 2027</td><td>Uncashed checks from this round become void (one report)</td></tr></tbody></table></div>
<h2>Can I still file a claim?</h2>
<p>No. Claims are closed, and this round did not reopen them.</p>
<h2>Watch for scams</h2>
<p>Nobody needs a fee, a password or a one-time code to send you a settlement payment. See <a href="../is-my-settlement-email-real/">how to check a settlement email</a>.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with T-Mobile.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'atm-surcharge-settlement-payout-date',
    title: 'ATM settlement payout date: why the digital payments were canceled',
    desc: 'The $197.5M Visa and Mastercard ATM settlement paid from April to June 2026, then canceled its digital payments. What the official site says, and which ATM claim is still open.',
    body: `<p><b>Short answer:</b> the $197.5 million Visa and Mastercard ATM fee settlement sent digital payments between April and June 2026. The <a href="https://atmclassaction.com/" rel="noopener">official site</a> now says <b>all of those digital payments have since been canceled</b>, and it gives no new payment date. A second ATM settlement, for non-bank ATMs, is still <b>open for claims until February 10, 2027</b>. Checked December 24, 2026.</p>
<h2>What the official site says</h2>
<ul><li>Digital payments began April 6, 2026 and were issued through June 2026.</li><li>All digital payments have since been canceled. No reason is given.</li><li>Fake payment emails have been sent to class members. The site tells people not to click links in them.</li></ul>
<p>It does not say whether canceled payments will be sent again, or what happens to money people had already redeemed.</p>
<h2>If you filed and were never paid</h2>
<ol><li>Do not use a link in an old or new payment email. Type atmclassaction.com into your browser yourself.</li><li>Open "Verify My Claim" there to look up your claim.</li><li>Use the site's Contact page to ask about your payment, and ask whether a paper check is possible.</li></ol>
<p>In September 2026 some people told <a href="https://openclassactions.com/settlements/atm-fee-class-action-settlements.php" rel="noopener">OpenClassActions</a> they were paid after contacting the administrator about a claim that had been under review. Those are reader reports, not an official announcement.</p>
<h2>Two ATM settlements, easy to mix up</h2>
<div class="t"><table><thead><tr><th></th><th>Bank ATM fees (Mackmin)</th><th>Non-bank ATM fees (Burke)</th></tr></thead><tbody>
<tr><td>Amount</td><td>$197.5 million</td><td>$167.5 million</td></tr>
<tr><td>Claim deadline</td><td>Closed January 22, 2025</td><td><b>February 10, 2027</b></td></tr>
<tr><td>Who</td><td>Paid a surcharge at a bank ATM and filed on time</td><td>Charged a surcharge at a non-bank ATM between October 24, 2007 and August 14, 2026</td></tr>
<tr><td>Payments</td><td>Sent April to June 2026, then canceled</td><td>None yet. Approval hearing February 17, 2027</td></tr>
<tr><td>Official site</td><td><a href="https://atmclassaction.com/" rel="noopener">atmclassaction.com</a></td><td><a href="https://www.nonbankatmsurchargesettlement.com/home" rel="noopener">nonbankatmsurchargesettlement.com</a></td></tr></tbody></table></div>
<p>Only file if you really paid those fees and your bank did not refund them. The hearing on the non-bank settlement is set for February 17, 2027, so nobody is paid from it before then.</p>
<h2>How to spot a fake payment email</h2>
<p>A real settlement payment never needs a fee, a password or a one-time code. See <a href="../is-my-settlement-email-real/">7 checks for a settlement email</a>.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with Visa, Mastercard or the administrator.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'hshs-settlement-payout-date',
    title: 'HSHS data breach settlement payout date: what is known about the $7.6M payments',
    desc: 'The $7.6M Hospital Sisters (HSHS) data breach settlement was approved December 10, 2025. No official payment date is public. Expected amounts, contacts and what to do.',
    body: `<p><b>Short answer:</b> we found <b>no official payment date and no confirmed report that payments went out</b>. The court gave final approval on <b>December 10, 2025</b>. Claims closed November 14, 2025, so only people who already filed can be paid. Checked December 25, 2026.</p>
<p><b>The settlement website did not load when we tried it on December 25.</b> The court notice also gives a phone number and a mailing address, both listed below.</p>
<h2>What is confirmed and what is not</h2>
<div class="t"><table><thead><tr><th>Fact</th><th>Source</th></tr></thead><tbody>
<tr><td>Final approval on December 10, 2025, after a December 4 hearing</td><td><a href="https://www.illinoistimes.com/news/court-finalizes-hshs-settlement/" rel="noopener">Illinois Times</a>, January 2026</td></tr>
<tr><td>Payments are sent after final approval and after any appeals are resolved</td><td><a href="https://www.classaction.org/media/in-re-hospital-sisters-health-system-data-breach-litigation-notice.pdf" rel="noopener">Court notice</a></td></tr>
<tr><td>Average payments of $40 to $50 for about 80,000 people</td><td>Estimate by a lawyer for the patients, same Illinois Times story</td></tr>
<tr><td>Some people were paid in 2026</td><td><b>Not confirmed.</b> We have only seen unverified reader comments under local news stories</td></tr>
<tr><td>A payment date</td><td><b>None found.</b> Settlement Insight, a news site that tracks the case, showed no payment reports from readers on December 25</td></tr></tbody></table></div>
<h2>How much will I get?</h2>
<ul><li><b>No documents:</b> an equal share of what is left after costs and other claims. The $40 to $50 figure is an average estimate, not a promise.</li><li><b>Documented losses:</b> up to $5,000 for losses between August 16, 2023 and November 14, 2025 that you proved with your claim.</li></ul>
<h2>Who gets paid</h2>
<p>People whose information was exposed in the Hospital Sisters Health System cyberattack of August 16 to 27, 2023, and who sent a valid claim by November 14, 2025. HSHS runs hospitals in Illinois and Wisconsin. The company denied wrongdoing.</p>
<h2>If you filed and nothing came</h2>
<ol><li>Search your email and spam folder for "HSHS" and "Hospital Sisters", and check the payment account you picked on the claim form.</li><li>Call the settlement administrator at (844) 496-1105. Ask if your claim was approved, whether payments have been sent, and which address or account they have for you.</li><li>Moved since you filed? Write to HSHS Data Incident Settlement, c/o Settlement Administrator, P.O. Box 25226, Santa Ana, CA 92799-9958, and keep a copy.</li><li>If the phone line does not help, the lawyers for the class are named in the court notice above.</li></ol>
<p>The phone number and address come from the 2025 court notice. We have not called to test them.</p>
<h2>Watch for fake messages</h2>
<p>When a settlement site goes quiet, look-alike emails are easier to fall for. A real payment never needs a fee, a password or a one-time code. See <a href="../is-my-settlement-email-real/">7 checks for a settlement email</a>.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with HSHS or the administrator.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'people-data-labs-settlement-payout-date',
    title: 'People Data Labs settlement payout date: first payments reported in December 2026',
    desc: 'A PayPal payment from the $6.36M People Data Labs settlement was reported on December 11, 2026. Who gets paid, what is confirmed, and how to reach the administrator.',
    body: `<p><b>Short answer:</b> payments <b>appear to have started</b>. One person who filed a claim showed a PayPal payment of $382.27 dated <b>December 11, 2026</b>. That comes from one report, and the <a href="https://pdlsettlement.com/" rel="noopener">official site</a> has not posted a payment date. Claims closed September 29, 2026. Checked December 24, 2026.</p>
<h2>What is confirmed and what is reported</h2>
<div class="t"><table><thead><tr><th>Fact</th><th>Source</th></tr></thead><tbody>
<tr><td>The fund is $6,362,167, and what is left after costs and fees is split <b>equally</b> between valid claims</td><td>Official notice</td></tr>
<tr><td>Claim deadline was September 29, 2026</td><td>Official site</td></tr>
<tr><td>The schedule has payments beginning 10 days after final judgment</td><td><a href="https://www.classaction.org/media/pdl-prelim-approval.pdf" rel="noopener">Court order of June 30, 2026</a></td></tr>
<tr><td>Final approval and judgment came on November 17, 2026</td><td>One report, <a href="https://openclassactions.com/news/people-data-labs-settlement-paypal-payments-december-2026.php" rel="noopener">OpenClassActions</a></td></tr>
<tr><td>$382.27 arrived by PayPal on December 11, 2026</td><td>One person's payment notice, same report</td></tr></tbody></table></div>
<p>When we read the official site on December 24, it still described the approval decision as ahead. The notice also says payments wait for any appeals to end. We found no report of an appeal.</p>
<h2>How much will I get?</h2>
<p>No official amount per person has been published. The money is shared equally, so other approved claims may be close to the reported $382.27, but one payment notice does not prove that.</p>
<h2>Who gets paid</h2>
<p>Only people who filed a valid claim on time. The case covers people in the People Data Labs database with a Colorado area code and a Colorado location, whose information was disclosed at least once between September 2022 and March 3, 2026.</p>
<h2>If yours has not come</h2>
<ol><li>Search your email and spam folder for "Cochrane v People Data Labs". That is the name on the reported PayPal notice.</li><li>Check the account you picked on your claim form. <a href="https://www.claimdepot.com/settlements/pdl-settlement" rel="noopener">ClaimDepot</a> lists the choices as PayPal, Venmo, Zelle and a mailed check.</li><li>Still nothing, or you moved? Contact the administrator, Simpluris, at info@PDLSettlement.com or (833) 421-7342.</li></ol>
<h2>A similar case is still open</h2>
<p>${(() => { const r = open.find(r => /^Spokeo/.test(r[0])); return r ? `The ${link(r)} settlement is also about people-search listings, and it covers several states. Only file if you fit its rules.` : 'See the open settlements below.'; })()}</p>
<h2>Is the email real?</h2>
<p>A real settlement payment never needs a fee, a password or a one-time code. If you are unsure, do not click. Open PayPal or the settlement site yourself and look there. See <a href="../is-my-settlement-email-real/">7 checks for a settlement email</a>.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with People Data Labs or the administrator.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'aidvantage-settlement-check-knox-v-maximus',
    title: 'Aidvantage settlement check (Knox v. Maximus): payout date and amount',
    desc: 'Checks from the $3M Aidvantage robocall settlement are reported issued December 11, 2026. The one amount reported so far, the void date, and who to contact if yours is missing.',
    body: `<p><b>Short answer:</b> payments for approved claims were issued <b>December 11, 2026</b>, according to <a href="https://openclassactions.com/news/aidvantage-tcpa-settlement-checks-mailed-knox-v-maximus.php" rel="noopener">OpenClassActions</a> and <a href="https://www.claimdepot.com/settlements/aidvantage-tcpa-settlement" rel="noopener">ClaimDepot</a>. One check has been reported at <b>$1,148.77</b>, printed "void after April 12, 2027". Claims closed August 24, 2026. The official site, <a href="https://www.aidvantagetcpasettlement.com/" rel="noopener">aidvantagetcpasettlement.com</a>, did not let us read it, so this page relies on those two reports. Checked December 25, 2026.</p>
<h2>What is Knox v. Maximus?</h2>
<p>A $3 million settlement over recorded calls from Aidvantage, a student loan servicer. Its legal name is Maximus Education, LLC. The case is about people who got those calls and were <b>not</b> Aidvantage customers, so you may not know the name on the check. It is not student loan forgiveness or a refund of loan payments.</p>
<h2>How much will I get?</h2>
<p>Approved claims are reported to share the fund equally after lawyer fees and costs. OpenClassActions says the final approval order put the amount above $1,000 each. The earlier estimate was $500 to $1,000. The $1,148.77 is a single check, so treat it as a guide until the administrator tells you otherwise.</p>
<h2>Who gets paid</h2>
<ul><li>You got a recorded or artificial voice call from Aidvantage on a US cell phone between February 12, 2021 and September 26, 2025.</li><li>Your number did not belong to a current or former Aidvantage customer.</li><li>You sent a valid claim by August 24, 2026.</li></ul>
<h2>If your check has not come</h2>
<ol><li>Allow for the mail. The checks are dated December 11, in the middle of the holiday rush.</li><li>Moved since you filed? Tell the administrator your new address.</li><li>Contact Kroll, the administrator. ClaimDepot lists the phone as 833-930-0570 and the address as Knox v. Maximus Education LLC, d/b/a Aidvantage Settlement Administrator, c/o Kroll Settlement Administration LLC, P.O. Box 225391, New York, NY 10150-5391.</li></ol>
<p>Got it? Deposit it before the date printed on your own check. OpenClassActions says people who cash the first check could get a second payment if enough money is left for at least $5 each.</p>
<h2>Can I still file?</h2>
<p>No, claims closed August 24, 2026. These recorded call settlements are still open. Only file if you fit the rules:</p>
${table(open.filter(r => r[7] === 'robocall'))}
<h2>Is the message or check real?</h2>
<p>A real settlement payment never needs a fee, a password or a one-time code. If you are unsure, do not click. Type the official address yourself and use the contact details there. See <a href="../is-my-settlement-email-real/">7 checks for a settlement email</a>.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with Aidvantage, Maximus or the administrator.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'youtube-face-blur-settlement-second-payment',
    title: 'YouTube Face Blur settlement: the second payment of about $1,000',
    desc: 'Illinois YouTube Face Blur settlement: payments of $991.86 were reported from May 4, 2026 and a second payment of about $1,000 from November 25, 2026. Who gets it and what to do if yours is missing.',
    body: `<p><b>Short answer:</b> two payments are reported. The first was <b>$991.86</b>, sent from May 4, 2026. The second was about <b>$1,000</b>, sent from <b>November 25, 2026</b>. These dates and amounts come from <a href="https://www.claimdepot.com/settlements/youtube-face-blur-bipa-settlement" rel="noopener">ClaimDepot</a>. <a href="https://openclassactions.com/news/youtube-face-blur-bipa-settlement-payments-second-round.php" rel="noopener">OpenClassActions</a> also reports a further payment of roughly $1,000 in late November, based on what people who filed told it. It says the administrator has not published an amount. We could not open the official site to check. Last checked December 27, 2026.</p>
<h2>Who gets the second payment?</h2>
<p>You do not file again. Under the settlement, money left from uncashed checks and returned electronic payments is shared again between approved people whose <b>first payment went through</b>. If you never cashed or accepted the first one, you are not in the second round.</p>
<h2>Can I still file a claim?</h2>
<p>No. Claims closed November 30, 2025. The settlement was for people in Illinois who uploaded a video to YouTube and used the Face Blur tool on it.</p>
<h2>Why is it so much more than $200?</h2>
<p>The notice estimated about $200 each. The $6,022,500 fund is split between approved claims, after fees and costs, so the share goes up when fewer claims are approved.</p>
<h2>If yours has not come</h2>
<ol><li>Check that your first payment really went through. That decides whether you are in the second round.</li><li>Look in the Zelle, PayPal or bank account you chose on the claim form, and in your spam folder. If you chose a check, watch your mail.</li><li>Still nothing? Contact the administrator, Verita, through the settlement site, youtubefaceblurbipasettlement.com. Type the address yourself. The mailing address on ClaimDepot is YouTube Biometric Privacy Settlement Administrator, P.O. Box 301134, Los Angeles, CA 90030-1134.</li></ol>
<h2>What the case is called</h2>
<p>The settlement papers say <b>Colombo v. YouTube</b>. The court record is filed under an older name, <b>Marschke v. YouTube</b>, No. 3:22-cv-06987 in the Northern District of California. Both are the same case. YouTube and Google denied doing anything wrong.</p>
<h2>Is the message real?</h2>
<p>A real settlement payment never needs a fee, a password or a one-time code. See <a href="../is-my-settlement-email-real/">7 checks for a settlement email</a>.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with YouTube, Google or the administrator.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'hetero-aurobindo-vivimed-settlement-payment',
    title: 'Hetero Aurobindo Vivimed settlement payment on Venmo: what it is',
    desc: 'A Venmo payment from the Hetero Aurobindo Vivimed Consumer Settlement is for generic blood pressure pills: valsartan, irbesartan and losartan. Reported amounts, dates and how to check yours.',
    body: `<p><b>Short answer:</b> this is the class action over certain generic blood pressure pills: Hetero <b>valsartan</b>, Aurobindo <b>irbesartan</b> and Vivimed <b>losartan</b>. Payments reportedly started <b>December 2, 2026</b>, according to <a href="https://www.claimdepot.com/settlements/valsartan-medication-settlement" rel="noopener">ClaimDepot</a>. You get one only if you filed a claim. Last checked December 27, 2026.</p>
<h2>How much are people getting?</h2>
<p>There is no official amount per person that we could find. <a href="https://openclassactions.com/news/losartan-valsartan-irbesartan-settlement-payments-december-2026.php" rel="noopener">OpenClassActions</a> saw two Venmo notices, for <b>$321.30</b> and <b>$514.08</b>. Those are two examples, not a standard amount. What you get depends on which pills you claimed, how many, and how many other people filed.</p>
<h2>What the payment says</h2>
<p>The Venmo notice was reported to name the "Hetero Aurobindo Vivimed Consumer settlement". One claim form covered all three drugs, so one payment can include more than one fund.</p>
<h2>The three funds</h2>
<div class="t"><table><thead><tr><th>Drug</th><th>Company</th><th>Fund</th></tr></thead><tbody>
<tr><td>Valsartan</td><td>Hetero, sold by Camber</td><td>$11,365,490</td></tr>
<tr><td>Irbesartan</td><td>Aurobindo</td><td>$2,000,000</td></tr>
<tr><td>Losartan</td><td>Vivimed</td><td>$1,899,000</td></tr>
</tbody></table></div>
<p>The claims were about money spent on pills said to contain impurities, not about injuries. The companies deny doing anything wrong. All three settlements were approved July 6, 2026.</p>
<h2>Can I still file?</h2>
<p>No. Claims closed June 2, 2026.</p>
<h2>If yours has not come</h2>
<ol><li>Open Venmo, or whatever you chose on the claim form, and look there. Check your spam folder too.</li><li>Payments can go out in batches, so a late one is not always a missing one.</li><li>Contact the administrator through <a href="https://sartanmedicationsettlement.com/" rel="noopener">the official site</a>. We read its home page, which describes the case but gives no payment dates. We could not open its question page.</li></ol>
<h2>Is the message real?</h2>
<p>Open the app yourself instead of tapping the link. A real settlement payment never needs a fee, a password or a one-time code. See <a href="../is-my-settlement-email-real/">7 checks for a settlement email</a>.</p>
<p>This page is about the payment only. Ask your doctor or pharmacist before you change any medicine.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with these companies or the administrator.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'ncaa-volunteer-coach-settlement-payout-date',
    title: 'NCAA volunteer coach settlement payout date: bank and tax forms due January 13, 2027',
    desc: 'First payments in the $303 million NCAA volunteer coach settlement were expected in mid-December 2026. Bank and tax forms are due January 13, 2027. Amounts and the three payment rounds.',
    body: `<p><b>Short answer:</b> the <a href="https://ncaavolunteercoachlawsuit.com/home/" rel="noopener">official site</a> says the court has allowed the first payment and that the administrator "expects to make the distribution in mid-December" 2026. When we read it on December 27, 2026, it did not say the money had gone out.</p>
<div style="background:#fffdf6;border:2px solid #111110;padding:16px;margin:18px 0"><p><b>Asked for a tax form or bank details?</b> The site says documents must be in by <b>January 13, 2027</b> to be considered for this payment. Use the official <a href="https://ncaavolunteercoachlawsuit.com/bank-tax-portal/" rel="noopener">Bank and Tax Portal</a> with your Claim Number and PIN. If you already sent a document on time, the site says you do not need to do anything else for now.</p></div>
<p>The case is Ray v. NCAA, No. 1:23-cv-00425, in federal court in the Eastern District of California. It was first filed as Colon v. NCAA, so both names mean the same $303 million settlement.</p>
<h2>How much will I get?</h2>
<ul><li>The court's final order puts the average at <b>$26,998.66 per class member after fees</b>, with a minimum of <b>$5,000</b>. Both are totals, not the first check.</li><li>The average assumes every coach in the class is paid. Your own share depends on your claim and on how many claims are valid.</li><li>News stories that say about $39,000 are using the figure before fees.</li><li>Final amounts will not be out until the first payment is finished, per the official site.</li></ul>
<h2>Why the first payment is only about a third</h2>
<p>The settlement pays in three rounds of roughly equal size. The notice says the first round comes no earlier than August 15, 2026, and the other two follow one and two years after that date. You do not file again for the later rounds, so keep your address and bank details current until all three are paid.</p>
<h2>Who gets paid</h2>
<ul><li>You worked for an NCAA Division I program as a "volunteer coach" at any time from March 17, 2019 to June 30, 2023.</li><li>Your sport was not baseball. FBS football and men's and women's basketball are also left out. FCS football is included.</li><li>You filed a claim by June 2, 2026.</li></ul>
<h2>Where the case stands</h2>
<div class="t"><table><thead><tr><th>Date</th><th>What happened</th></tr></thead><tbody>
<tr><td>May 11, 2026</td><td>Court gave final approval. The order says nobody objected</td></tr>
<tr><td>June 2, 2026</td><td>Last day to file a claim</td></tr>
<tr><td>Mid-December 2026</td><td>First payment expected, per the official site</td></tr>
<tr><td><b>January 13, 2027</b></td><td><b>Tax and bank documents due for this payment</b></td></tr></tbody></table></div>
<h2>How the money comes</h2>
<p>The court papers say check or wire from the administrator, A.B. Data. The portal also takes direct deposit details. The site says coaches with approved claims will get an email in December. We do not know what name the payment will show.</p>
<p>The site warns that companies may offer to help with your claim for a fee, or to buy it. Help from the administrator is free. A court order also sets rules for selling a claim, and no sale counts until you have been told what your claim is worth.</p>
<h2>Moved, lost your PIN, or got nothing?</h2>
<ul><li>Phone: 877-390-3148, or 414-921-2319 from outside the US and Canada</li><li>Email: info@ncaavolunteercoachlawsuit.com. Never email a Social Security or bank account number</li><li>Mail: Ray v. NCAA Volunteer Coach Settlement, c/o A.B. Data, Ltd., PO Box 173059, Milwaukee, WI 53217</li></ul>
<h2>I coached baseball</h2>
<p>That is a different case, Smart v. NCAA, a $49.25 million settlement approved in September 2025. ClaimDepot <a href="https://www.claimdepot.com/settlements/volunteer-baseball-coach-ncaa-settlement" rel="noopener">reports</a> that it had no claim form but needed a W-9, and that the administrator is Kroll, (833) 420-4015. We could not read its official site or confirm that it has paid.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other settlements</a>.</p>`
  }, {
    slug: 'ppl-cdpap-settlement-payout-date',
    title: 'PPL CDPAP settlement payout date: payments expected in early 2027',
    desc: 'The $162 million PPL settlement for New York CDPAP personal assistants is approved. Payments are automatic and expected in early 2027, about $680 on average. Who is paid and how.',
    body: `<p><b>Short answer:</b> payments are expected in <b>early 2027</b>. No exact day has been announced. You do not file a claim. The workers' lawyers <a href="https://katzbanks.com/calderonpplcase/" rel="noopener">repeated that timing on December 1, 2026</a>. The official site refused our automated reader, so this page uses the lawyers' pages and news reports. Checked December 27, 2026.</p>
<p>The case is Calderon v. Public Partnerships, LLC, No. 1:25-cv-02320, in federal court in the Eastern District of New York.</p>
<h2>Who gets paid</h2>
<p>About 200,000 current and former personal assistants. You are covered if all of these are true:</p>
<ul><li>You were a personal assistant in New York's CDPAP program.</li><li>You were paid through Public Partnerships (PPL).</li><li>The work was in New York City, Nassau, Suffolk or Westchester.</li><li>You did that work at any time from March 1, 2025 to April 30, 2026.</li></ul>
<h2>How much will I get?</h2>
<p>The lawyers say <a href="https://katzbanks.com/news/calderon-notice/" rel="noopener">about $680 on average</a>, close to a week's pay. <a href="https://openclassactions.com/settlements/ppl-cdpap-caregivers-settlement.php" rel="noopener">OpenClassActions</a> reports that roughly 50,000 people will get between $1,000 and $1,800. Your amount depends mostly on the hours you worked. A sign-on bonus you should have had and your unused paid time off can also count.</p>
<h2>Why "early 2027"</h2>
<div class="t"><table><thead><tr><th>Step</th><th>When</th></tr></thead><tbody>
<tr><td>Judge gives final approval</td><td>November 10, 2026 in court. The lawyers' later update says November 12</td></tr>
<tr><td>Settlement takes effect, if nobody appeals</td><td>30 days later</td></tr>
<tr><td>PPL sends the money to the administrator</td><td>Within another 30 days</td></tr>
<tr><td>Payments go out</td><td>Early 2027</td></tr></tbody></table></div>
<p>An appeal would push this back. We found no report of one, but we did not check the court file.</p>
<h2>How the money comes</h2>
<p>By direct deposit to the last bank account PPL had for you. If there is none, a check goes to your last known address, <a href="https://www.claimdepot.com/settlements/public-partnerships-settlement" rel="noopener">per ClaimDepot</a>. We do not know what name the deposit will show.</p>
<h2>Moved, or changed banks?</h2>
<p>Tell the settlement administrator, Atticus, now. Do not wait for the payment to go missing.</p>
<ul><li>Phone: 800-314-2601</li><li>Email: PublicPartnershipsSettlement@atticusadmin.com</li><li>Mail: Calderon v. Public Partnerships Settlement, c/o Atticus Administration, P.O. Box 64053, St. Paul, MN 55164</li></ul>
<h2>PPL sent me a "Dispute Resolution Agreement"</h2>
<p>That is separate. The workers' lawyers say it does not affect your payment from this settlement. They urge workers to decline it, and say you have 30 days from the day you first saw and acknowledged it. Their <a href="https://katzbanks.com/calderonpplcase/" rel="noopener">case page</a> links to the steps. They represent the workers, so that is their side's view. PPL has its own.</p>
<h2>Do I have to pay or sign up?</h2>
<p>No. There is no claim form and no fee. Anyone who offers to get your payment faster for money is running a scam.</p>
<p>PPL denies the allegations, and the settlement is not a finding that it did anything wrong.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other settlements</a>.</p>`
  }, {
    slug: 'doordash-nyc-settlement-payout-date',
    alt: 'acuerdo-doordash-nyc-fecha-de-pago',
    title: 'DoorDash NYC settlement payout date: payments began December 18, checks come in February 2027',
    desc: 'NYC DoorDash delivery worker payments started December 18, 2026 for people who chose electronic payment. Choose by January 27, 2027 or a check is mailed in February. What to do if yours is missing.',
    body: `<p><b>Short answer:</b> payments <b>began December 18, 2026</b> for workers who had already sent in electronic payment details, says the <a href="https://www.nyc.gov/site/dca/workers/workersrights/doordash-delivery-workers.page" rel="noopener">city's page</a>. They go out in batches. If you do not choose an electronic payment by <b>January 27, 2027</b>, a check is mailed to you in <b>February 2027</b>, says the <a href="https://www.nycdoordashsettlement.com/faq/?lang=en" rel="noopener">official settlement site</a>. We read both on December 27, 2026.</p>
<p><a href="../acuerdo-doordash-nyc-fecha-de-pago/" hreflang="es" lang="es">Lea esta página en español</a>.</p>
<h2>Dates to know</h2>
<div class="t"><table><thead><tr><th>Date</th><th>What happens</th></tr></thead><tbody>
<tr><td>October 29, 2026</td><td>Workers who were underpaid were emailed a notice with their amount</td></tr>
<tr><td>December 18, 2026</td><td>First electronic payments began</td></tr>
<tr><td><b>January 27, 2027</b></td><td><b>Last day to choose an electronic payment</b></td></tr>
<tr><td>January 29, 2027</td><td>Last day to send a tax form, only if you were told you need one</td></tr>
<tr><td>February 2027</td><td>Checks are mailed to everyone who did not choose. Cash yours within 90 days of the mailing date</td></tr>
<tr><td>Early 2027</td><td>A second, smaller set of payments for work from June 29 to November 29, 2026</td></tr></tbody></table></div>
<h2>How much will I get?</h2>
<p>Your notice shows your own amount. There is no flat payment. This is how the city works it out:</p>
<ul><li><b>Never paid:</b> $1,000 you were owed and never got becomes $3,000.</li><li><b>Paid late:</b> $1,000 that came later than the law allows becomes $2,000.</li><li><b>Paid below the minimum rate:</b> a share based on your trip time in that pay period.</li></ul>
<p>Many payments are small. DoorDash put the middle amount at about $48, according to <a href="https://finance.yahoo.com/small-business/articles/doordash-131-5-million-settlement-193300416.html" rel="noopener">TheStreet</a>.</p>
<h2>I chose electronic payment and nothing came</h2>
<ol><li>Payments go out in batches until the choice period ends, so a later payment is normal.</li><li>Look in the app or account you chose, and in your spam folder.</li><li>Contact the administrator, Simpluris: <b>(866) 675-2836</b>, live agents 9:00 a.m. to 6:00 p.m. ET. The city says to press 9 for a person. Email: info@NYCDoorDashSettlement.com.</li></ol>
<h2>I never got a notice</h2>
<p>Not everyone who delivered is owed money, only workers the city found were underpaid on trips in New York City. If you think you should be on the list, contact Simpluris. You do not file a claim or send proof. If you lost your LoginID and PIN, email them your full name and mailing address.</p>
<h2>Taxes and child support</h2>
<ul><li>Payments are not treated as wages, so no wage tax is taken out.</li><li>If your payment is over $2,000 and DoorDash has no Social Security number or ITIN for you, you may be asked for a Form W-9. Without it, 24% may be held back.</li><li>If you are not a "U.S. person" under tax rules, the form is a W-8 instead.</li><li>A payment can be sent toward a New York child support debt.</li></ul>
<h2>What you give up by taking the money</h2>
<p>Taking the payment means you cannot sue DoorDash over these same pay violations from April 22, 2022 to June 28, 2026. If you do not want that, do not choose a payment and do not cash the check.</p>
<h2>Is the email real?</h2>
<p>The city and the settlement both use <b>nycdoordashsettlement.com</b>. Type it yourself. It never costs money to get paid. See <a href="../is-my-settlement-email-real/">7 checks for a settlement email</a>.</p>
<h2>Is this the $16.75 million DoorDash settlement?</h2>
<p>No. That was a separate case from the New York Attorney General about tips, and its claims are closed.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other settlements</a>.</p>
<p>Owed is not affiliated with DoorDash, the city or Simpluris.</p>`
  }, {
    slug: 'acuerdo-doordash-nyc-fecha-de-pago',
    lang: 'es', alt: 'doordash-nyc-settlement-payout-date',
    title: 'Acuerdo de DoorDash en Nueva York: cuándo pagan y qué hacer si no le llegó',
    desc: 'Los pagos a repartidores de DoorDash en Nueva York comenzaron el 18 de diciembre de 2026. Elija pago electrónico antes del 27 de enero de 2027 o recibirá un cheque en febrero.',
    body: `<p><b>Respuesta corta:</b> los pagos <b>comenzaron el 18 de diciembre de 2026</b> para quienes ya habían enviado sus datos de pago electrónico, según la <a href="https://www.nyc.gov/site/dca/workers/workersrights/doordash-delivery-workers.page" rel="noopener">página de la ciudad</a>. Se envían por grupos. Si no elige un pago electrónico a más tardar el <b>27 de enero de 2027</b>, le enviarán un cheque por correo en <b>febrero de 2027</b>, según el <a href="https://www.nycdoordashsettlement.com/" rel="noopener">sitio oficial del acuerdo</a>. Leímos las dos páginas, en inglés, el 27 de diciembre de 2026.</p>
<p><a href="../doordash-nyc-settlement-payout-date/" hreflang="en" lang="en">Read this page in English</a>.</p>
<h2>Fechas importantes</h2>
<div class="t"><table><thead><tr><th>Fecha</th><th>Qué pasa</th></tr></thead><tbody>
<tr><td>29 de octubre de 2026</td><td>Los trabajadores a quienes se les pagó de menos recibieron un correo electrónico con su monto</td></tr>
<tr><td>18 de diciembre de 2026</td><td>Comenzaron los primeros pagos electrónicos</td></tr>
<tr><td><b>27 de enero de 2027</b></td><td><b>Último día para elegir un pago electrónico</b></td></tr>
<tr><td>29 de enero de 2027</td><td>Último día para enviar un formulario de impuestos, solo si le avisaron que lo necesita</td></tr>
<tr><td>Febrero de 2027</td><td>Se envían cheques a quienes no eligieron. Debe cobrarlo dentro de 90 días de la fecha de envío</td></tr>
<tr><td>Principios de 2027</td><td>Un segundo grupo, más pequeño, por trabajo del 29 de junio al 29 de noviembre de 2026</td></tr></tbody></table></div>
<h2>¿Cuánto me toca?</h2>
<p>Su aviso muestra su monto. No es igual para todos. La ciudad lo calcula así:</p>
<ul><li><b>Nunca le pagaron:</b> si le debían $1,000 y nunca los recibió, le tocan $3,000.</li><li><b>Le pagaron tarde:</b> si $1,000 llegaron después de lo que permite la ley, le tocan $2,000.</li><li><b>Le pagaron menos del mínimo:</b> una parte según su tiempo de viaje en ese período de pago.</li></ul>
<p>Muchos pagos son pequeños. DoorDash calculó que el monto del medio es de unos $48, según <a href="https://finance.yahoo.com/small-business/articles/doordash-131-5-million-settlement-193300416.html" rel="noopener">TheStreet</a>.</p>
<h2>Elegí pago electrónico y no me llegó</h2>
<ol><li>Los pagos salen por grupos hasta que termine el período para elegir. Es normal que el suyo llegue después.</li><li>Revise la aplicación o cuenta que eligió y su carpeta de correo no deseado.</li><li>Comuníquese con el administrador, Simpluris: <b>(866) 675-2836</b>, de 9:00 a.m. a 6:00 p.m., hora del Este. La ciudad dice que marque 9 para hablar con una persona. Correo: info@NYCDoorDashSettlement.com.</li></ol>
<h2>No recibí ningún aviso</h2>
<p>No todos los que hicieron entregas reciben dinero, solo aquellos a quienes la ciudad determinó que se les pagó de menos por viajes en la ciudad de Nueva York. Si cree que debe estar en la lista, comuníquese con Simpluris. No tiene que presentar un reclamo ni enviar pruebas. Si perdió su LoginID y PIN, envíeles un correo con su nombre completo y su dirección postal.</p>
<h2>Impuestos y manutención de hijos</h2>
<ul><li>El pago no se considera salario, así que no le descuentan impuestos de salario.</li><li>Si su pago es de más de $2,000 y DoorDash no tiene su número de Seguro Social o ITIN, pueden pedirle un formulario W-9. Puede usar cualquiera de los dos números. Sin el formulario, pueden retener el 24%.</li><li>Si no es "U.S. person" según las reglas de impuestos, el formulario es un W-8.</li><li>El pago puede usarse para cubrir una deuda de manutención de hijos en Nueva York.</li></ul>
<h2>A qué renuncia si acepta el dinero</h2>
<p>Si acepta el pago, no puede demandar a DoorDash por estas mismas violaciones de pago entre el 22 de abril de 2022 y el 28 de junio de 2026. Si no quiere eso, no elija un pago y no cobre el cheque.</p>
<h2>¿El correo es real?</h2>
<p>La ciudad y el acuerdo usan <b>nycdoordashsettlement.com</b>. Escriba la dirección usted mismo. Nunca tiene que pagar para recibir su dinero.</p>
<h2>¿Es el acuerdo de $16.75 millones?</h2>
<p>No. Ese fue otro caso, de la Fiscalía General de Nueva York, sobre propinas, y ya no acepta reclamos.</p>
<p>Owed no está afiliado con DoorDash, la ciudad ni Simpluris. Esta es nuestra propia traducción, no un documento oficial.</p>`
  }, {
    slug: 'travel-guard-settlement-payout-date',
    title: 'Travel Guard settlement payout date: payments due by January 7, 2027',
    desc: 'The $24 million Travel Guard travel insurance settlement (Travel Fee Settlement) took effect November 23, 2026. Payments are due by January 7, 2027. Who gets paid and about how much.',
    body: `<p><b>Short answer:</b> payments are due <b>by January 7, 2027</b>. The <a href="https://www.travelfeesettlement.com/" rel="noopener">official site</a> says the settlement took effect on November 23, 2026 and that payments will be issued within 45 days. Only people who filed a claim by August 13, 2024 get money. We read the official site on December 27, 2026.</p>
<p>The money may show up as "Travel Fee Settlement", because that is the name the official site uses. The case is Miller v. Travel Guard Group, No. 21-cv-09751, in federal court in Northern California. The fund is $23,997,500.</p>
<h2>How much will I get?</h2>
<p>There is no flat amount. The official notice says the fund is split in proportion to the assistance fees each person paid, using Travel Guard's own records. If you bought more plans, you get more.</p>
<p>The court's estimate works out to an <b>average of about $64.89</b>: roughly $16 million left after fees, shared by 246,539 valid claims. That figure comes from the 2024 approval order, as reported by <a href="https://openclassactions.com/news/travel-guard-settlement-payment-status-2026.php" rel="noopener">OpenClassActions</a>. It is an average, so yours can be much lower or higher.</p>
<h2>Who gets paid</h2>
<ul><li>You bought a Travel Guard plan between December 17, 2017 and January 18, 2024.</li><li>Your billing address was in California or Washington.</li><li>You filed a valid claim by August 13, 2024.</li></ul>
<p>You get nothing for a plan that was already fully refunded. Most of these plans were sold on Expedia, Travelocity, Orbitz or United Airlines checkouts, so you may not remember the Travel Guard name.</p>
<h2>Why it took two years</h2>
<div class="t"><table><thead><tr><th>Date</th><th>What happened</th></tr></thead><tbody>
<tr><td>August 13, 2024</td><td>Last day to file a claim</td></tr>
<tr><td>December 9, 2024</td><td>Court gave final approval, then an objector appealed</td></tr>
<tr><td>October 30, 2026</td><td>Appeals court upheld the settlement</td></tr>
<tr><td>November 23, 2026</td><td>Settlement took effect</td></tr>
<tr><td><b>January 7, 2027</b></td><td><b>Payments due by this date</b></td></tr></tbody></table></div>
<h2>Moved, or nothing by mid-January?</h2>
<p>Contact the settlement administrator. Have your claim number ready if you kept it.</p>
<ul><li>Phone: 1-888-255-2501</li><li>Email: info@travelfeesettlement.com</li><li>Mail: Travel Fee Settlement Administrator, 1650 Arch Street, Suite 2210, Philadelphia, PA 19103</li></ul>
<p>If you get a paper check, cash it soon. OpenClassActions reports that checks are void 120 days after they are issued.</p>
<h2>Can I still file a claim?</h2>
<p>No. Claims closed on August 13, 2024. Nobody can add you now for a fee, and anyone who offers to is running a scam.</p>
<h2>Is this the same as the Allianz settlement?</h2>
<p>No. Both are about assistance fees on travel insurance, but they are separate funds with separate claims. Allianz payments are due by January 22, 2027. See <a href="../allianz-settlement-payout-date/">Allianz settlement payout date</a>.</p>
<p>Travel Guard denies doing anything wrong, and no court ruled that it did.</p>`
  }, {
    slug: 'allianz-settlement-payout-date',
    title: 'Allianz settlement payout date: payments due by January 22, 2027',
    desc: 'The $19.75 million Allianz Global Assistance travel insurance settlement took effect November 23, 2026. Payments are due by January 22, 2027. How your amount is worked out.',
    body: `<p><b>Short answer:</b> payments are due <b>by January 22, 2027</b>. The <a href="https://www.assistancefeesettlement.com/" rel="noopener">official site</a> says the settlement took effect on November 23, 2026 and that payments will be issued within 60 days. Only people who filed a claim by April 11, 2024 get money. We read the official site on December 27, 2026.</p>
<p>The official site calls it the "Assistance Fee Settlement", so look for that name too. The case is Elgindy v. AGA Service Co., No. 4:20-cv-06304, in federal court in Northern California. The fund is $19.75 million. It covers travel plans and event ticket protection plans.</p>
<h2>How much will I get?</h2>
<p>You get back part of the assistance fee that was built into the price of your plan. You do not get back the full price of the plan. The official notice sets these starting rates:</p>
<div class="t"><table><thead><tr><th>State</th><th>75% of the fee</th><th>40% of the fee</th></tr></thead><tbody>
<tr><td>California</td><td>Bought September 4, 2016 to July 31, 2019</td><td>Bought August 1, 2019 to September 30, 2023</td></tr>
<tr><td>Washington</td><td>Bought April 2, 2018 to April 7, 2020</td><td>Bought April 8, 2020 to September 30, 2023</td></tr></tbody></table></div>
<p>The notice gives this example. A plan from January 2019 with a $20 fee, plus a plan from January 2021 with a $5 fee, starts at <b>$17</b>.</p>
<p>The final amount can move. If money is left over, payments can go up to double. If there are too many valid claims, every payment is cut by the same share. <a href="https://openclassactions.com/news/allianz-travel-insurance-settlement-payment-status-2026.php" rel="noopener">OpenClassActions</a> reports that more than 480,000 people claimed over 1.2 million plans. The official home page does not give a final amount.</p>
<h2>Who gets paid</h2>
<ul><li>Your billing address was in California or Washington when you bought the plan.</li><li>You bought it on one of the dates above.</li><li>You filed a valid claim by April 11, 2024.</li></ul>
<p>You get nothing for a plan that was already fully refunded, or for a plan where Allianz opened an assistance case for you.</p>
<h2>Why it took so long</h2>
<div class="t"><table><thead><tr><th>Date</th><th>What happened</th></tr></thead><tbody>
<tr><td>April 11, 2024</td><td>Last day to file a claim</td></tr>
<tr><td>October 29, 2024</td><td>Court gave final approval, then an objector appealed</td></tr>
<tr><td>October 30, 2026</td><td>Appeals court upheld the settlement</td></tr>
<tr><td>November 23, 2026</td><td>Settlement took effect</td></tr>
<tr><td><b>January 22, 2027</b></td><td><b>Payments due by this date</b></td></tr></tbody></table></div>
<h2>Moved, or nothing by the end of January?</h2>
<ul><li>Phone: 1-844-665-0015</li><li>Email: info@assistancefeesettlement.com</li><li>Mail: Assistance Fee Settlement Administrator, 1650 Arch Street, Suite 2210, Philadelphia, PA 19103</li></ul>
<h2>Can I still file a claim?</h2>
<p>No. Claims closed on April 11, 2024. Some older articles show January 25, 2024, which was the first deadline.</p>
<h2>Is this the same as the Travel Guard settlement?</h2>
<p>No. That one is a separate $24 million fund, and its payments are due by January 7, 2027. See <a href="../travel-guard-settlement-payout-date/">Travel Guard settlement payout date</a>.</p>
<p>Allianz denies doing anything wrong, and no court ruled that it did.</p>`
  }, {
    slug: 'cencora-settlement-payout-date',
    title: 'Cencora and Lash Group settlement payout date: what has been sent',
    desc: 'Cencora data breach settlement payments reportedly began November 30, 2026, with paper checks planned for December 8. Reported amounts and who to contact if yours is missing.',
    body: `<p><b>Short answer:</b> electronic payments reportedly started <b>November 30, 2026</b>, and paper checks were scheduled to be mailed <b>December 8, 2026</b>. Both dates come from one report, <a href="https://openclassactions.com/news/data-breaches/cencora-lash-group-settlement-payments-sent-2026.php" rel="noopener">OpenClassActions</a>, which cites an update on the official site. We could not read <a href="https://www.cencoraincidentsettlement.com/" rel="noopener">the official site</a> ourselves, and we found nothing confirming that the checks left on December 8. Checked December 25, 2026.</p>
<h2>How much will I get?</h2>
<p>No official amount per person was found. Two payments were reported: <b>$25.58</b> by PayPal and <b>$51.17</b> by Venmo. The second is about double the first. Under the settlement, California residents get twice the base cash amount, which may explain it, but nobody has confirmed that.</p>
<h2>How the $40 million is shared</h2>
<ol><li>Lawyer fees and costs come out first.</li><li>Approved claims for documented losses are paid next, up to $5,000 each. If they add up to more than $5 million, each one is reduced.</li><li>The rest is split between the approved cash claims, with a double share for California residents.</li></ol>
<h2>Who gets paid</h2>
<p>Only people with an approved claim from the February 2024 Cencora and Lash Group data breach. Claims closed January 19, 2026, so it is too late to file.</p>
<h2>If yours has not come</h2>
<ol><li>Check the PayPal, Venmo or other account you picked on your claim form, and your spam folder.</li><li>Chose a check, or did not choose anything? Look for paper mail.</li><li>Still nothing, or you moved? Contact Kroll, the administrator. <a href="https://www.claimdepot.com/settlements/cencora-data-incident-settlement" rel="noopener">ClaimDepot</a> lists the phone as 833-621-8029.</li></ol>
<p>Do not sit on a check. The settlement is reported to give 90 days to cash it. A payment that bounces back gets one correction attempt within 30 days, so fix a wrong address or account quickly.</p>
<h2>Is the message or check real?</h2>
<p>A real settlement payment never needs a fee, a password or a one-time code. If you are unsure, do not click. Type the official address yourself and use the contact details there. See <a href="../is-my-settlement-email-real/">7 checks for a settlement email</a>.</p>
<p>OpenClassActions also says the administrator does not send text messages about this settlement, so treat a text as a warning sign.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with Cencora, The Lash Group or the administrator.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'suntrust-overdraft-settlement-payout-date',
    title: 'SunTrust overdraft settlement payout date: payments began November 25, 2026',
    desc: 'The $240M Georgia SunTrust overdraft settlement started paying on November 25, 2026 by check and Zelle. How the amount is worked out, and how to ask for a check reissue.',
    body: `<p><b>Short answer:</b> payments <b>began on November 25, 2026</b>, by check and by Zelle, according to the <a href="https://suntrustoverdraftclassaction.com/" rel="noopener">official site</a>. Only people who sent a valid claim form by September 14, 2026 are paid. The site gives a start date but no end date. Checked December 25, 2026.</p>
<h2>How much will I get?</h2>
<p>There is no single amount. It depends on the overdraft fees charged to your own account. This is how the official site describes the court-approved plan:</p>
<ol><li>Add up the account's overdraft fees that count and were never refunded.</li><li>Add 7% simple interest a year, up to December 31, 2025.</li><li>Give the account its share of the fund, based on that total compared with every other account in the class.</li><li>If the result is under $5, pay $5.</li></ol>
<p>One person showed a Zelle payment of $63.91 dated November 25, per <a href="https://openclassactions.com/news/suntrust-overdraft-settlement-payments-zelle-november-2026.php" rel="noopener">OpenClassActions</a>. That is one account, so it says little about yours.</p>
<h2>Why a joint account may pay you half</h2>
<p>If only one account holder sent a claim form, that person gets the full payment for the account. If more than one did, the payment is split equally between them.</p>
<h2>If yours is missing or wrong</h2>
<div class="t"><table><thead><tr><th>Problem</th><th>What the official site says to do</th></tr></thead><tbody>
<tr><td>Zelle payment problem</td><td>Contact your bank directly</td></tr>
<tr><td>Check lost or needs to be reissued</td><td>Ask in writing: SunTrust Overdraft Class Action, Settlement Administrator, PO Box 2873, Portland, OR 97208-2873</td></tr>
<tr><td>Name on the check changed</td><td>Send proof, such as a marriage certificate or court papers</td></tr>
<tr><td>The person has died</td><td>Send papers showing you are the beneficiary of the estate</td></tr>
<tr><td>You moved</td><td>Tell the administrator at 1-877-239-8765 or at the address above</td></tr></tbody></table></div>
<p>The parts of the site we read did not give a last day to cash a check or ask for a new one. Look for a date printed on the check, and do not wait.</p>
<h2>Who the settlement covers</h2>
<ul><li>You had a SunTrust account that was not closed before June 1, 2010.</li><li>Between July 12, 2006 and April 15, 2014 you had an overdraft of $500 or less from an ATM or debit card transaction, paid a fee for it, and were not refunded.</li><li>You were a Georgia citizen on July 12, 2010 and stayed one through October 6, 2017.</li></ul>
<h2>Can I still file?</h2>
<p>No. Claims closed September 14, 2026. Some news stories from December say the process closed in October, but the official site gives September 14.</p>
<h2>What about SunTrust customers outside Georgia?</h2>
<p>This case is Bickerstaff v. SunTrust Bank, in the State Court of Fulton County, and it covers Georgia citizens only. SunTrust, now part of Truist, denies wrongdoing.</p>
<h2>Is the Zelle message real?</h2>
<p>A real settlement payment never needs a fee, a password or a one-time code. If you are unsure, do not click. Open your bank app yourself and look there. See <a href="../is-my-settlement-email-real/">7 checks for a settlement email</a>.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with SunTrust, Truist or the administrator.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'cellular-data-class-action-settlement-payment',
    title: 'Got $14.27 from "Cellular Data Class Action"? What the payment is',
    desc: 'A $14.27 Zelle or PayPal payment from the Cellular Data Class Action is reported to be the $350M California Google Android settlement. Who gets it and what to do if yours was returned.',
    body: `<p><b>Short answer:</b> it matches the <b>$350 million California settlement with Google</b> over Android phones using cellular data in the background (Csupo v. Google). People reported <b>$14.27</b> by Zelle and PayPal from <b>December 9, 2026</b>. No claim form was needed, which is why the money can come as a surprise. Checked December 25, 2026.</p>
<p>The <a href="https://www.cellulardataclassaction.com/" rel="noopener">official site</a> confirms the case and the $350 million. The pages we read there on December 25 did not mention payments starting or any amount per person. Those details come from <a href="https://openclassactions.com/news/google-csupo-cellular-data-settlement-payments-sent-december-2026.php" rel="noopener">OpenClassActions</a> and <a href="https://settlementinsight.com/news/csupo-google-cellular-data-deposits-14-27-december-9-2026" rel="noopener">Settlement Insight</a>, based on payments people received.</p>
<h2>What the reported messages say</h2>
<ul><li><b>Sender:</b> Cellular Data Class Action Settlement Administrator</li><li><b>Zelle memo:</b> "Your Cellular Data Class Action settlement payment was sent via Zelle."</li></ul>
<p>A scammer can copy those words, so a match is not proof. Open your bank app or PayPal yourself and see if the money is there.</p>
<h2>Who gets paid</h2>
<p>People who lived in California and used an Android phone with a cellular data plan at any time from August 9, 2016 until the settlement was approved, unless they opted out by May 15, 2025. News reports date the approval to February 24, 2026. Google denies the claims.</p>
<h2>My PayPal payment went back. Is it gone?</h2>
<p>Two people posted PayPal notices saying to accept the money by December 18 or December 20, 2026, or it would <a href="https://settlementinsight.com/news/csupo-cellular-data-paypal-14-27-claim-by-december-18-2026" rel="noopener">return to the sender</a>. Your own notice may show another date. We found no official rule on sending a returned payment again, so ask the administrator:</p>
<ul><li>Phone: 1-844-440-3947</li><li>Mail: Cellular Data Class Action, c/o Settlement Administrator, 1650 Arch Street, Suite 2210, Philadelphia, PA 19103</li></ul>
<h2>I lived in California and got nothing</h2>
<ol><li>Search your email and spam folder for "Cellular Data Class Action" and "Csupo".</li><li>Check Zelle, PayPal and Venmo, including ones tied to an old email or phone number.</li><li>The form to choose a payment method closed December 5, 2026. The administrator is reported to be trying Zelle, PayPal or Venmo for people who did not fill it in.</li><li>Still nothing? Call the number above and ask which contact details they have for you.</li></ol>
<h2>Do not mix it up with the other Google case</h2>
<div class="t"><table><thead><tr><th></th><th>California (Csupo)</th><th>Rest of the US (Taylor)</th></tr></thead><tbody>
<tr><td>Amount</td><td>$350 million</td><td>$135 million</td></tr>
<tr><td>Status</td><td>Payments reported since December 9, 2026</td><td>Approved August 21, 2026, waiting on appeals (reported)</td></tr>
<tr><td>Official site</td><td><a href="https://www.cellulardataclassaction.com/" rel="noopener">cellulardataclassaction.com</a></td><td><a href="https://www.federalcellularclassaction.com/" rel="noopener">federalcellularclassaction.com</a></td></tr></tbody></table></div>
<p>Neither one is the Google Play Store or Google Assistant settlement. Those are on our <a href="../class-action-settlement-payout-dates/">payout dates list</a>.</p>
<h2>Is it a scam?</h2>
<p>The settlement is real, but fake messages can use its name. A real payment never needs a fee, a password or a one-time code, and nobody needs you to send money back. See <a href="../is-my-settlement-email-real/">7 checks for a settlement email</a>.</p>
<p>Owed is not a law firm and is not affiliated with Google or the administrator.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'poppi-settlement-payout-date',
    title: 'Poppi settlement payout date: why people report $1.98 and $5.30',
    desc: 'Payments from the $8.9M Poppi soda settlement were reported from December 1, 2026. What amounts people show, how the $16 cap works, and what to do if yours is missing.',
    body: `<p><b>Short answer:</b> payments from the $8.9 million Poppi settlement <b>appear to have started around December 1, 2026</b>. People have reported small amounts, including <b>$1.98</b> and <b>$5.30</b>. Neither is an official figure. Claims closed September 26, 2025. Checked December 24, 2026.</p>
<p>The official site, poppisettlement.com, blocks automated reading, so we could not check it. The payment details come from one report by <a href="https://openclassactions.com/news/poppi-settlement-payments-december-2026.php" rel="noopener">OpenClassActions</a>, which says it could not confirm them with the administrator.</p>
<h2>Why the amounts are so small</h2>
<p>The settlement set a price for each product, then said payments can go up or down with the number of valid claims. These are the starting figures listed by <a href="https://www.classaction.org/news/8.9m-poppi-settlement-resolves-class-action-lawsuit-over-gut-healthy-claims" rel="noopener">ClassAction.org</a>:</p>
<div class="t"><table><thead><tr><th>Bought</th><th>Up to</th></tr></thead><tbody>
<tr><td>Single can</td><td>$0.75</td></tr><tr><td>4-pack</td><td>$3</td></tr><tr><td>8-pack</td><td>$6</td></tr><tr><td>12 or 15-pack</td><td>$9</td></tr><tr><td>Most you could claim with no receipt</td><td>$16</td></tr></tbody></table></div>
<p>The same source lists a $5 minimum, also subject to that adjustment. That may be why some people show less than $5, but we found no official explanation.</p>
<h2>If yours has not come</h2>
<ol><li>Search your email and spam folder for "VNGR Beverage Litigation Settlement Fund". That is the name on the reported notice, and VNGR Beverage is the company behind Poppi.</li><li>Check the payment method you picked on your claim, or your mail if you asked for a check.</li><li>Type poppisettlement.com into your browser and use its contact details to ask the administrator, Verita Global.</li></ol>
<h2>Can I still file?</h2>
<p>No. The deadline was September 26, 2025, and there is nothing new to file.</p>
<h2>Is the email real?</h2>
<p>A real settlement payment never needs a fee, a password or a one-time code. If you are unsure, do not click. Open PayPal or the settlement site yourself and look there. See <a href="../is-my-settlement-email-real/">7 checks for a settlement email</a>.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with Poppi or the administrator.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'zantac-settlement-payout-date',
    title: 'Zantac settlement payout date: why there is no single date',
    desc: 'Zantac settlements are private deals paid through each law firm, so no public payout date exists. What GSK and Keller Postman have said, and how to get your own date.',
    body: `<p><b>Short answer:</b> there is no public Zantac payout date. These are private deals between drug makers and law firms, not a class action, so each person is paid through their own lawyer. There is <b>no public claim form</b>, and if you never had a case filed, no Zantac settlement owes you money. Checked December 24, 2026.</p>
<h2>What is known</h2>
<ul><li><b>GSK:</b> in October 2024 it <a href="https://us.gsk.com/en-us/media/press-releases/statement-zantac-ranitidine-litigation-settlement-agreements-reached" rel="noopener">agreed to pay up to $2.2 billion</a> to resolve about 80,000 state court cases handled by 10 law firms. The terms are confidential. GSK expected the deal to be fully carried out by mid 2025.</li><li><b>Is money moving?</b> <a href="https://settlementinsight.com/zantac-settlement-payout-date" rel="noopener">Settlement Insight</a>, citing GSK's filings, reports Zantac settlement payments of £672 million in 2024 and £1,195 million in 2025. That is money GSK paid out. It does not show how much has reached each person.</li><li><b>Pfizer and Sanofi</b> have also settled thousands of Zantac cases. We found no payment schedule from either.</li></ul>
<h2>Keller Postman clients</h2>
<p>The firm's <a href="https://www.kellerpostman.com/cases/zantac-ranitidine-litigation/" rel="noopener">Zantac page</a> covers its settlement with Pfizer. It says the settlement period for its qualified clients ended December 22, 2024, and that it expected payments 3 to 4 months later, barring delays. That page still showed the same text when we read it in December 2026, so treat it as old. It also says the firm was finalizing deals with other companies. Only the firm can tell you your own status.</p>
<h2>How to get your own date</h2>
<p>Write to your law firm and ask these five things:</p>
<ol><li>Which companies has my case settled with, and was I accepted into each deal?</li><li>Have you received my signed release? Is any paperwork missing?</li><li>Has the money for my case reached you or the administrator?</li><li>Are medical liens (bills your insurer or Medicare wants repaid) still being worked out?</li><li>What are the fees and costs, and what is my estimated net amount?</li></ol>
<p>If the firm does not answer in writing, your state bar can explain how to raise a concern about a lawyer.</p>
<h2>Was your case dismissed?</h2>
<p>Thousands of federal cases were dismissed after a December 2022 ruling on expert evidence. A dismissed case is not the same as a settled one, and an appeal is not a payout. Ask your lawyer which group you are in.</p>
<h2>Watch for scams</h2>
<p>Nobody needs a fee, a password or a one-time code to release settlement money. See <a href="../is-my-settlement-email-real/">how to check a settlement email</a>.</p>
<p>Waiting on something else? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with GSK, Pfizer, Sanofi or Keller Postman.</p>
<h2>Open settlements anyone can check</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'equifax-settlement-payout-date',
    title: 'Equifax settlement payout date: the old breach case has paid, a new one closes December 28',
    desc: 'Two Equifax settlements get mixed up. The 2017 data breach case sent final payments in late 2024. The credit score case takes claims until December 28, 2026.',
    body: `<p><b>Short answer:</b> there are two. The 2017 <b>data breach</b> settlement sent its final payments between November 7 and December 20, 2024, and we found no new round announced for 2026. The separate <b>credit score error</b> settlement has not paid anyone yet and still takes claims until <b>December 28, 2026</b>. Checked December 24, 2026.</p>
<div class="t"><table><thead><tr><th></th><th>2017 data breach</th><th>2022 credit score error</th></tr></thead><tbody>
<tr><td>Who</td><td>People hit by the 2017 breach</td><td>Equifax sent a wrong score or credit attribute about you to a lender or other third party, March 17 to April 8, 2022</td></tr>
<tr><td>Claims</td><td>Closed January 22, 2024</td><td><b>Open until December 28, 2026</b></td></tr>
<tr><td>Payment</td><td>Final payments sent in late 2024</td><td>None yet</td></tr></tbody></table></div>
<h2>The data breach settlement</h2>
<ul><li><a href="https://www.equifax.com/newsroom/all-news/-/story/equifax-statement-on-court-appointed-third-party-settlement-administrator-distributing-final-payments-in-the-data-breach-settlement/" rel="noopener">Equifax said</a> the court-appointed administrator was making the final payments between November 7 and December 20, 2024.</li><li>The <a href="https://www.ftc.gov/enforcement/refunds/equifax-data-breach-settlement" rel="noopener">FTC page</a> says the extra payments were to come as prepaid cards.</li><li><b>Still free:</b> the FTC says people affected by the breach can get identity restoration help until January 2029, even if they never filed a claim.</li><li><b>Payment questions:</b> 1-833-759-2982. The FTC says real emails come from addresses ending in equifaxbreachsettlement.com.</li></ul>
<h2>The credit score settlement</h2>
<p>The listed payment is $95 to $280, which is an estimate that depends on how many people file. Filing online asks for the claim ID and PIN from your notice. See <a href="../equifax-credit-score-error-settlement/">who qualifies and the official site</a>. Being part of the 2017 breach does not put you in this one.</p>
<h2>Credit reports</h2>
<p>The FTC says everyone in the US can get 7 free Equifax credit reports a year through 2026 at annualcreditreport.com. The end of the year is close, so use it now.</p>
<h2>Watch for scams</h2>
<p>Nobody needs a fee, a password or a one-time code to send you a settlement payment. See <a href="../is-my-settlement-email-real/">how to check a settlement email</a>.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with Equifax.</p>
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
    slug: 'iphone-siri-and-apple-intelligence-settlement',
    title: 'Apple Siri settlement payout date: when the iPhone 15 Pro and 16 money comes',
    desc: 'Claims for the $250 million Siri and Apple Intelligence settlement closed December 21, 2026. The approval hearing is February 24, 2027. What happens before you are paid.',
    body: `<p><b>Short answer:</b> no payment date has been set. The court holds its final approval hearing on <b>February 24, 2027</b>, and nothing can be paid before the settlement is approved. <a href="https://www.macrumors.com/2026/08/17/siri-ai-settlement-final-approval-in-2027/" rel="noopener">MacRumors</a> expects payments several months after that. Checked December 22, 2026.</p>
<h2>Can I still file?</h2>
<p>The claim deadline was December 21, 2026. Mailed forms had to be postmarked by that day. If you missed it, ask the administrator through the <a href="https://www.smartphoneaisettlement.com/" rel="noopener">official site</a> whether late claims are looked at. Do not count on it.</p>
<h2>What has to happen first</h2>
<ol><li><b>The hearing.</b> A judge in California decides whether the $250 million deal is fair. Older articles say September 2027. The court moved the hearing up in August.</li><li><b>Appeals.</b> Anyone who objected can appeal the approval, which can add a year or more.</li><li><b>Claims review.</b> Watch for an email asking you to fix a problem with your claim.</li><li><b>Payment.</b> Reports on the agreement say valid claims are paid within 60 days after the settlement takes effect.</li></ol>
<h2>How much per iPhone?</h2>
<p>The base payment is $25 per eligible device, and it can rise to at most $95. On November 16, 2026 the class lawyers estimated at least $61 per device based on claims so far. A late rush of claims would lower that.</p>
<h2>Which phones counted</h2>
<p>An iPhone 15 Pro, 15 Pro Max or any iPhone 16 bought between June 10, 2024 and March 29, 2025.</p>
<h2>Not the $95 million Siri case</h2>
<p>The older Lopez settlement was about Siri recording private conversations. Claims closed in July 2025 and payments were reported from January 2026. If you got money for Siri last winter, it was from that one.</p>
<h2>Watch for scams</h2>
<p>Fake "Apple settlement" messages are likely while people wait. Nobody needs a fee, your Apple password or a one-time code to pay you. See <a href="../is-my-settlement-email-real/">how to check a settlement email</a>.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with Apple.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'arthur-j-gallagher-data-breach-payout-date',
    title: 'Arthur J. Gallagher data breach payout date: what we know',
    desc: 'Has the $21 million Arthur J. Gallagher data breach settlement paid? Reports conflict as of December 22, 2026. Status, amounts and who to call.',
    body: `<p><b>Short answer:</b> reports conflict. As of December 22, 2026, we found no official payment date for the $21 million Arthur J. Gallagher data breach settlement. Calling the administrator at <b>(833) 739-0738</b> is the way to settle it for your claim.</p>
<h2>What the reports say</h2>
<ul><li><b>Paid:</b> <a href="https://www.claimdepot.com/settlements/arthur-j-gallagher-data-breach-settlement" rel="noopener">ClaimDepot</a> says approved claimants were paid in December 2025. It does not say where that comes from.</li><li><b>Not paid yet:</b> <a href="https://settlementinsight.com/arthur-j-gallagher-data-breach-settlement" rel="noopener">Settlement Insight</a> says the official homepage still described payment as something to come on December 4, 2026. That note could simply be out of date.</li><li><b>The official site, ajgdatasettlement.com,</b> blocks automated reading, so we could not check it ourselves. Open it in your browser for the latest update.</li></ul>
<h2>What is settled</h2>
<ul><li><b>Claims closed</b> on February 10, 2025. There is no way to file now.</li><li><b>The court gave final approval</b> on February 27, 2025, with no objections (case 1:22-cv-00137, federal court in Illinois).</li><li><b>Who was covered:</b> about 3.5 million people mailed a letter about the 2020 data breach.</li><li><b>Appeals:</b> we found none, but we could not open the court docket to confirm.</li></ul>
<h2>How much it pays</h2>
<p>Under the settlement agreement, claimants could ask for documented losses up to $6,000, and choose either three years of credit monitoring or a cash share. Californians could get up to $100 more. The cash share depends on how many people filed, and we found no confirmed figure. About $7.2 million of the fund went to lawyer fees and costs.</p>
<h2>If your payment has not arrived</h2>
<ol><li>Search your email, including spam, for "Gallagher" and "Kroll". Look for an old check too.</li><li>Call Kroll, the administrator, at (833) 739-0738. Have your claim number ready and ask whether a payment was issued to you.</li><li>If a check was issued, ask about a replacement. Under the agreement checks expire after 90 days, and reissued checks last 60 days. If payments did go out in December 2025, first checks are past that date.</li><li>Moved since you filed? Give them the new address.</li></ol>
<h2>Watch for scams</h2>
<p>Nobody needs a fee, a password or a one-time code to send you a settlement payment. See <a href="../is-my-settlement-email-real/">how to check a settlement email</a>.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with Arthur J. Gallagher or Kroll.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'harvard-pilgrim-settlement-payout-date',
    title: 'Harvard Pilgrim settlement payout date: when it paid and what to do if yours is missing',
    desc: 'The $16 million Harvard Pilgrim data breach settlement paid out around December 3, 2025. Amounts, how payments were sent, and who to contact about a missing one.',
    body: `<p><b>Short answer:</b> the money has gone out. The <a href="https://www.harvardpilgrimdataincidentsettlement.com/dates/" rel="noopener">official site</a> lists an approximate payment date of <b>December 3, 2025</b> and describes the cash award as already distributed. Checked December 22, 2026.</p>
<h2>If yours never came</h2>
<ol><li>Search your email, including spam, for "Harvard Pilgrim settlement" and "Simpluris", the administrator. Payments could be electronic, so there may be no paper check.</li><li>Call 833-296-0892 or write to info@HarvardPilgrimDataIncidentSettlement.com. Give your claim number and ask whether a payment was sent and where.</li><li>Ask directly whether an expired payment can be reissued. The agreement gave people 90 days to cash or accept it, so a payment sent around December 3, 2025 would have lapsed around early March 2026. We did not find a right to a replacement in the parts we read.</li></ol>
<h2>Will there be a second payment?</h2>
<p>None has been announced that we could find. The agreement allows a second round if there is enough left to make it practical, and only for people who cashed or accepted the first. Otherwise leftover money goes to longer credit monitoring or charity.</p>
<h2>What it covered</h2>
<ul><li><b>Who:</b> US residents whose information was involved in the April 17, 2023 Harvard Pilgrim data incident, about 3 million people.</li><li><b>Fund:</b> $16 million.</li><li><b>Cash option:</b> estimated at $150, then adjusted for the number of claims. We found no confirmed final amount.</li><li><b>Documented losses:</b> up to $2,500 for ordinary costs, and up to $35,000 for serious losses such as fraud.</li><li><b>Claims closed</b> on August 25, 2025. There is no way to file now.</li><li><b>Final approval</b> was August 4, 2025, according to two settlement news sites.</li></ul>
<h2>Watch for scams</h2>
<p>Nobody needs a fee, a password or a one-time code to send you a settlement payment. See <a href="../is-my-settlement-email-real/">how to check a settlement email</a>.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with Harvard Pilgrim, Point32Health or Simpluris.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'att-data-breach-settlement-payout-date',
    title: 'AT&T settlement payout date: why nobody has been paid yet',
    desc: 'The $177 million AT&T data breach settlement has not paid. What the court did on December 16, 2026, the estimated amounts per tier, and who to contact.',
    body: `<p><b>Short answer:</b> no payment date has been set. The administrator said in November that payments are not expected in 2026. On December 16, 2026 the judge wrote that the court had <b>not yet entered a final judgment</b>, and payment waits for that and for any appeals. Checked December 23, 2026.</p>
<h2>Where it stands</h2>
<ul><li><b>Claims closed</b> on December 18, 2025.</li><li><b>Approved</b> on October 2, 2026 by a federal judge in Texas (<a href="https://storage.courtlistener.com/recap/gov.uscourts.txnd.391004/gov.uscourts.txnd.391004.85.0.pdf" rel="noopener">court opinion</a>).</li><li><b>December 16, 2026:</b> the court turned down a motion from objectors (<a href="https://storage.courtlistener.com/recap/gov.uscourts.txnd.391004/gov.uscourts.txnd.391004.96.0.pdf" rel="noopener">order</a>) and a request by a group of people who had opted out (<a href="https://storage.courtlistener.com/recap/gov.uscourts.txnd.391004/gov.uscourts.txnd.391004.97.0.pdf" rel="noopener">order</a>). That second group can appeal.</li><li><b>Newer filings:</b> orders dated December 21 are reported. We have not been able to read them.</li></ul>
<h2>When could the money come?</h2>
<p>Settlement Insight, which tracks the case, says payments are due within 60 days after the settlement takes effect. That happens only after a final judgment and the end of any appeals. Some sites give January 2027 dates. Those appear to count from October 2, before any final judgment, so do not plan around them.</p>
<h2>How much?</h2>
<p>These are the administrator's estimates in the court's October opinion, and they can change:</p>
<div class="t"><table><thead><tr><th>Type of claim</th><th>Estimate</th></tr></thead><tbody>
<tr><td>Tier 1</td><td>$39 to $40</td></tr><tr><td>Tier 2</td><td>$7.50 to $8.10</td></tr><tr><td>Tier 3</td><td>$6.50 to $7.10</td></tr><tr><td>Documented losses</td><td>Up to $5,000 or $2,500, depending on the breach</td></tr></tbody></table></div>
<p>The opinion counts about 4.9 million claims, with about 1.1 million rejected, most of them for suspected fraud.</p>
<h2>How it will be sent</h2>
<p>Reports say Venmo or direct deposit if you picked one on the claim form, otherwise a paper check.</p>
<h2>Moved, or changed your details?</h2>
<p>Contact Kroll, the administrator, at (833) 890-4930, or write to AT&amp;T Data Incident Settlement, c/o Kroll Settlement Administration LLC, P.O. Box 5324, New York, NY 10150-5324. Have your claim number ready.</p>
<h2>Watch for scams</h2>
<p>Nobody needs a fee, a password or a one-time code to send you a settlement payment. See <a href="../is-my-settlement-email-real/">how to check a settlement email</a>.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with AT&amp;T or Kroll.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'kaiser-settlement-payout-date',
    title: 'Kaiser settlement payout date: payments are out, and what to do if yours is missing',
    desc: 'The $47.5 million Kaiser Permanente privacy settlement has sent its payments. How they arrive, how much, when checks expire and who to contact.',
    body: `<p><b>Short answer:</b> the money has been sent. An update dated November 20, 2026 on the <a href="https://kaiserprivacysettlement.com/" rel="noopener">official site</a> says checks and electronic payment emails have gone out. Checked December 23, 2026.</p>
<h2>If yours never came</h2>
<ol><li>Search your email, including spam, for <b>noreply@choicepay.com</b>. The official site names it as the sender of the electronic payment emails.</li><li>Look for a paper check too. Some people were paid that way.</li><li>Still nothing? Contact the administrator, Strategic Claims Services, at 1-855-783-3816 or info@KaiserPrivacySettlement.com. By mail: P.O. Box 230, 600 N. Jackson Street, Suite 205, Media, PA 19063. Give your claim number and current address.</li></ol>
<h2>Do not let a check expire</h2>
<p>Under the <a href="https://media.kaiserprivacysettlement.com/wp-content/uploads/2025/12/24131913/Plan-of-Allocation-ExhG_to_Stip.pdf" rel="noopener">payment plan</a>, a check is void 120 days after it was issued, and replacements are not given out as a matter of course. Count from the date printed on yours. Uncashed money may go into a second round if there is enough left.</p>
<h2>How much?</h2>
<p>The court expected about $40 each. Claimants have reported $44.10, according to <a href="https://openclassactions.com/news/kaiser-privacy-settlement-payments-44-10.php" rel="noopener">OpenClassActions</a>. The administrator has not confirmed that figure where we could see it.</p>
<h2>What it was about</h2>
<ul><li><b>The claim:</b> that tracking tools on Kaiser's websites and apps shared information with outside companies.</li><li><b>Fund:</b> $47.5 million. Many sites still show the earlier figure of $46 million.</li><li><b>Claims closed</b> on March 12, 2026. There is no way to file now.</li><li><b>Approved</b> on July 14, 2026, with about 755,000 claims filed on time.</li></ul>
<h2>Watch for scams</h2>
<p>Nobody needs a fee, a password or a one-time code to send you a settlement payment. See <a href="../is-my-settlement-email-real/">how to check a settlement email</a>.</p>
<p>Waiting on another one? See <a href="../class-action-settlement-payout-dates/">payout dates for other closed settlements</a>. Owed is not a law firm and is not affiliated with Kaiser Permanente.</p>
<h2>Still open to file</h2>
${table(open.slice(0, 8))}`
  }, {
    slug: 'liberty-mutual-settlement-deadline',
    title: 'Liberty Mutual settlement deadline: which one is still open',
    desc: 'The Liberty Mutual and Safeco Texas depreciation settlement takes claims until March 17, 2027. Who qualifies, what it pays, and which others have closed.',
    body: `<p><b>Short answer:</b> one Liberty Mutual settlement we found is still taking claims. It is for Texas property policyholders and closes <b>March 17, 2027</b>. Checked December 22, 2026.</p>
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
<p>Already filed and waiting for money? See <a href="../class-action-settlement-payout-dates/">payout dates for settlements that have closed</a>, including <a href="../t-mobile-settlement-second-payment/">T-Mobile</a>, <a href="../equifax-settlement-payout-date/">Equifax</a>, <a href="../rite-aid-settlement-payout-date/">Rite Aid</a>, <a href="../arthur-j-gallagher-data-breach-payout-date/">Arthur J. Gallagher</a>, <a href="../harvard-pilgrim-settlement-payout-date/">Harvard Pilgrim</a>, <a href="../att-data-breach-settlement-payout-date/">AT&amp;T</a>, <a href="../kaiser-settlement-payout-date/">Kaiser</a> and HSHS.</p>
${table(soon)}
<h2>Before you file</h2>
<ul><li>Read who qualifies first. Claim forms are signed under penalty of perjury.</li><li>Find your notice. Many data breach claims ask for the ID and PIN printed on it.</li><li>A figure marked "up to" is usually for losses you can document. The no-paperwork payment is often much smaller.</li><li>Do not wait for the last day. Mailed forms usually have to be postmarked by the deadline.</li></ul>
<p>Want a reminder? <a href="../deadlines.ics">Add these deadlines to your calendar</a>. It is free.</p>`
  }, ...months.map(m => {
    const rows = open.filter(r => r[3].startsWith(m.ym));
    const np = rows.filter(r => r[4] === 'n');
    return {
      slug: `settlement-deadlines-${m.slug}`,
      title: m.ym === '2026-12' && rows.length ? `Class action settlements closing this week: the last ${rows.length} deadlines of December 2026` : `Class action settlement deadlines in ${m.label}`,
      desc: `${rows.length} open class action settlements with claim deadlines in ${m.label}: the date, listed payout and whether you need proof.`,
      body: `<p>${m.ym === '2026-12' && rows.length ? `The last ${rows.length} claim deadlines of 2026 on our list run from ${nice(rows[0][3])} to ${nice(rows[rows.length - 1][3])}. ` : ''}${rows.length ? `These ${rows.length} settlements stop taking claims during ${m.label}. ${np.length} of them do not need receipts for the basic claim.` : `No open settlement on our list closes in ${m.label} right now.`} Open a name to see who qualifies and the official claim site.</p>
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
  // the payment finder reads its facts from the payout dates table, and every payout page points to it
  const finder = require('./finder.js'), get = k => list.find(g => g.slug === k);
  get('what-is-this-settlement-payment').body = finder.body(finder.build(get('class-action-settlement-payout-dates').body));
  for (const g of list) g.body = g.body.replace('<p>Waiting on another one? See', '<p>Got a payment you do not recognize? <a href="../what-is-this-settlement-payment/">Look it up</a>.</p>\n<p>Waiting on another one? See');
  get('class-action-settlement-payout-dates').body = '<p><b>Got money and not sure what it is for?</b> <a href="../what-is-this-settlement-payment/">Look up the name or amount</a>.</p>\n' + get('class-action-settlement-payout-dates').body;
  return list.map(g => ({ slug: g.slug, title: g.title, html: `<!DOCTYPE html>
<html lang="${g.lang || 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(g.title)}</title>
<meta name="description" content="${esc(g.desc)}">
<link rel="canonical" href="${BASE}${g.slug}/">${g.alt ? `
<link rel="alternate" hreflang="${g.lang || 'en'}" href="${BASE}${g.slug}/">
<link rel="alternate" hreflang="${g.lang ? 'en' : 'es'}" href="${BASE}${g.alt}/">` : ''}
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
${g.lang ? `<div class="box">
<h2 style="margin-top:0">Otros acuerdos abiertos</h2>
<p>Owed tiene una lista, en inglés, de ${open.length} acuerdos abiertos. Los ${FREE} que cierran primero se pueden leer gratis. La lista completa cuesta $5, un solo pago. No necesita Owed para cobrar su pago de DoorDash.</p>
<a class="btn" href="../">Ver la lista</a>
</div>
</main>
<footer>Owed es un directorio independiente. No es un bufete de abogados, ni el tribunal, ni el administrador del acuerdo, y nunca maneja reclamos ni dinero.</footer>
</body>
</html>
` : `<div class="box">
<h2 style="margin-top:0">See what else is open</h2>
<p>Owed lists ${open.length} open settlements. The ${FREE} closing soonest are free to read. The full list is $5, one time.</p>
<a class="btn" href="../">See the list</a>
</div>
</main>
<footer>Owed is an independent directory. It is not a law firm, the court or the settlement administrator, and it never handles claims or money. Last checked ${nice(UPDATED)}.</footer>
</body>
</html>
`}` }));
};

// "What is this payment?" page. Status text is read from the payout dates table in guides.js, so it lives in one place.
// n: start of the row's name in that table; k: words people see or type; a: amounts reported; l: words shown on the payment, if known
const F = [
  { n: 'Google cellular data, California', k: 'cellular data class action csupo google android 14 27', a: ['14.27'], l: '"Cellular Data Class Action Settlement Administrator"' },
  { n: 'Aidvantage', k: 'aidvantage knox maximus education robocall tcpa student loan kroll', a: ['1148.77'], l: '"Maximus Education, LLC dba Aidvantage"' },
  { n: 'People Data Labs', k: 'people data labs pdl cochrane simpluris colorado cell phone', a: ['382.27'], l: '"Cochrane v People Data Labs"' },
  { n: 'YouTube Face Blur', k: 'youtube you tube face blur biometric bipa illinois colombo marschke verita google', a: ['991.86', '1000'] },
  { n: 'Hetero, Aurobindo', k: 'hetero aurobindo vivimed valsartan losartan irbesartan sartan consumer medication drug camber', a: ['321.30', '514.08'], l: '"Hetero Aurobindo Vivimed Consumer Settlement"' },
  { n: 'Werner', k: 'werner enterprises abarca trucker truck driver wage atticus', a: [] },
  { n: 'DoorDash delivery', k: 'doordash door dash dasher dashers nyc new york simpluris dcwp delivery worker', a: [] },
  { n: 'Cencora', k: 'cencora lash group amerisourcebergen patient data breach', a: ['25.58', '51.17'] },
  { n: 'SunTrust', k: 'suntrust sun trust truist overdraft bickerstaff georgia bank', a: ['63.91'] },
  { n: 'Poppi', k: 'poppi soda prebiotic drink vngr beverage litigation', a: ['1.98', '5.30'], l: '"VNGR Beverage Litigation"' },
  { n: 'T-Mobile', k: 't-mobile tmobile t mobile data breach myprepaidcenter', a: ['108'] },
  { n: 'Oracle', k: 'oracle katz privacy settlement', a: ['37.42'] },
  { n: 'Cash App', k: 'cash app cashapp block security', a: [] },
  { n: 'ATM fees', k: 'atm class action surcharge visa mastercard mackmin', a: [] },
  { n: 'Blue Cross', k: 'blue cross blue shield bcbs subscriber health insurance', a: [] },
  { n: 'Kaiser', k: 'kaiser permanente web tracking', a: [] },
  { n: '23andMe', k: '23andme 23 and me dna', a: [] },
  { n: 'Apple Siri (Lopez', k: 'apple siri lopez voice assistant', a: [] },
  { n: 'Harvard Pilgrim', k: 'harvard pilgrim health care point32health', a: [] },
  { n: 'Arthur J. Gallagher', k: 'arthur j gallagher ajg insurance', a: [] },
  { n: 'Avast', k: 'avast ftc refund antivirus', a: [] },
  { n: 'Fortnite', k: 'fortnite epic games ftc refund', a: [] },
  { n: 'Amazon Prime delivery', k: 'amazon prime dc prime subscription settlement washington epiq', a: [], l: '"DC Prime Subscription Settlement"' },
  { n: 'Amazon Prime (FTC', k: 'amazon prime ftc refund', a: [] },
  { n: 'Equifax 2017', k: 'equifax data breach', a: [] },
  { n: 'NCAA volunteer', k: 'ncaa volunteer coach colon ray a.b. data ab data college coaches', a: [] },
  { n: 'PPL home care', k: 'ppl public partnerships cdpap calderon home care personal assistant caregiver aide atticus', a: [] },
  { n: 'Travel Guard', k: 'travel guard travel fee settlement aig insurance expedia orbitz travelocity united airlines miller angeion', a: [], l: '' },
  { n: 'Allianz', k: 'allianz global assistance travel insurance assistance fee settlement aga service event ticket protection elgindy angeion', a: [] },
  { n: 'HSHS', k: 'hshs hospital sisters health system prevea', a: [] },
  { n: 'Rite Aid', k: 'rite aid pharmacy', a: [] },
  { n: 'AT&amp;T', k: 'att at t at&t snowflake data breach', a: [] },
  { n: 'Google Play', k: 'google play store states attorneys general', a: [] },
  { n: 'Google Assistant', k: 'google assistant privacy home speaker', a: [] },
  { n: 'Google cellular data, other', k: 'google cellular data taylor federal android', a: [] },
  { n: 'Capital One 360', k: 'capital one 360 savings', a: [] },
  { n: 'Zantac', k: 'zantac ranitidine gsk pfizer sanofi keller postman', a: [] },
  { n: 'Apple Siri and Apple', k: 'apple intelligence siri iphone 15 16', a: [] }
];
exports.build = payoutBody => {
  const rows = [...payoutBody.matchAll(/<tr><td>([\s\S]*?)<\/td><td>([\s\S]*?)<\/td><td>([\s\S]*?)<\/td><\/tr>/g)].map(m => ({ name: m[1].replace(/<[^>]+>/g, ''), dl: m[2], st: m[3] }));
  return F.map(f => { const r = rows.find(r => r.name.startsWith(f.n)); if (!r) throw Error('No payout row for ' + f.n); return { name: r.name, st: r.st, k: f.k, a: f.a, l: f.l || '' }; });
};
exports.body = D => `<p>A check, Zelle, PayPal or Venmo payment from a name you do not know may be a class action settlement. Type the name, the case or the exact amount.</p>
<style>.q{display:block;width:100%;font:inherit;font-size:1.15rem;padding:14px;border:2px solid #111110;background:#fffdf6;margin:8px 0 14px}.hit{background:#fffdf6;border:1px solid #11111030;padding:16px;margin:12px 0}.hit h3{font:400 1.25rem/1.25 Georgia,serif;margin-bottom:6px}</style>
<label for="q"><b>What does the payment say?</b></label>
<input class="q" id="q" type="search" autocomplete="off" placeholder="Knox v. Maximus, or 14.27">
<div id="out" aria-live="polite"></div>
<p>What you type stays on this page. It is not sent anywhere.</p>
<h2>Payments people are asking about now</h2>
<div class="t"><table><thead><tr><th>Settlement</th><th>Reported amount</th><th>Words on the payment</th><th>Status</th></tr></thead><tbody>
${D.filter(d => d.a.length).map(d => `<tr><td>${d.name}</td><td>${d.a.map(a => '$' + Number(a).toLocaleString('en-US', { minimumFractionDigits: a.includes('.') ? 2 : 0 })).join(' or ')}</td><td>${d.l || 'Not known'}</td><td>${d.st}</td></tr>`).join('\n')}
</tbody></table></div>
<p>Most of these amounts come from payments people showed in public, as reported by settlement news sites. Yours can be different and still be real.</p>
<h2>A match is not proof</h2>
<p>Scammers copy the names of real settlements. Before you tap anything:</p>
<ol><li>Open PayPal, Venmo or your bank app yourself. If the payment is real, it is there too.</li><li>Type the official settlement address yourself. Do not use the link in the message.</li><li>Never pay a fee, share a password or read out a one-time code to get a settlement payment.</li><li>Do not send money back to someone who says they paid you by mistake. Ask your bank first.</li></ol>
<p>See <a href="../is-my-settlement-email-real/">7 checks for a settlement email or letter</a>.</p>
<h2>Why you got money without filing a claim</h2>
<p>Some settlements pay everyone in the group automatically, using records the company already had. Others pay a second round to people who filed long ago. A payment may also come from an administrator such as Kroll, Simpluris, Epiq or Angeion, so the company you dealt with is not always in the sender name.</p>
<h2>Still cannot tell what it is?</h2>
<ul><li>Look at the memo line, the back of the check or the full message for a case name. It usually has a "v." in it.</li><li>Search for that case name with the word "settlement", then look for the site named in the court notice.</li><li>For a check, look up the bank's number yourself and ask whether the check is good before you deposit it.</li></ul>
<p>Waiting for one instead? See <a href="../class-action-settlement-payout-dates/">payout dates for closed settlements</a>. Owed is not a law firm and is not affiliated with any company or administrator named here.</p>
<script>
(function(){
const D=${JSON.stringify(D).replace(/</g, '\\u003c')};
const q=document.getElementById('q'),out=document.getElementById('out'),norm=s=>s.toLowerCase().replace(/&amp;/g,'&').replace(/[^a-z0-9.&]+/g,' ').trim();
const skip=new Set('the a an of and v vs from class action settlement administrator payment check fund llc inc my is what data breach deposit zelle paypal venmo claim'.split(' '));
function find(t){
  const m=t.replace(/,/g,'').match(/\\d+(\\.\\d{1,2})?/),amt=m?Number(m[0]):null,W=norm(t).replace(/\\./g,' ').split(' ').filter(w=>w.length>1&&!skip.has(w)&&!/^\\d+$/.test(w));
  return D.map(d=>{const hay=' '+norm(d.name+' '+d.k).replace(/\\./g,' ')+' ',hits=W.filter(w=>hay.includes(' '+w)).length,money=amt!==null&&d.a.some(a=>Number(a)===amt);
    return{d,money,s:(W.length?hits/W.length:0)+(money?1:0)}}).filter(x=>x.s>=.5).sort((a,b)=>b.s-a.s).slice(0,4)}
function show(){
  out.textContent='';const t=q.value.trim();if(t.length<2)return;const R=find(t);
  if(!R.length){const p=document.createElement('div');p.className='hit';p.innerHTML='<h3>No match on our list</h3><p>That does not mean it is fake. We only list settlements we have checked. Try one word from the case name, or use the steps below.</p>';out.append(p);return}
  for(const{d,money}of R){const p=document.createElement('div');p.className='hit';p.innerHTML='<h3>'+d.name+'</h3><p>'+d.st+'</p>'+(money?'<p>This exact amount has been reported for this settlement. Other payments can have the same amount, so check the name too.</p>':'')+(d.l?'<p>Words reported on the payment: '+d.l+'</p>':'');out.append(p)}
}
q.addEventListener('input',show);window.payFind=find;
})();
</script>`;

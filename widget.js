// The embeddable deadline list. Used by build-pages.js.
module.exports = ({ rows, BASE }) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Settlement deadlines from Owed</title><meta name="robots" content="noindex">
<style>*{box-sizing:border-box;margin:0}body{font:15px/1.4 "Segoe UI",system-ui,sans-serif;background:#fffdf6;color:#111110;padding:14px 16px}
h1{font:400 1.25rem/1.2 Georgia,serif;margin-bottom:6px}a{color:inherit}li{list-style:none;display:flex;gap:12px;align-items:baseline;padding:9px 0;border-top:1px solid #1111101f}ul{padding:0}
b{flex:0 0 62px;color:#c2321f;font-size:.86rem}span{flex:1}small{display:block;color:#4f4c45}p{border-top:1px solid #1111101f;padding-top:10px;font-size:.82rem;color:#4f4c45}</style></head>
<body><h1>Settlement deadlines coming up</h1><ul id="l"></ul><p>Only file if you truly qualify. Filing is free. List by <a href="${BASE}" target="_blank" rel="noopener">Owed</a>.</p>
<script>
const R=${JSON.stringify(rows).replace(/</g, '\\u003c')};
const now=new Date().setHours(0,0,0,0),L=document.getElementById('l');
R.map(r=>[...r,Math.round((new Date(r[2]+'T00:00:00')-now)/864e5)]).filter(r=>r[4]>=0).slice(0,5).forEach(r=>{
const li=document.createElement('li'),b=document.createElement('b'),s=document.createElement('span'),a=document.createElement('a'),m=document.createElement('small');
b.textContent=r[4]===0?'Today':r[4]===1?'1 day':r[4]+' days';a.textContent=r[0];a.href=r[3];a.target='_blank';a.rel='noopener';m.textContent='Listed payout: '+r[1];s.append(a,m);li.append(b,s);L.append(li)});
</script></body></html>
`;

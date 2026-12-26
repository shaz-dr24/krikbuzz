// Run from the krikbuzz folder: node lively.js
const fs = require('fs');
const file = 'public/index.html';

const addon = String.raw`<!--lively-->
<style>
header{position:relative;overflow:hidden;background:linear-gradient(120deg,#12063a,#3a1a8c,#0b5fa5,#12063a);background-size:300% 300%;animation:flow 12s ease infinite}
header.csk{background-image:linear-gradient(120deg,#2b1200,#a34a00,#e08a00,#2b1200)}
.teams{display:flex;justify-content:center;align-items:center;gap:clamp(12px,6vw,56px);margin-top:12px}
.side{text-align:center;opacity:.55;transition:.5s}.side svg{width:clamp(64px,16vw,96px);filter:drop-shadow(0 6px 12px #0008)}
.side div{font:800 1.2rem 'Barlow Condensed',sans-serif}.side.on{opacity:1;transform:scale(1.08)}.side.on svg{animation:float 2.4s ease-in-out infinite}
.vs{font:800 2rem 'Barlow Condensed',sans-serif;color:var(--gold)}
.card{box-shadow:0 8px 24px #0003;border-top:3px solid var(--blue)}
.primary,.picks button{background:linear-gradient(135deg,#6d3df5,#1e88e5);color:#fff;border:0}
button{transition:transform .15s}button:hover{transform:translateY(-2px)}button:active{transform:scale(.95)}
#feed li{animation:slide .45s ease-out}.dot.four,.dot.six,.dot.out{animation:spin .6s ease-out}
.pop{animation:pop .5s}#net.live:before{animation:pulse 1.2s infinite}
#burst{position:fixed;inset:0;display:grid;place-items:center;pointer-events:none;z-index:20}
#burst b{font:800 clamp(4rem,18vw,10rem) 'Barlow Condensed',sans-serif;color:#fff;padding:0 32px;border-radius:24px;animation:burst 1.6s forwards}
#burst i{position:absolute;width:10px;height:16px;animation:fly 1.4s ease-out forwards}
@keyframes flow{50%{background-position:100% 50%}}@keyframes float{50%{translate:0 -8px}}
@keyframes slide{from{opacity:0;transform:translateX(-30px)}}@keyframes spin{from{transform:rotate(-360deg) scale(.3)}}
@keyframes pop{40%{transform:scale(1.18);color:#ffc53d}}@keyframes pulse{50%{box-shadow:0 0 0 6px #35e08a33}}
@keyframes burst{0%{transform:scale(0) rotate(-15deg)}25%{transform:scale(1.15)}40%,75%{transform:scale(1)}100%{opacity:0;transform:scale(1.3)}}
@keyframes fly{to{transform:translate(var(--x),var(--y)) rotate(720deg);opacity:0}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}#burst{display:none}}
</style>
<script>
(()=>{
const shield=(fill,art)=>'<svg viewBox="0 0 100 110" aria-hidden="true"><path d="M50 3 95 18V55Q92 90 50 107 8 90 5 55V18Z" fill="'+fill+'" stroke="#fff" stroke-width="4"/>'+art+'</svg>';
const crests=[
 ['Chennai Chargers',shield('#f59e0b','<path d="M58 16 28 60H47L40 94 73 45H53Z" fill="#fff"/>')],
 ['Mumbai Mariners',shield('#1d4ed8','<g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M20 62q10-12 20 0t20 0 20 0M24 80q9-10 17 0t17 0 17 0"/></g><circle cx="50" cy="34" r="12" fill="#ffc53d"/>')]];
const $=i=>document.getElementById(i),header=document.querySelector('header');
const teams=document.createElement('div');teams.className='wrap teams';
teams.innerHTML=crests.map(c=>'<div class="side">'+c[1]+'<div>'+c[0]+'</div></div>').join('<span class="vs">VS</span>');
header.querySelector('.hero').before(teams);
const watch=(id,fn)=>new MutationObserver(fn).observe($(id),{childList:true});
watch('team',()=>{const sides=teams.querySelectorAll('.side');crests.forEach((c,i)=>sides[i].classList.toggle('on',$('team').textContent.startsWith(c[0])));header.classList.toggle('csk',$('team').textContent.startsWith('Chennai'))});
watch('runs',()=>{$('runs').classList.remove('pop');void $('runs').offsetWidth;$('runs').classList.add('pop')});
const burst=document.createElement('div');burst.id='burst';burst.setAttribute('aria-hidden','true');document.body.append(burst);
const start=Date.now(),colors=['#ffc53d','#35e08a','#4b7bf0','#ff5d8f','#fff'];let timer;
watch('over',list=>{
 if(Date.now()-start<3000)return;
 for(const m of list)for(const n of m.addedNodes){
  const c=n.classList,hit=c.contains('six')?['SIX!','#d97706']:c.contains('four')?['FOUR!','#2457d6']:c.contains('out')?['WICKET!','#d92d3a']:null;
  if(!hit)continue;
  const b=document.createElement('b');b.textContent=hit[0];b.style.background=hit[1];burst.replaceChildren(b);
  if(!c.contains('out'))for(let k=0;k<50;k++){const i=document.createElement('i');i.style.background=colors[k%5];i.style.setProperty('--x',(Math.random()-.5)*90+'vw');i.style.setProperty('--y',(Math.random()-.5)*90+'vh');burst.append(i)}
  clearTimeout(timer);timer=setTimeout(()=>burst.replaceChildren(),1700);
 }
});
})();
</script>
<!--/lively-->
`;

const page = fs.readFileSync(file, 'utf8').replace(/<!--lively-->[\s\S]*<!--\/lively-->\n?/, '');
fs.writeFileSync(file, page.replace('</body>', () => addon + '</body>'));
console.log('Done. Refresh the browser.');

/* Redesign layer: sky header, bottom bar, dark mode, motion, search touches. Prayer-time logic is untouched. */
(function(){
const q=s=>document.querySelector(s),root=document.documentElement;
const still=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
const make=h=>{const t=document.createElement("template");t.innerHTML=h.trim();return t.content.firstChild};
/* theme */
let saved=null;try{saved=localStorage.getItem("km-theme")}catch(e){}
function theme(d){root.classList.toggle("dark",d);const m=q('meta[name="theme-color"]');if(m)m.content=d?"#0a1f18":"#0f3f2d";const b=q("#thm");if(b)b.textContent=d?"☀ Light mode":"☾ Dark mode"}
/* sky header: one shaded mosque skyline */
const head=q(".band.top");
const SKY={night:"#04110d,#0d2b24 60%,#1d4a3b",dawn:"#132b33,#3f5f66 55%,#d6b483",day:"#2f6f73,#6ea59a 55%,#d9e2c4",asr:"#2e5c5a,#8f9a6c 55%,#e0b565",dusk:"#1f3640,#75525a 50%,#dc9554"};
const dome=(x,w,base,h)=>`<path fill="url(#vol)" d="M${x-w/2} ${base}C${x-w*.62} ${base-h*.55} ${x-w*.12} ${base-h*.7} ${x} ${base-h}C${x+w*.12} ${base-h*.7} ${x+w*.62} ${base-h*.55} ${x+w/2} ${base}Z"/><path stroke="#e3c77f" stroke-width="1.5" d="M${x} ${base-h}v-9"/>`;
const tower=(x,top)=>`<rect fill="url(#vol)" x="${x-6}" y="${top}" width="12" height="${120-top}"/><rect fill="url(#vol)" x="${x-9}" y="${top+20}" width="18" height="5" rx="2"/>`+dome(x,16,top,18);
const block=(x,w,top)=>`<rect fill="url(#wall)" x="${x}" y="${top}" width="${w}" height="${120-top}"/>`;
const art=`<svg class="art" viewBox="0 0 720 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>
<linearGradient id="vol"><stop offset="0" stop-color="#1c5540"/><stop offset=".32" stop-color="#3f8064"/><stop offset=".62" stop-color="#17493a"/><stop offset="1" stop-color="#08231a"/></linearGradient>
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#23604a"/><stop offset="1" stop-color="#0b2c21"/></linearGradient></defs>
${block(0,720,100)}${[40,200,520,680].map(x=>block(x-34,68,88)+dome(x,54,88,44)).join("")}${block(296,128,80)}${dome(312,34,80,30)}${dome(408,34,80,30)}${dome(360,76,80,62)}${[118,272,448,602].map(x=>tower(x,48)).join("")}
<g class="win">${[196,212,330,348,364,382,500,516,36,676].map(x=>`<path d="M${x} 110v-8q4-7 8 0v8Z"/>`).join("")}</g>
<path class="base" d="M0 130V119Q180 108 360 118T720 114V130Z"/></svg>`;
const verse=head?[...head.querySelectorAll(".arb,.tr")]:[];
if(head){
 head.insertAdjacentHTML("afterbegin",Object.entries(SKY).map(([k,v])=>`<div class="sky" data-k="${k}" style="background:linear-gradient(${v})"></div>`).join("")+
 `<div class="stars">${Array.from({length:40},(_,i)=>`<i style="left:${i*37%100}%;top:${i*53%97}%"></i>`).join("")}</div><div class="orb" id="sun"></div><div class="orb" id="moon"></div><div class="cloud" style="left:-30px;top:96px"></div><div class="cloud" style="left:45%;top:70px;animation-duration:55s"></div>${art}<div class="hero"></div>`);
 const hero=head.querySelector(".hero");verse.forEach(v=>hero.appendChild(v));hero.appendChild(make('<div id="nj"></div>'))}
function scene(){
 if(!head)return;const d=ist(),now=d.getUTCHours()*60+d.getUTCMinutes(),ymd=ymdOf(d),rise=sunrise(ymd),set=sunset(ymd);
 const k=now<rise-90||now>=set+40?"night":now<rise+60?"dawn":now<set-120?"day":now<set-40?"asr":"dusk";
 head.querySelectorAll(".sky").forEach(s=>s.classList.toggle("on",s.dataset.k===k));
 const sun=q("#sun"),moon=q("#moon"),up=now>=rise&&now<=set,p=(now-rise)/(set-rise);
 sun.style.opacity=up?1:0;if(up){sun.style.left=8+84*p+"%";sun.style.top=70-28*Math.sin(Math.PI*p)+"%"}
 moon.style.opacity=up?0:1;moon.style.left="88%";moon.style.top="42%";
 head.querySelector(".stars").style.opacity=k==="night"?1:k==="dawn"?.4:0;
 head.querySelector(".win").style.opacity={night:1,dusk:.9,dawn:.7}[k]||0;
 const m=DATA&&DATA.masajid.find(x=>x.id===prefs.fav),nj=q("#nj");let h="";
 if(m){let t=dayTimes(m,ymd).find(o=>!o.info&&o.t!=null&&o.t>now),left=t&&t.t-now;
  if(!t){t=dayTimes(m,addDays(ymd,1)).find(o=>o.k==="fajr");left=t&&t.t!=null?t.t+1440-now:null}
  if(t&&t.t!=null){h=make("<div><small></small><b></b><small></small></div>");const [a,b,c]=h.children;a.textContent="Next jamaat · "+m.name;b.textContent=t.name+" "+fmtAP(t.t);c.textContent="in "+(left>=60?Math.floor(left/60)+" h ":"")+left%60+" min"}}
 nj.replaceChildren(h||make("<small>Set “my masjid” to see the next jamaat here.</small>"));
}
/* bottom bar */
const tabs=["Masjids","Prayers","Quran","Duas","More"],go=v=>q(`.tab[data-v="${v}"]`).click();
const group=()=>view==="masjid"?0:view==="quran"?2:view==="duas"?3:1;
const nav=make('<nav id="bnav" aria-label="Sections"><span id="line"></span>'+tabs.map(t=>`<button type="button">${t}</button>`).join("")+"</nav>");
const sheet=make('<div id="sheet" role="dialog" aria-label="More"><button type="button" id="thm"></button><button type="button" data-p="#fbk">Send feedback or issue</button><button type="button" data-p="#feat">App features</button><button type="button" data-p="#vlogin" id="mvol">🔑 Volunteer login</button></div>');
const dim=make('<div id="dim"></div>');document.body.append(nav,dim,sheet);
const sub=make('<div id="sub">'+[["jumuah","Jumu'ah"],["times","Times"],["today","Today"],["eid","Eid"]].map(([v,n])=>`<button type="button" data-v="${v}">${n}</button>`).join("")+"</div>");
q(".wrap").insertBefore(sub,q(".wrap").firstChild);
const close=()=>document.body.classList.remove("sh");
[...nav.querySelectorAll("button")].forEach((b,i)=>b.onclick=()=>{
 if(i===4){q("#mvol").hidden=q("#vlogin").hidden;document.body.classList.add("sh");return}
 go(["masjid","jumuah","quran","duas"][i]);if(i===0){open="__all";render()}scrollTo({top:0})});
sub.onclick=e=>{if(e.target.dataset.v)go(e.target.dataset.v)};
dim.onclick=close;
sheet.onclick=e=>{const b=e.target.closest("button");if(!b)return;
 if(b.id==="thm"){const d=!root.classList.contains("dark"),r=b.getBoundingClientRect();try{localStorage.setItem("km-theme",d?"dark":"light")}catch(x){}
  root.style.setProperty("--x",r.x+r.width/2+"px");root.style.setProperty("--y",r.y+r.height/2+"px");
  const run=()=>{theme(d);close()};if(document.startViewTransition&&!still())document.startViewTransition(run);else run();return}
 close();q(b.dataset.p).click()};
/* after every redraw */
let last=view+"|"+open;
function mark_(){const term=q("#q").value.trim().toLowerCase();if(!term)return;
 document.querySelectorAll("#view .item b,#view .item small").forEach(e=>{const t=e.textContent,i=t.toLowerCase().indexOf(term);if(i<0||e.children.length)return;
  const m=document.createElement("mark");m.textContent=t.slice(i,i+term.length);e.replaceChildren(t.slice(0,i),m,t.slice(i+term.length))})}
function after(){
 const g=group();nav.querySelectorAll("button").forEach((b,i)=>b.setAttribute("aria-current",i===g));q("#line").style.transform=`translateX(${g*100}%)`;
 sub.style.display=g===1?"":"none";sub.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.v===view));
 const key=view+"|"+open,v=q("#view");
 if(key!==last){const [ov,oo]=last.split("|"),c=ov!==view?"fade":open&&open!=="__all"?"fwd":oo&&oo!=="null"?"bwd":"fade";v.className="";void v.offsetWidth;v.className=c;last=key}
 if(view==="masjid"&&open&&open!=="__all"&&!edit&&!v.querySelector(".back")&&v.querySelector(".head")){const back=make('<button type="button" class="back" aria-label="Back to all masajid">←</button>');back.onclick=()=>{open="__all";qe=null;render();scrollTo({top:0})};v.prepend(back)}
 mark_();scene()}
const draw=render;render=function(){draw.apply(this,arguments);after()};
/* search: typing hint and "/" shortcut */
const hints=["Beniapukur","700046","Park Circus"];let h=0,c=0;
if(!still())setInterval(()=>{const i=q("#q");if(i.value||document.activeElement===i)return;if(++c>hints[h].length+14){c=0;h=(h+1)%hints.length}i.placeholder="Search “"+hints[h].slice(0,Math.max(1,c))+"”"},120);
document.addEventListener("keydown",e=>{if(e.key==="Escape")close();if(e.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&!q("#q").hidden){e.preventDefault();q("#q").focus()}});
theme(saved?saved==="dark":matchMedia("(prefers-color-scheme:dark)").matches);
after();setInterval(scene,30000);
})();

const $=s=>document.querySelector(s);
const cats=["All","Wedding","Anniversary","Birthday","Pre-wedding","Portrait"];
const pal=[["#c98f66","#f0dfd2"],["#d9a79a","#f7e4dc"],["#b9a38f","#efe3d6"],["#a98466","#e9d2bd"],["#d8b7a0","#faece2"],["#c2a590","#ead9cb"]];
const T=["Golden hour vows","First dance","Candid laughter","Mehendi details","Silver jubilee","Cake and candles","Seaside pre-wedding","Studio portrait"];
const photos=Array.from({length:12},(_,i)=>({c:cats[1+i%5],t:T[i%8],p:pal[i%6]}));
let cat="All";
const io=new IntersectionObserver(e=>e.forEach(o=>{if(o.isIntersecting){o.target.classList.add("in");io.unobserve(o.target)}}),{threshold:.1});
function gal(){const g=$("#gal");g.innerHTML="";photos.filter(x=>cat=="All"||x.c==cat).forEach((x,i)=>{const d=document.createElement("div");d.innerHTML=`<div class="ph"><b style="background:linear-gradient(${130+i*23}deg,${x.p[0]},${x.p[1]})"></b></div><h3>${x.t}</h3><p>${x.c} · Photography &amp; film</p>`;g.appendChild(d);io.observe(d)})}
$("#tabs").innerHTML=cats.map(c=>`<button class="${c=="All"?"on":""}">${c}</button>`).join("");
$("#tabs").onclick=e=>{if(e.target.tagName=="BUTTON"){cat=e.target.textContent;document.querySelectorAll("#tabs button").forEach(b=>b.classList.toggle("on",b==e.target));gal()}};
const pk={Silver:{pr:25000,t:"1 photographer for 4 hours. Ideal for birthdays and small functions.",d:"150 edited photos",w:"2 weeks",e:"🥈"},Gold:{pr:55000,t:"Photo and video team for 8 hours with a keepsake album and highlight film.",d:"Album + film",w:"3 – 4 weeks",e:"🥇"},Platinum:{pr:110000,t:"Full team across 2 days with drone, cinematic film and two albums.",d:"Film + 2 albums",w:"4 – 6 weeks",e:"💎"}};
const adds={"Instagram reel":5000,"Drone shots":8000,"Extra album":6000,"Same-day edit":7000};
const inr=n=>"₹"+n.toLocaleString("en-IN");
$("#svc").innerHTML=Object.entries(pk).map(([k,v])=>`<div class="row"><div class="ic"><span>${v.e}</span></div><div><h3>${k}</h3><p>${v.t}</p><div class="meta"><div><small>Price</small><b>${inr(v.pr)}</b></div><div><small>Deliverable</small><b>${v.d}</b></div><div><small>Duration</small><b>${v.w}</b></div></div></div></div>`).join("")+`<div class="row"><div class="ic"><span>🎬</span></div><div><h3>Reels &amp; edits</h3><p>Trendy reels, teasers and colour-graded edits made from your event footage.</p><div class="meta"><div><small>Price</small><b>from ₹5,000</b></div><div><small>Deliverable</small><b>Reel / teaser</b></div><div><small>Duration</small><b>3 – 5 days</b></div></div></div></div>`;
$("#ev").innerHTML=["Wedding","Anniversary","Birthday","Pre-wedding","Other event"].map(x=>`<option>${x}</option>`).join("");
$("#pk").innerHTML=Object.keys(pk).map(x=>`<option>${x}</option>`).join("");
$("#ao").innerHTML=Object.keys(adds).map(k=>`<label style="display:flex;flex-direction:row;gap:5px;align-items:center;font-size:.9rem;color:var(--fg)"><input type="checkbox" value="${k}">${k}</label>`).join("");
function tot(){let t=pk[$("#pk").value].pr;document.querySelectorAll("#ao input:checked").forEach(c=>t+=adds[c.value]);return t}
function sum(){const t=tot();$("#sum").innerHTML=`Total <b>${inr(t)}</b> · Advance (30%) <b>${inr(Math.round(t*.3))}</b>`}
$("#f").addEventListener("input",sum);sum();
$("#d").min=new Date().toISOString().slice(0,10);
let user=null;try{user=localStorage.getItem("user")}catch(e){}
function ui(){$("#signbtn").textContent=user?user.split("@")[0]+" · Sign out":"Sign in with Google";list()}
$("#signbtn").onclick=()=>{if(user){user=null;try{localStorage.removeItem("user")}catch(e){}ui()}else $("#dlg").showModal()};
$("#x").onclick=()=>$("#dlg").close();
$("#go").onclick=()=>{const v=$("#em").value.trim();if(!/^[^@\s]+@gmail\.com$/i.test(v)){$("#em2").textContent="Please enter a valid Gmail address.";return}user=v;try{localStorage.setItem("user",v)}catch(e){}$("#dlg").close();ui()};
function save(mode){if(!user){$("#dlg").showModal();return}if(!$("#f").reportValidity())return;
const b={ev:$("#ev").value,pk:$("#pk").value,d:$("#d").value,total:tot(),mode};
let a=[];try{a=JSON.parse(localStorage.getItem("b_"+user)||"[]")}catch(e){}a.push(b);try{localStorage.setItem("b_"+user,JSON.stringify(a))}catch(e){}
$("#msg").textContent=mode=="online"?`Demo payment of ${inr(Math.round(b.total*.3))} successful. Booking confirmed!`:"Request sent. We will call you to confirm your cash booking.";list()}
$("#online").onclick=()=>save("online");$("#cash").onclick=()=>save("cash");
function list(){let a=[];if(user)try{a=JSON.parse(localStorage.getItem("b_"+user)||"[]")}catch(e){}
$("#mine").innerHTML=a.length?`<h3 style="margin-top:24px">Your bookings</h3>`+a.map(b=>`<div class="card">${b.ev} · ${b.pk} · ${b.d} · ${inr(b.total)}<br><b>${b.mode=="online"?"Advance paid":"Cash request pending"}</b></div>`).join(""):""}
$("#theme").onclick=()=>{const r=document.documentElement,cur=r.dataset.theme||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light");r.dataset.theme=cur=="dark"?"light":"dark"};
const HV="h1,h2,h3,p,.lab,nav a,nav b,button,summary,.meta>div,.nums span,.ph,.ic,.sum,.visit a",busy=new WeakSet(),RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
function wipe(el){if(RM||busy.has(el)||el.closest("#intro"))return;
let rs=[];if(el.textContent.trim()&&!el.matches(".ph,.ic")){const r=document.createRange();r.selectNodeContents(el);const m={};[...r.getClientRects()].forEach(q=>{if(q.width<2)return;const k=Math.round(q.top/4);if(m[k]){const o=m[k];o.l=Math.min(o.l,q.left);o.r=Math.max(o.r,q.right)}else m[k]={t:q.top,b:q.bottom,l:q.left,r:q.right}});rs=Object.values(m).sort((a,b)=>a.t-b.t)}
else{const q=el.getBoundingClientRect();rs=[{t:q.top,b:q.bottom,l:q.left,r:q.right}]}
if(!rs.length)return;busy.add(el);const col=el.matches(".ph,.ic")?getComputedStyle(document.documentElement).getPropertyValue("--fg")||"#111":getComputedStyle(el).color;let n=rs.length;
rs.forEach((q,i)=>{const c=document.createElement("div");c.style.cssText=`position:fixed;left:${q.l}px;top:${q.t}px;width:${q.r-q.l}px;height:${q.b-q.t}px;overflow:hidden;pointer-events:none;z-index:90`;const b=document.createElement("div");b.style.cssText=`width:100%;height:100%;background:${col}`;c.appendChild(b);document.body.appendChild(c);
b.animate([{transform:"translateX(-101%)"},{transform:"translateX(0)",offset:.5},{transform:"translateX(101%)"}],{duration:650,delay:i*70,easing:"cubic-bezier(.65,0,.35,1)",fill:"both"}).onfinish=()=>{c.remove();if(--n==0)busy.delete(el)}})}
document.addEventListener("mouseover",e=>{const t=e.target.closest&&e.target.closest(HV);if(t&&!(e.relatedTarget&&t.contains(e.relatedTarget)))wipe(t)});
const rvs=document.querySelectorAll("section>h2,section>.lab,section>p,.nums>div,.row,.faq details");
rvs.forEach((e,i)=>{e.classList.add("rv");e.style.transitionDelay=(i%4)*80+"ms"});
const io2=new IntersectionObserver(es=>es.forEach(o=>{if(o.isIntersecting){o.target.classList.add("in");io2.unobserve(o.target)}}),{threshold:.12});rvs.forEach(e=>io2.observe(e));
const cols=[...document.querySelectorAll(".col i")],band=$("#band");let tk=false;
function sc(){const y=scrollY;cols.forEach((c,i)=>c.style.translate=`0 ${y*[-.06,.1,-.14][i]}px`);band.style.transform=`rotate(${-2.5+Math.min(y/innerHeight,3)*1.6}deg) scale(1.05)`;tk=false}
if(!RM)addEventListener("scroll",()=>{if(!tk){tk=true;requestAnimationFrame(sc)}},{passive:true});
const pin=$("#pin"),cam=$("#cam"),cds=[...document.querySelectorAll(".cd")],stks=[...document.querySelectorAll(".stk")],h1=$("#ph1");
function pn(){const r=pin.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight))),seg=.78/cds.length,w=innerWidth<700?17:24;
cds.forEach((c,i)=>{const s=(p-i*seg)/(seg*1.7),sd=i%2?1:-1;c.style.opacity=s>0&&s<1?Math.min(1,s*6,(1-s)*6):0;c.style.transform=`translate(-50%,-50%) translate(${sd*w}vw,${(.5-s)*105}vh) rotate(${sd*(9-s*18)}deg)`});
cam.style.transform=`translateY(${Math.sin(p*6)*14}px) rotate(${Math.sin(p*9)*9}deg) scale(${1+p*.15})`;
stks.forEach((s,i)=>s.style.transform=`translateY(${-p*(70+i*50)}px) rotate(${i*40+p*160}deg)`);
h1.style.opacity=p>.8?Math.min(1,(p-.8)*8):0}
if(RM){pin.style.height="100vh";h1.style.opacity=1}else{addEventListener("scroll",()=>requestAnimationFrame(pn),{passive:true});pn()}
function endIntro(){const i=$("#intro");if(!i)return;i.classList.add("out");setTimeout(()=>i.remove(),1000)}
$("#skip").onclick=endIntro;
if(matchMedia("(prefers-reduced-motion:reduce)").matches)$("#intro").remove();else setTimeout(endIntro,2900);
gal();ui();

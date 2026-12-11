const $=s=>document.querySelector(s),RM=matchMedia("(prefers-reduced-motion:reduce)").matches,inr=n=>"₹"+n.toLocaleString("en-IN");
/* intro */
const lg=$(".lg");["Silu Films","Studio"].forEach((w,i)=>{const s=document.createElement("span");s.textContent=w;s.style.animationDelay=(.5+i*.35)+"s";lg.appendChild(s)});
for(let i=0;i<16;i++){const d=document.createElement("i");d.className="str";d.style.cssText=`left:${Math.random()*50-10}%;top:${Math.random()*100}%;--r:${-65+Math.random()*30}deg;animation-delay:${Math.random()*1.2}s`;$("#intro").prepend(d)}
function endIntro(){const i=$("#intro");if(!i)return;i.classList.add("out");setTimeout(()=>i.remove(),1000)}
$("#skip").onclick=endIntro;RM?$("#intro").remove():setTimeout(endIntro,3300);
/* signature moments cards */
const pal=[["#7a4fd0","#2a1450"],["#d9534f","#4a1450"],["#f5c542","#7a3b1c"],["#3d8bd9","#1a1450"],["#e87aa8","#4a1450"],["#5fbf8f","#14405a"]];
const M=[["Golden hour vows","Wedding"],["First dance","Wedding"],["Silver jubilee","Anniversary"],["Candid laughter","Birthday"],["Seaside pre-wedding","Pre-wedding"],["Mehendi details","Wedding"],["Cake and candles","Birthday"],["Studio portrait","Portrait"]];
$("#track").innerHTML=M.map((m,i)=>`<div class="tc" style="background:linear-gradient(${150+i*20}deg,${pal[i%6][0]},${pal[i%6][1]})"><em>${String(i+1).padStart(2,"0")}</em><small>${m[1]}</small><b>${m[0]}</b></div>`).join("");
$("#qc").innerHTML=["💍","🎂","🥂","💐","🎬"].map((e,i)=>`<div class="qc" style="background:linear-gradient(${140+i*25}deg,${pal[i][0]},${pal[i][1]})">${e}</div>`).join("");
const pp=el=>{const r=el.getBoundingClientRect();return Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)))},hs=$("#hs"),hq=$("#hq"),tr=$("#track"),qcs=[...document.querySelectorAll(".qc")];
function scroll(){let p=pp(hs);tr.style.transform=`translate(${-p*(tr.scrollWidth-innerWidth*.8)}px,-45%)`;$("#gh1").style.transform=`translateX(${-p*8}vw)`;
p=pp(hq);qcs.forEach((c,i)=>{const s=Math.min(1,Math.max(0,(p-.12-i*.13)/.25));c.style.opacity=s>0?1:0;c.style.transform=`translate(-50%,-50%) translate(${(i-2)*(innerWidth<700?11:9)}vw,${(1-s)*110}vh) rotate(${(i-2)*6}deg)`});$("#qt").style.opacity=p>.35?.25:1}
if(RM){hs.style.height=hq.style.height="auto"}else{addEventListener("scroll",()=>requestAnimationFrame(scroll),{passive:true});scroll()}
/* packages */
const pk={Silver:{pr:25000,t:"1 photographer for 4 hours. Ideal for birthdays and small functions.",d:"150 edited photos",w:"2 weeks"},Gold:{pr:55000,t:"Photo and video team for 8 hours with a keepsake album and highlight film.",d:"Album + film",w:"3 – 4 weeks"},Platinum:{pr:110000,t:"Full team across 2 days with drone, cinematic film and two albums.",d:"Film + 2 albums",w:"4 – 6 weeks"}};
const adds={"Instagram reel":5000,"Drone shots":8000,"Extra album":6000,"Same-day edit":7000};
$("#svc").innerHTML=Object.entries(pk).map(([k,v])=>`<div class="pc"><h3>${k}</h3><p>${v.t}</p><div class="meta"><div><small>Price</small><b>${inr(v.pr)}</b></div><div><small>Deliverable</small><b>${v.d}</b></div><div><small>Duration</small><b>${v.w}</b></div></div></div>`).join("")+`<div class="pc"><h3>Reels &amp; edits</h3><p>Trendy reels, teasers and colour-graded edits from your event footage.</p><div class="meta"><div><small>Price</small><b>from ₹5,000</b></div><div><small>Duration</small><b>3 – 5 days</b></div></div></div>`;
/* reveal */
const rv=document.querySelectorAll("section .lab,section .big,section .gh2,.pc,.two>div>p,.faq details");rv.forEach((e,i)=>{e.classList.add("rv");e.style.transitionDelay=(i%4)*80+"ms"});
const io=new IntersectionObserver(es=>es.forEach(o=>{if(o.isIntersecting){o.target.classList.add("in");io.unobserve(o.target)}}),{threshold:.12});rv.forEach(e=>io.observe(e));
/* booking */
$("#ev").innerHTML=["Wedding","Anniversary","Birthday","Pre-wedding","Other event"].map(x=>`<option>${x}</option>`).join("");
$("#pk").innerHTML=Object.keys(pk).map(x=>`<option>${x}</option>`).join("");
$("#ao").innerHTML=Object.keys(adds).map(k=>`<label><input type="checkbox" value="${k}">${k}</label>`).join("");
const tot=()=>{let t=pk[$("#pk").value].pr;document.querySelectorAll("#ao input:checked").forEach(c=>t+=adds[c.value]);return t};
const sum=()=>{const t=tot();$("#sum").innerHTML=`Total <b>${inr(t)}</b> · Advance (30%) <b>${inr(Math.round(t*.3))}</b>`};
$("#f").addEventListener("input",sum);sum();$("#d").min=new Date().toISOString().slice(0,10);
let user=null;try{user=localStorage.getItem("user")}catch(e){}
function ui(){$("#signbtn").textContent=user?user.split("@")[0]+" · Sign out":"Sign in with Google";list()}
$("#signbtn").onclick=()=>{if(user){user=null;try{localStorage.removeItem("user")}catch(e){}ui()}else $("#dlg").showModal()};
$("#x").onclick=()=>$("#dlg").close();
$("#go").onclick=()=>{const v=$("#em").value.trim();if(!/^[^@\s]+@gmail\.com$/i.test(v)){$("#em2").textContent="Please enter a valid Gmail address.";return}user=v;try{localStorage.setItem("user",v)}catch(e){}$("#dlg").close();ui()};
function save(mode){if(!user){$("#dlg").showModal();return}if(!$("#f").reportValidity())return;const b={ev:$("#ev").value,pk:$("#pk").value,d:$("#d").value,total:tot(),mode};let a=[];try{a=JSON.parse(localStorage.getItem("b_"+user)||"[]")}catch(e){}a.push(b);try{localStorage.setItem("b_"+user,JSON.stringify(a))}catch(e){}
$("#msg").textContent=mode=="online"?`Demo payment of ${inr(Math.round(b.total*.3))} successful. Booking confirmed!`:"Request sent. We will call you to confirm your cash booking.";list()}
$("#online").onclick=()=>save("online");$("#cash").onclick=()=>save("cash");
function list(){let a=[];if(user)try{a=JSON.parse(localStorage.getItem("b_"+user)||"[]")}catch(e){}$("#mine").innerHTML=a.length?`<h3 style="margin-top:24px">Your bookings</h3>`+a.map(b=>`<div class="card">${b.ev} · ${b.pk} · ${b.d} · ${inr(b.total)}<br><b>${b.mode=="online"?"Advance paid":"Cash request pending"}</b></div>`).join(""):""}
ui();

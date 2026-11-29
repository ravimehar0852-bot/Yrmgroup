const PHONE="917737676736",PHONE_SHOW="+91 77376 76736";
const ADDRESS="Ring Road, Near Hotel Azira, Vatika Road, Jaipur";
const PROJECTS=[
 {name:"Karni Vihar",loc:"Ram Singhpura Road, Vatika, Jaipur",type:"Township",tags:["Near JDA approved colony","100 feet road","Fresh patta","No brokerage"],rate:19500,pre:19000,status:"Pre-launch"},
 {name:"Radha Govind City",loc:"Jaipur",type:"Township",tags:["JDA approved","RERA","30+ amenities"],status:"Open"},
 {name:"Dev Aangan",loc:"Chandlai Road, Near Azira Hotel, Jaipur",type:"Plots",tags:["Prime location","Easy instalments"],status:"Open"},
 {name:"Shyam Nagar Colony",loc:"Ring Road, Vatika, Jaipur",type:"Plots",tags:["Ring Road access","Ready for site visit"],status:"Open"}
];
const wa=t=>"https://wa.me/"+PHONE+"?text="+encodeURIComponent(t);
const page=location.pathname.split("/").pop()||"index.html";
const links=[["index.html","Home"],["projects.html","Projects"],["calculator.html","Calculator"],["about.html","About"],["contact.html","Contact"]];
document.body.insertAdjacentHTML("afterbegin",`<header><div class="wrap bar"><a class="logo" href="index.html">YMR Group<small>YUGMITANSH REALTY</small></a>
<button class="burger" aria-label="Menu" aria-expanded="false">&#9776;</button><nav>${links.map(l=>`<a href="${l[0]}" class="${page==l[0]?"on":""}">${l[1]}</a>`).join("")}</nav></div></header>`);
document.body.insertAdjacentHTML("beforeend",`<footer><div class="wrap"><div><h3>YMR Group</h3><p>Building trust, creating value, delivering future. JDA approved plots and townships in Jaipur.</p></div>
<div><h3>Pages</h3>${links.map(l=>`<a href="${l[0]}">${l[1]}</a>`).join("")}</div>
<div><h3>Visit us</h3><p>${ADDRESS}</p><a href="tel:+${PHONE}">${PHONE_SHOW}</a><a href="https://instagram.com/ymr.group_" target="_blank" rel="noopener">Instagram @ymr.group_</a></div></div>
<p class="copy">&copy; ${new Date().getFullYear()} YMR Group. All rights reserved.</p></footer>
<a class="float" href="${wa("Hello YMR Group, I want to know about your plots.")}" target="_blank" rel="noopener">WhatsApp</a>`);
const burger=document.querySelector(".burger"),nav=document.querySelector("nav");
burger.onclick=()=>{const o=nav.classList.toggle("open");burger.setAttribute("aria-expanded",o)};
const money=n=>"₹"+Math.round(n).toLocaleString("en-IN");
function card(p){return `<article class="card"><span class="loc">${p.loc}</span><h3>${p.name}</h3>
<div class="badges"><b>${p.status}</b>${p.tags.map(t=>`<b>${t}</b>`).join("")}</div>
<div class="price">${p.rate?money(p.rate)+" <small>per gaj</small>":"<small>Rate on request</small>"}</div>
<a class="btn ghost" target="_blank" rel="noopener" href="${wa("Hello, I want details of "+p.name)}">Ask on WhatsApp</a></article>`}
const home=document.getElementById("featured");
if(home)home.innerHTML=PROJECTS.slice(0,3).map(card).join("");
const pl=document.getElementById("projects");
if(pl){const show=f=>{pl.innerHTML=PROJECTS.filter(p=>f=="All"||p.type==f).map(card).join("")};show("All");
 document.querySelectorAll(".chip").forEach(c=>c.onclick=()=>{document.querySelectorAll(".chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");show(c.dataset.f)})}
const plan=document.getElementById("plan");
if(plan){const info=document.getElementById("plan-info");
 plan.innerHTML=Array.from({length:20},(_,i)=>{const sold=[1,4,7,12,15,18].includes(i);return `<div class="plot ${sold?"sold":""}" data-i="${i+1}" data-s="${sold}">${i+1}</div>`}).join("");
 plan.onclick=e=>{const c=e.target.closest(".plot");if(!c)return;if(c.dataset.s=="true"){info.textContent="Plot "+c.dataset.i+" is sold.";return}
  plan.querySelectorAll(".pick").forEach(x=>x.classList.remove("pick"));c.classList.add("pick");
  info.innerHTML="Plot "+c.dataset.i+" is available. <a href='"+wa("I am interested in plot "+c.dataset.i+" (sample layout)")+"' target='_blank' rel='noopener'><b>Ask about it</b></a>"}}
const calc=document.getElementById("calc");
if(calc){const f=calc.elements,out=document.getElementById("out");
 f.project.innerHTML=PROJECTS.filter(p=>p.rate).map(p=>`<option value="${p.rate}">${p.name} (${money(p.rate)}/gaj)</option>`).join("")+`<option value="">Other (enter rate)</option>`;
 const run=()=>{const rate=+f.project.value||+f.rate.value||0,gaj=+f.gaj.value||0,dp=+f.down.value||0,yr=+f.years.value||0,ir=(+f.roi.value||0)/1200;
  f.rate.parentElement.style.display=f.project.value?"none":"grid";
  const total=rate*gaj,loan=Math.max(total*(1-dp/100),0),n=yr*12;
  const emi=n?(ir?loan*ir*Math.pow(1+ir,n)/(Math.pow(1+ir,n)-1):loan/n):0;
  out.innerHTML=`<p><span>Total plot cost</span><b>${money(total)}</b></p><p><span>Down payment</span><b>${money(total-loan)}</b></p><p><span>Balance</span><b>${money(loan)}</b></p><p><span>Monthly EMI</span><b>${money(emi)}</b></p>`};
 calc.oninput=run;run()}
const cf=document.getElementById("contact-form");
if(cf)cf.onsubmit=e=>{e.preventDefault();const d=new FormData(cf);
 window.open(wa(`Hello YMR Group,\nName: ${d.get("name")}\nPhone: ${d.get("phone")}\nInterested in: ${d.get("interest")}\n${d.get("msg")}`),"_blank")};

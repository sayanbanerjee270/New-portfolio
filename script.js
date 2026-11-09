/* ===== EDIT THESE ===== */
const CONFIG={
  name:"SAYAN BANERJEE",
  email:"sayanb3018@gmail.com",           // messages are delivered here
  roles:["full-stack developer","competitive programmer","backend tinkerer","bug hunter"]
};
const SKILLS={
  "languages":[["C",5],["JavaScript",4],["C++",4],["Python",3],["HTML,CSS",4]],
  "web and backend":[["React / Next.js",4],["Node / Express",4],["REST",4],["MongoDB",4]],
  "tools and cs":[["Git / Github",4],["Data structures",5],["System design",3]]
};
/* ====================== */

const $=s=>document.querySelector(s);
document.title=CONFIG.name+" | root@portfolio";
$("#name").textContent=CONFIG.name;$("#name").dataset.t=CONFIG.name;

/* skills */
$("#skgrid").innerHTML=Object.entries(SKILLS).map(([k,v])=>`<div><h3>${k}</h3><ul>${v.map(([n,l])=>`<li><span>${n}</span><span class="bar8">${"█".repeat(l)}<s>${"░".repeat(5-l)}</s></span></li>`).join("")}</ul></div>`).join("");

/* boot sequence */
const boot=$("#boot");
const lines=[
 "<b>[ ok ]</b> mounting /dev/portfolio",
 "<b>[ ok ]</b> loading theme: ultraviolet-amber",
 "<b>[ ok ]</b> starting projects.service",
 "<i>[warn]</i> caffeine level critical",
 "<b>[ ok ]</b> handshake complete",
 "",
 "welcome, visitor. (click to skip)"
];
let bi=0;
function bootStep(){
  if(bi<lines.length){boot.innerHTML+=lines[bi++]+"\n";setTimeout(bootStep,260)}
  else setTimeout(()=>boot.classList.add("off"),500);
}
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
if(reduce){boot.classList.add("off")}else{bootStep()}
boot.onclick=()=>boot.classList.add("off");
setTimeout(()=>boot.classList.add("off"),4200);

/* typing roles */
let ri=0,ci=0,del=false;
(function type(){
  const w=CONFIG.roles[ri];
  $("#typed").textContent="> "+w.slice(0,ci);
  if(!del&&ci<w.length){ci++;setTimeout(type,70)}
  else if(!del){del=true;setTimeout(type,1400)}
  else if(ci>0){ci--;setTimeout(type,35)}
  else{del=false;ri=(ri+1)%CONFIG.roles.length;setTimeout(type,300)}
})();

/* random glitch pulse on name */
setInterval(()=>{const n=$("#name");n.classList.add("go");setTimeout(()=>n.classList.remove("go"),550)},5200);

/* matrix rain (kana + hex, violet) */
(function(){
  const c=$("#rain"),x=c.getContext("2d");let w,h,cols,drops;
  const chars="アイウエオカキクケコサシスセソ0123456789ABCDEF<>/{}";
  function size(){w=c.width=innerWidth;h=c.height=innerHeight;cols=Math.floor(w/18);drops=Array.from({length:cols},()=>Math.random()*h/18)}
  size();addEventListener("resize",size);
  setInterval(()=>{
    x.fillStyle="rgba(11,10,18,.12)";x.fillRect(0,0,w,h);
    x.font="14px monospace";
    drops.forEach((d,i)=>{
      x.fillStyle=Math.random()>.97?"#ffb000":"#8a5cff";
      x.fillText(chars[Math.random()*chars.length|0],i*18,d*18);
      if(d*18>h&&Math.random()>.975)drops[i]=0;drops[i]+=1;
    });
  },70);
})();

/* reveal on scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

/* education grade counters */
const cio=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  const el=e.target,to=parseFloat(el.dataset.count),dec=+el.dataset.dec||0,t0=performance.now();
  (function tick(t){
    const p=Math.min((t-t0)/1400,1);
    el.textContent=(to*(1-Math.pow(1-p,3))).toFixed(dec);
    if(p<1)requestAnimationFrame(tick);
  })(t0);
  cio.unobserve(el);
}),{threshold:.6});
document.querySelectorAll(".gv").forEach(el=>cio.observe(el));

/* active nav */
const links=[...document.querySelectorAll("nav a")];
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-40% 0px -55% 0px"});
document.querySelectorAll("section").forEach(s=>so.observe(s));

/* tilt on project cards */
document.querySelectorAll(".proj").forEach(p=>{
  p.addEventListener("mousemove",e=>{const r=p.getBoundingClientRect();const dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;p.style.transform=`perspective(900px) rotateY(${dx*3}deg) rotateX(${-dy*3}deg)`});
  p.addEventListener("mouseleave",()=>p.style.transform="");
});

/* interactive shell */
const out=$("#out"),cmd=$("#cmd");
const go=id=>document.getElementById(id).scrollIntoView({behavior:"smooth"});
const CMDS={
  help:()=>"commands: <em>about, projects, skills, profiles, contact, resume, whoami, ls, clear</em>",
  whoami:()=>CONFIG.name+": developer, problem solver, coffee-driven.",
  ls:()=>"about/  projects/  skills/  profiles/  contact/  resume.pdf",
  about:()=>(go("about"),"opening about..."),
  projects:()=>(go("projects"),"opening projects..."),
  skills:()=>(go("skills"),"opening skills..."),
  education:()=>(go("education"),"opening education..."),
  profiles:()=>(go("profiles"),"opening profiles..."),
  contact:()=>(go("contact"),"opening contact..."),
  resume:()=>(location.hash="profiles","resume is in the profiles section."),
  clear:()=>"",
  "sudo hire me":()=>(go("contact"),"permission granted. Taking you to the contact form."),
};
cmd.addEventListener("keydown",e=>{
  if(e.key!=="Enter")return;
  const v=cmd.value.trim().toLowerCase();cmd.value="";if(!v)return;
  const r=CMDS[v]?CMDS[v]():`command not found: ${v.replace(/[<>&]/g,"")}. Try <em>help</em>.`;
  out.innerHTML="$ "+v.replace(/[<>&]/g,"")+"\n"+r;
});

/* contact: FormSubmit (no backend). Falls back to your mail app. */
$("#cf").addEventListener("submit",async e=>{
  e.preventDefault();
  const f=e.target,st=$("#status"),btn=$("#send");
  const d=Object.fromEntries(new FormData(f));
  if(d._honey)return;
  btn.disabled=true;st.style.color="var(--dim)";st.textContent="transmitting...";
  try{
    const r=await fetch("https://formsubmit.co/ajax/"+encodeURIComponent(CONFIG.email),{
      method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
      body:JSON.stringify({name:d.name,email:d.email,message:d.message,_subject:"Portfolio message from "+d.name,_replyto:d.email})
    });
    if(!r.ok)throw 0;
    st.style.color="var(--ice)";st.textContent="Message sent. I will reply to "+d.email+" soon.";f.reset();
  }catch(_){
    st.style.color="var(--coral)";
    st.innerHTML="Could not send directly. <a href=\"mailto:"+CONFIG.email+"?subject="+encodeURIComponent("Portfolio message from "+d.name)+"&body="+encodeURIComponent(d.message+"\n\n"+d.name+" ("+d.email+")")+"\">Open in your mail app</a> instead.";
  }
  btn.disabled=false;
});
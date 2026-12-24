{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const liga=(a,t)=>{a.href="https://wa.me/5535997297030?text="+encodeURIComponent(t);a.target="_blank";a.rel="noopener"},oi="Olá! Vi o site da ITA Gym e quero saber como começar a treinar.";
$$("[data-wa]").forEach(a=>liga(a,oi));$("[data-year]").textContent=new Date().getFullYear();
$$("h2").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]}))});
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// tocar na pedra faz a areia ondular de novo
const lg=$(".topo__l"),t0=performance.now(),onda=()=>{if(performance.now()-t0<3300||lg.classList.contains("de-novo"))return;lg.classList.add("de-novo");setTimeout(()=>lg.classList.remove("de-novo"),1700)};lg.onpointerenter=onda;lg.onclick=onda;
// pilha de pedras: a primeira escolha fica embaixo, a última em cima
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,mt=$(".monte__p"),bs=$$(".esc button"),pilha=[],W=[96,86,77,68,60,52],X=[0,-10,9,-7,8,-3],G=[0,-1.2,1.4,-1,1.6,-1.4],junta=l=>l.length<2?l.join(""):l.slice(0,-1).join(", ")+" e "+l.at(-1);
const arruma=()=>{pilha.forEach((p,i)=>{p.el.style.cssText=`--n:${i};--w:${W[i]}%;--x:${X[i]}px;--g:${G[i]}deg`;p.el.classList.toggle("topo-p",i==pilha.length-1&&i>0)});
const t=junta(pilha.map(p=>p.b.dataset.m));$("[data-sua]").textContent=pilha.length==6?"Pilha completa: as seis pedras no lugar.":pilha.length?"Na sua pilha: "+t+".":"Sua pilha está vazia. Escolha a primeira pedra.";
liga($("[data-envia]"),pilha.length?`Olá! Vi o site da ITA Gym e quero saber sobre ${t}. Como funciona?`:oi)};
const muda=b=>{const i=pilha.findIndex(p=>p.b==b);b.setAttribute("aria-pressed",i<0);if(i<0){const el=document.createElement("span");el.className="pd nova";el.textContent=b.dataset.t;el.onclick=()=>muda(b);el.onanimationend=()=>el.classList.remove("nova");mt.append(el);pilha.push({b,el})}else{const[{el}]=pilha.splice(i,1);el.onclick=null;el.classList.remove("nova","topo-p");el.classList.add("sai");setTimeout(()=>el.remove(),calmo?0:260)}arruma()};
bs.forEach(b=>b.onclick=()=>muda(b));bs.slice(0,2).forEach(muda);
// horário de Itajubá
const S=[6,22],H={0:[8,12],1:S,2:S,3:S,4:S,5:S,6:[8,15]};
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),n=+p.hour+p.minute/60,[a,z]=H[d],on=n>=a&&n<z,e=on?"Aberta agora":"Fechada agora",s=on?`até as ${z}h de hoje`:n<a?`abre hoje às ${a}h`:`abre amanhã às ${H[(d+1)%7][0]}h`;
document.body.classList.toggle("on",on);$("[data-est]").textContent=e;$("[data-status]").textContent=s;$("[data-status2]").textContent=e+", "+s;
$$(".dias li").forEach(l=>{const h=l.dataset.d.split(",").includes(""+d);l.classList.toggle("hoje",h);if(h)l.style.setProperty("--q",((Math.min(z,Math.max(a,n))-5)/18).toFixed(4))})};
hora();setInterval(hora,6e4);
// cada bloco entra uma vez
const conta=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.12,rootMargin:"0px 0px -5% 0px"});
$$("[data-v],[data-w]").forEach(e=>olho.observe(e));
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-68px 0px 0px"}).observe(lg)}

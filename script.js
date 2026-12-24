"use strict";
/* Mantra entsüklopeedia loogika. Andmed on eraldi failides:
   data-1.js ... data-N.js (mantrad osadena) ja data-videos.js (videod),
   mille index.html laadib enne seda faili. Uued lained lisavad uusi
   data-N.js faile (iga fail alla ~750 KB) ja lisavad need index.html
   laadimisjärjekorda script.js ette — üht hiigelfaili ei kasvatata. */
const MANTRAS = (window.MANTRA_PARTS || []).flat();
const VIDEOS = Object.assign({}, ...(window.VIDEO_PARTS || []));
MANTRAS.forEach(m=>{ m.video = VIDEOS[m.slug] || null; });

const BIJA = [
{seed:"Om",dev:"ॐ",pr:"Om",meaning:"Alghääl, kõige allikas. Algab peaaegu iga mantra ja ühendab laulja vaikse keskmega."},
{seed:"Dum",dev:"दुं",pr:"Dum",meaning:"Durga seemnehääl — kaitse, julgus ja ema jõud ühes silbis."},
{seed:"Kreem",dev:"क्रीं",pr:"Kriim",meaning:"Kali seemnehääl — muundumine, hirmust vabanemine, vana lõikamine."},
{seed:"Shreem",dev:"श्रीं",pr:"Šriim",meaning:"Lakshmi seemnehääl — küllus, ilu, õnn ja tänulikkus."},
{seed:"Aim",dev:"ऐं",pr:"Aim",meaning:"Saraswati seemnehääl — tarkus, kõne, õppimine ja muusika."},
{seed:"Gam",dev:"गं",pr:"Gam",meaning:"Ganesha seemnehääl — takistuste eemaldamine ja hea algus."},
{seed:"Hreem",dev:"ह्रीं",pr:"Hriim",meaning:"Südame ja Shakti seemnehääl — sisemine soojus, kindlus ja jumalanna kohalolu."},
{seed:"Kleem",dev:"क्लीं",pr:"Kliim",meaning:"Armastuse ja tõmbe seemnehääl — Krishna ja südame avanemine."},
{seed:"Hum",dev:"हूं",pr:"Hum",meaning:"Südame ja kaitse seemnehääl — ühtsus, kindlus, sisemine tuli."},
{seed:"Sauh",dev:"सौः",pr:"Sauh",meaning:"Tripura Sundari seemnehääl — vabanemine ja südame sära."},
{seed:"Aim–Hreem–Kleem",dev:"ऐं ह्रीं क्लीं",pr:"Aim — Hriim — Kliim",meaning:"Kolm jumalannat koos: tarkus, küllus ja jõud. Navarna mantra süda."},
{seed:"Svaha",dev:"स्वाहा",pr:"Svaa-haa",meaning:"„Olgu nii“ — palve antakse tulele üle, nagu annetus leekidesse."}
];

/* Teemakaustad „Mida ma praegu vajan?“ — kuuluvus tuletatakse kaardi
   olemasolevatest väljadest (needs, cats, t, use, effect, expl) märksõnade
   järgi, andmefaile ümber kirjutamata. Üks mantra võib olla mitmes kaustas. */
const TOPICS = [
{key:"raha",label:"💰 Raha ja küllus",need:"küllus",re:/raha|rikkus|küllus|varandus|aare/,fields:["t","use","effect"]},
{key:"ebaõigus",label:"⚖️ Ebaõigluse kaitse",re:/õiglus|ebaõig|vaenlas|koht|vaidlus|kurja vastu|deemon|asura|mahishasura/,fields:["t","use","effect"]},
{key:"tervis",label:"🌿 Tervis ja paranemine",re:/tervis|paranem|haigus|valu|elujõud|pikk elu|pikaealis|keha|värskus|puhastum|tasakaal|hingamine/,fields:["t","use","effect"]},
{key:"kaitse",label:"🛡 Kaitse",need:"kaitse"},
{key:"rahu",label:"🕊 Rahu",need:"rahu"},
{key:"julgus",label:"🔥 Julgus",need:"julgus"},
{key:"tarkus",label:"📚 Tarkus ja õppimine",need:"tarkus",re:/õppim|teadm|mälu|eksam/,fields:["t","use","effect"]},
{key:"armastus",label:"❤️ Armastus ja pere",re:/armastus|perekond|lapsed|abielu|sõprus|vanemad/,fields:["t","use","effect"]},
{key:"kodu",label:"🏠 Kodu",re:/kodu kaitse|kodu rahu|kodu õnnistus|kodus|maja|lävepakk|kodu ja|kodu jaoks/,fields:["t","use","effect"]},
{key:"uni",label:"🌙 Uni ja õhtu",need:"õhtu",re:/(^|[^a-zõäöü])uni([^a-zõäöü]|$)|une |õhtu|õhtune|magama/,fields:["t","use"]},
{key:"hommik",label:"☀ Hommik",need:"hommik",re:/hommik|koit|päikesetõus/,fields:["t","use"]},
{key:"algus",label:"🌱 Uus algus",re:/uus algus|uue algus|alguse õnnistus|takistuste eemaldamine|teekond|uus tee/,fields:["t","use","effect"]},
{key:"tänu",label:"🙏 Tänulikkus",re:/tänu|tänulik/,fields:["t","use"]},
{key:"lein",label:"🕯 Lein ja lahkumine",re:/lein|lahkumine|surm|esivanemad|mälestus|hüvastijätt|lahkunud/,fields:["t","use","effect","expl"]}
];
MANTRAS.forEach(m=>{
  m.topics = new Set(TOPICS.filter(tp =>
    (tp.need && m.needs.includes(tp.need)) ||
    (tp.re && tp.re.test(tp.fields.map(f=>m[f]||"").join(" ").toLowerCase()))
  ).map(tp=>tp.key));
});
const TOPIC_COUNTS = {};
TOPICS.forEach(tp=>{ TOPIC_COUNTS[tp.key]=MANTRAS.filter(m=>m.topics.has(tp.key)).length; });
const CATS = ["Kõik","Jumalannad","Shiva","Vishnu/Krishna","Planeedid","Rahu","Kaitse","Küllus","Tarkus","Hommik"];

let activeCat="Kõik", activeNeed=null, query="", favOnly=false;
const PAGE_SIZE=60; let visibleCount=PAGE_SIZE;
let favorites = new Set(JSON.parse(localStorage.getItem("mantra-favorites")||"[]"));

const $ = s=>document.querySelector(s);
const esc = s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const songSearch = m=>"https://www.youtube.com/results?search_query="+encodeURIComponent(m.t+" mantra chant music");
const sourceSearch = m=>"https://en.wikipedia.org/w/index.php?search="+encodeURIComponent(m.t.replace(/ —.*/,""));

function singalongHTML(m){
  const syl=m.pr.replace(/[()]/g,"").split(/[\s—–-]+/).filter(Boolean)
    .map(s=>`<span class="syl">${esc(s)}</span>`).join(" ");
  return `<div class="singalong">
    <div class="words-big">${esc(m.tr)}</div>
    <div class="syllables" aria-label="Hääldus silp-silbilt">${syl}</div>
    <div class="listen-note">🎧 Kuula rahulikult — lauluhäält ei ole vaja. Vaikne ümisemine või mõttes kordamine on samuti mantra kasutamine. Salvestus kordab mantrat palju kordi (kordus/loop): kuula nii kaua, kui soovid.</div>
  </div>`;
}
function videoHTML(m){
  if(m.video){
    return `<div class="video-box">
      <button type="button" class="video-play" data-play="${esc(m.video.id)}" data-title="${esc(m.video.title)}">▶ Kuula laulu muusikaga</button>
      <div class="video-meta">${esc(m.video.title)} · ${esc(m.video.by)} ·
      <a href="https://www.youtube.com/watch?v=${esc(m.video.id)}" target="_blank" rel="noopener">ava algallikas</a></div>
      <div class="video-slot"></div>
      ${singalongHTML(m)}
    </div>`;
  }
  return `<div class="video-box"><a class="video-play" style="display:block;text-align:center;text-decoration:none" href="${songSearch(m)}" target="_blank" rel="noopener">▶ Kuula laule muusikaga</a>
  <div class="video-meta">Laulud avanevad algallikas (YouTube otsing selle mantra nimega) ja korduvad seal palju kordi.</div>
  ${singalongHTML(m)}</div>`;
}

function cardHTML(m){
  const fav = favorites.has(m.slug);
  return `<article class="card${m.featured?" featured":""}" id="mantra-${esc(m.slug)}">
    <button type="button" class="fav-btn${fav?" active":""}" data-fav="${esc(m.slug)}" aria-label="Lemmik" aria-pressed="${fav}">${fav?"♥":"♡"}</button>
    ${m.featured?'<span class="badge">★ Esiletõstetud</span>':""}<span class="badge">${esc(m.g)}</span>
    <h3>${esc(m.t)}</h3>
    <div class="devanagari">${esc(m.dev)}</div>
    <div class="translit">${esc(m.tr)}</div>
    <p class="pron">Hääldus: <strong>${esc(m.pr)}</strong></p>
    <p>${esc(m.trans)}</p>
    <p><strong>Milleks:</strong> ${esc(m.use)}</p>
    ${videoHTML(m)}
    <div class="spacer"></div>
    <div class="card-actions">
      <button type="button" class="small-btn primary" data-open="${esc(m.slug)}">Loe põhjalikult</button>
      <button type="button" class="small-btn" data-copy="${esc(m.slug)}">Kopeeri mantra</button>
      <button type="button" class="small-btn" data-share="${esc(m.slug)}">Jaga linki</button>
      <a class="small-btn" href="${sourceSearch(m)}" target="_blank" rel="noopener">Allikas</a>
    </div>
  </article>`;
}

function filtered(){
  return MANTRAS.filter(m=>{
    if(favOnly && !favorites.has(m.slug)) return false;
    if(activeCat!=="Kõik" && !m.cats.includes(activeCat)) return false;
    if(activeNeed && !m.topics.has(activeNeed)) return false;
    if(query){
      const hay=(m.t+" "+m.g+" "+m.tr+" "+m.trans+" "+m.use+" "+m.effect+" "+m.expl+" "+m.cats.join(" ")+" "+m.needs.join(" ")).toLowerCase();
      if(!query.toLowerCase().split(/\s+/).every(w=>hay.includes(w))) return false;
    }
    return true;
  });
}

function render(){
  const list=filtered();
  const shown=list.slice(0,visibleCount);
  $("#grid").innerHTML=shown.map(cardHTML).join("");
  $("#empty").hidden=list.length>0;
  const more=$("#moreBtn");
  more.hidden=list.length<=visibleCount;
  more.textContent="Näita rohkem mantrasid ("+shown.length+" / "+list.length+" nähtaval)";
  $("#resultCount").textContent="Näitan "+shown.length+" mantrat "+list.length+"-st (kokku kogumikus "+MANTRAS.length+").";
  document.querySelectorAll("#filters .chip").forEach(b=>b.classList.toggle("active",b.dataset.cat===activeCat));
  document.querySelectorAll("#needButtons .chip").forEach(b=>b.classList.toggle("active",b.dataset.need===activeNeed));
}

function toast(msg){
  const t=$("#toast"); t.textContent=msg; t.hidden=false;
  clearTimeout(t._h); t._h=setTimeout(()=>t.hidden=true,2600);
}

function related(m){
  return MANTRAS.filter(x=>x.slug!==m.slug &&
    (x.cats.some(c=>m.cats.includes(c)) || x.needs.some(n=>m.needs.includes(n))))
    .sort((a,b)=>{
      const score=x=>x.cats.filter(c=>m.cats.includes(c)).length*2+x.needs.filter(n=>m.needs.includes(n)).length;
      return score(b)-score(a);
    }).slice(0,4);
}

function openModal(slug){
  const m=MANTRAS.find(x=>x.slug===slug); if(!m) return;
  const rel=related(m);
  $("#modalContent").innerHTML=`
    <span class="badge">${esc(m.g)}</span>
    <h2 id="modalTitle">${esc(m.t)}</h2>
    <div class="devanagari" style="font-size:2rem">${esc(m.dev)}</div>
    <p class="translit">${esc(m.tr)}</p>
    <p class="pron">Hääldus silp-silbilt: <strong>${esc(m.pr)}</strong></p>
    ${videoHTML(m)}
    <div class="detail-block"><h3>Sõna-sõnaline tähendus</h3><p>${esc(m.words)}</p></div>
    <div class="detail-block"><h3>Tõlge</h3><p>${esc(m.trans)}</p></div>
    <div class="detail-block"><h3>Põhjalik seletus</h3><p>${esc(m.expl)}</p></div>
    <div class="detail-block"><h3>Mõju</h3><p>${esc(m.effect)}</p></div>
    <div class="detail-block"><h3>Milleks kasutada</h3><p>${esc(m.use)}</p></div>
    <div class="detail-block"><h3>Kuidas laulda ja korrata</h3><p>${esc(m.how)}</p></div>
    <div class="detail-block"><h3>Lugu ja päritolu</h3><p>${esc(m.story)}</p></div>
    <div class="card-actions">
      <button type="button" class="small-btn" data-copy="${esc(m.slug)}">Kopeeri mantra</button>
      <button type="button" class="small-btn" data-share="${esc(m.slug)}">Jaga linki</button>
      <a class="small-btn" href="${songSearch(m)}" target="_blank" rel="noopener">Kuula laule muusikaga (otsing)</a>
      <a class="small-btn" href="${sourceSearch(m)}" target="_blank" rel="noopener">Allikas</a>
      <a class="small-btn" href="#loendur" data-close-link>Loenduri juurde</a>
    </div>
    <div class="detail-block"><h3>Seotud mantrad</h3>
      <div class="related">${rel.map(r=>`<button type="button" class="chip" data-open="${esc(r.slug)}">${esc(r.t)}</button>`).join("")}</div>
    </div>`;
  $("#modal").hidden=false;
  document.body.style.overflow="hidden";
  history.replaceState(null,"","#mantra-"+m.slug);
  $(".modal-card").scrollTop=0;
}
function closeModal(){
  $("#modal").hidden=true; document.body.style.overflow="";
  if(location.hash.startsWith("#mantra-")) history.replaceState(null,"","#mantrad");
}

/* ---------- algseadistus ---------- */
$("#mantraTotal").textContent=MANTRAS.length;
$("#collectionBar").style.width=Math.min(100,MANTRAS.length/1000*100)+"%";
$("#filters").innerHTML=CATS.map(c=>`<button type="button" class="chip" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
$("#needButtons").innerHTML=TOPICS.map(tp=>`<button type="button" class="chip topic-chip" data-need="${esc(tp.key)}">${esc(tp.label)} <span class="topic-count">${TOPIC_COUNTS[tp.key]}</span></button>`).join("");
$("#bijaGrid").innerHTML=BIJA.map(b=>`<div class="bija"><div class="seed">${esc(b.seed)} <span class="seed-dev">${esc(b.dev)}</span></div>
<p class="pron">Hääldus: <strong>${esc(b.pr)}</strong></p><p>${esc(b.meaning)}</p></div>`).join("");

/* päeva mantra: kuupäeva järgi vahelduv */
(function(){
  const now=new Date();
  const day=Math.floor((now-new Date(now.getFullYear(),0,0))/86400000);
  const m=MANTRAS[day%MANTRAS.length];
  $("#dailyMantra").innerHTML=`<article class="daily-card">
    <span class="badge">${esc(m.g)}</span>
    <h3 style="font-size:1.7rem;margin:.3em 0">${esc(m.t)}</h3>
    <div class="devanagari">${esc(m.dev)}</div>
    <p class="translit">${esc(m.tr)}</p>
    <p class="pron">Hääldus: <strong>${esc(m.pr)}</strong></p>
    <p>${esc(m.trans)}</p><p><strong>Mõju:</strong> ${esc(m.effect)}</p>
    ${videoHTML(m)}
    <div class="card-actions"><button type="button" class="small-btn primary" data-open="${esc(m.slug)}">Loe põhjalikult</button></div>
  </article>`;
})();

render();

/* ---------- sündmused ---------- */
document.addEventListener("click",e=>{
  if(e.target.closest("[data-more]")){ visibleCount+=PAGE_SIZE; render(); return; }
  const play=e.target.closest("[data-play]");
  if(play){
    const slot=play.parentElement.querySelector(".video-slot");
    slot.innerHTML=`<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(play.dataset.play)}?autoplay=1&rel=0" title="${esc(play.dataset.title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>
    <div class="video-meta">Kui mängija ei avane, ava laul ülalolevast algallika lingist.</div>`;
    /* silbid tõstetakse kuulamise ajal järjest esile */
    const syls=play.parentElement.querySelectorAll(".syl");
    if(syls.length){
      let si=0;
      const tick=()=>{ syls.forEach((el,j)=>el.classList.toggle("on",j===si%syls.length)); si++; };
      tick(); setInterval(tick,1400);
    }
    play.remove(); return;
  }
  const open=e.target.closest("[data-open]"); if(open){ openModal(open.dataset.open); return; }
  if(e.target.closest("[data-close]")){ closeModal(); return; }
  if(e.target.closest("[data-close-link]")){ closeModal(); return; }
  const fav=e.target.closest("[data-fav]");
  if(fav){
    const s=fav.dataset.fav;
    favorites.has(s)?favorites.delete(s):favorites.add(s);
    localStorage.setItem("mantra-favorites",JSON.stringify([...favorites]));
    render(); toast(favorites.has(s)?"♥ Lisatud lemmikutesse":"Eemaldatud lemmikutest"); return;
  }
  const copy=e.target.closest("[data-copy]");
  if(copy){
    const m=MANTRAS.find(x=>x.slug===copy.dataset.copy);
    navigator.clipboard.writeText(m.dev+"\n"+m.tr+"\n"+m.trans).then(()=>toast("Mantra kopeeritud"));
    return;
  }
  const share=e.target.closest("[data-share]");
  if(share){
    const url=location.origin+location.pathname+"#mantra-"+share.dataset.share;
    if(navigator.share){ navigator.share({title:"Mantra entsüklopeedia",url}).catch(()=>{}); }
    else navigator.clipboard.writeText(url).then(()=>toast("Link kopeeritud: "+url));
    return;
  }
  const cat=e.target.closest("[data-cat]");
  if(cat){ activeCat=cat.dataset.cat; visibleCount=PAGE_SIZE; render(); return; }
  const need=e.target.closest("[data-need]");
  if(need){
    activeNeed = activeNeed===need.dataset.need ? null : need.dataset.need;
    visibleCount=PAGE_SIZE; render();
    if(activeNeed) $("#mantrad").scrollIntoView({behavior:"smooth"});
    return;
  }
});
document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeModal(); });
$("#search").addEventListener("input",e=>{ query=e.target.value.trim(); visibleCount=PAGE_SIZE; render(); });
$("#favToggle").addEventListener("click",e=>{
  favOnly=!favOnly; e.currentTarget.setAttribute("aria-pressed",favOnly);
  e.currentTarget.classList.toggle("active",favOnly); visibleCount=PAGE_SIZE; render();
});

/* suur tekst */
(function(){
  const btn=$("#largeTextBtn");
  const apply=on=>{ document.body.classList.toggle("large-text",on); btn.setAttribute("aria-pressed",on);
    btn.textContent=on?"Tavaline tekst":"Suur tekst"; localStorage.setItem("mantra-large-text",on?"1":"0"); };
  apply(localStorage.getItem("mantra-large-text")==="1");
  btn.addEventListener("click",()=>apply(!document.body.classList.contains("large-text")));
})();

/* ankrulink: #mantra-nimi avab detailvaate */
if(location.hash.startsWith("#mantra-")) openModal(location.hash.slice(8));

/* ---------- loendur ---------- */
let count=0, goal=108;
function drawCounter(){
  $("#count").textContent=count; $("#goalLabel").textContent=goal;
  $("#progressBar").style.width=Math.min(100,count/goal*100)+"%";
  $("#counterMsg").textContent = count>=goal ? "🕉 Eesmärk täis — "+goal+" kordust. Om Shanti Shanti Shanti." :
    count>0 && count%27===0 ? count+" kordust — veerandring täis, jätka rahulikult." : "";
}
$("#countBtn").addEventListener("click",()=>{ count++; drawCounter(); });
$("#resetBtn").addEventListener("click",()=>{ count=0; drawCounter(); });
document.querySelectorAll("[data-goal]").forEach(b=>b.addEventListener("click",()=>{
  goal=+b.dataset.goal;
  document.querySelectorAll("[data-goal]").forEach(x=>x.classList.toggle("active",x===b));
  drawCounter();
}));
drawCounter();

/* ---------- hingamisring ---------- */
let breathTimer=null;
$("#breathBtn").addEventListener("click",e=>{
  const ring=$("#breathRing"), txt=$("#breathText"), btn=e.currentTarget;
  if(breathTimer){
    clearInterval(breathTimer); breathTimer=null;
    ring.classList.remove("in"); txt.textContent="hinga";
    btn.textContent="Käivita hingamisring"; btn.setAttribute("aria-pressed","false"); return;
  }
  let phase=true;
  const step=()=>{ ring.classList.toggle("in",phase); txt.textContent=phase?"hinga sisse":"hinga välja"; phase=!phase; };
  step(); breathTimer=setInterval(step,4000);
  btn.textContent="Peata hingamisring"; btn.setAttribute("aria-pressed","true");
});

/* ---------- saateheli: tanpura-burdoon (WebAudio, ilma failideta) ---------- */
let audio=null;
function bell(ctx,dest,freq,vol){
  const o=ctx.createOscillator(), g=ctx.createGain();
  o.type="sine"; o.frequency.value=freq;
  g.gain.setValueAtTime(vol,ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+3.5);
  o.connect(g).connect(dest); o.start(); o.stop(ctx.currentTime+3.6);
  const o2=ctx.createOscillator(), g2=ctx.createGain();
  o2.type="sine"; o2.frequency.value=freq*2.76;
  g2.gain.setValueAtTime(vol*0.35,ctx.currentTime);
  g2.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+1.6);
  o2.connect(g2).connect(dest); o2.start(); o2.stop(ctx.currentTime+1.7);
}
function pluck(ctx,dest,freq,vol){
  const o=ctx.createOscillator(), o2=ctx.createOscillator(), g=ctx.createGain(), f=ctx.createBiquadFilter();
  o.type="triangle"; o.frequency.value=freq;
  o2.type="sine"; o2.frequency.value=freq*2;
  f.type="lowpass"; f.frequency.value=900;
  g.gain.setValueAtTime(0,ctx.currentTime);
  g.gain.linearRampToValueAtTime(vol,ctx.currentTime+0.08);
  g.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+2.6);
  o.connect(f); o2.connect(f); f.connect(g).connect(dest);
  o.start(); o2.start(); o.stop(ctx.currentTime+2.7); o2.stop(ctx.currentTime+2.7);
}
$("#musicBtn").addEventListener("click",e=>{
  const btn=e.currentTarget;
  if(audio){
    bell(audio.ctx,audio.master,660,0.12);
    const a=audio; audio=null;
    clearInterval(a.timer);
    a.master.gain.linearRampToValueAtTime(0.0001,a.ctx.currentTime+1.2);
    setTimeout(()=>a.ctx.close(),1400);
    btn.textContent="▶ Esita burdooni"; btn.setAttribute("aria-pressed","false"); return;
  }
  const ctx=new (window.AudioContext||window.webkitAudioContext)();
  const master=ctx.createGain();
  master.gain.value=$("#volume").value/100*0.9;
  master.connect(ctx.destination);
  bell(ctx,master,660,0.12);
  /* Sa–Pa–Sa–Sa tanpura ring: C3, G3, C4, C3 */
  const notes=[130.81,196.00,261.63,130.81];
  let i=0;
  const step=()=>{
    pluck(ctx,master,notes[i%notes.length],0.20);
    if($("#pulseToggle").checked && i%4===0) bell(ctx,master,880,0.045);
    i++;
  };
  step();
  const timer=setInterval(step,1600);
  audio={ctx,master,timer};
  btn.textContent="⏸ Peata burdoon"; btn.setAttribute("aria-pressed","true");
});
$("#volume").addEventListener("input",e=>{
  if(audio) audio.master.gain.value=e.target.value/100*0.9;
});

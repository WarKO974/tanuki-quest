/* ===== Tanuki Quest · espace jeu ===== */
(()=>{
const $=s=>document.querySelector(s),esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const K=ART.K;let today=CQ.ymd(new Date());/* V3.7 : suit le jour réel, voir dayTick() */
const fr=d=>{const[y,m,j]=d.split("-");return+j+" "+["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."][+m-1]};
const sg=n=>(n>0?"+":n<0?"−":"")+Math.abs(n);
const DEF_REWARDS=[
  /* cat : groupe d'affichage dans la boutique (V2.2, catalogue revu avec Papa le 11/12) */
  {id:"manga",cat:"Mangas & anime",em:"📚",title:"Un manga au choix",cost:8},
  {id:"crunchy",cat:"Mangas & anime",em:"📺",title:"Un mois d'anime en streaming",cost:7},
  {id:"goodies",cat:"Mangas & anime",em:"🧸",title:"Figurine ou goodies anime",cost:25},
  {id:"convention",cat:"Mangas & anime",em:"🎟️",title:"Entrée convention manga",cost:30},
  {id:"coffret",cat:"Mangas & anime",em:"🎁",title:"Coffret manga",cost:40},
  {id:"bubble",cat:"Sorties entre amies",em:"🧋",title:"Bubble tea en ville",cost:6},
  {id:"glace",cat:"Sorties entre amies",em:"🍦",title:"Glace ou crêpe avec une amie",cost:8},
  {id:"bubble2",cat:"Sorties entre amies",em:"🧋",title:"Bubble tea pour toi et une amie",cost:11},
  {id:"cine",cat:"Sorties entre amies",em:"🎬",title:"Séance de ciné",cost:12},
  {id:"bowling",cat:"Sorties entre amies",em:"🎳",title:"Bowling ou laser game entre amies",cost:15},
  {id:"pyjama",cat:"Sorties entre amies",em:"🌙",title:"Soirée pyjama avec une amie",cost:15},
  {id:"cine2",cat:"Sorties entre amies",em:"🍿",title:"Ciné avec une copine (2 places)",cost:22},
  {id:"vernis",cat:"Mode & beauté",em:"💅",title:"Vernis ou maquillage",cost:10},
  {id:"bijou",cat:"Mode & beauté",em:"💍",title:"Bijou ou accessoire",cost:15},
  {id:"soin",cat:"Mode & beauté",em:"🧴",title:"Parfum ou soin",cost:25},
  {id:"vetement",cat:"Mode & beauté",em:"👕",title:"Un vêtement de ton choix",cost:30},
  {id:"spotify",cat:"Numérique & musique",em:"🎧",title:"Un mois de Spotify ou Deezer",cost:11},
  {id:"jeu",cat:"Numérique & musique",em:"🎮",title:"Crédits de jeu",cost:10},
  {id:"coque",cat:"Numérique & musique",em:"📱",title:"Coque ou accessoire de téléphone",cost:12},
  {id:"concert",cat:"Numérique & musique",em:"🎤",title:"Place de concert ou de festival",cost:40},
  {id:"dessin",cat:"Création",em:"🎨",title:"Matériel de dessin",cost:15},
  {id:"papeterie",cat:"Création",em:"✏️",title:"Papeterie et fournitures stylées",cost:10},
  {id:"ramen",cat:"Avec Papa",em:"🍜",title:"Ramen ou sushis avec Papa",cost:20},
  {id:"invite",cat:"Privilèges",em:"🏠",title:"Inviter un ami ou une amie à la maison",cost:2},
  {id:"film",cat:"Privilèges",em:"🎞️",title:"Soirée film : tu choisis tout",cost:3},
  {id:"menu",cat:"Privilèges",em:"🍕",title:"Tu choisis le repas du week-end",cost:3},
  {id:"corvee",cat:"Privilèges",em:"🧹",title:"Une corvée sautée",cost:4},
  {id:"sortie",cat:"Privilèges",em:"🌆",title:"Une heure de sortie en plus le week-end",cost:5}];

const DEF_CFG={start:"2026-12-07",budget:60,rate:10,welcome:100,rewards:DEF_REWARDS};
const DEF_PLAY=()=>({name:"",visits:[],stars:0,owned:["plante","tapis_rose","theme_creme"],placed:{theme:"theme_creme",floorL:"plante",rug:"tapis_rose"},pets:[],pet:null,accs:[],acc:null,
  needs:{f:80,j:80,e:80,p:80,at:Date.now()},sleepUntil:0,seenXp:0,seenBadges:[],seenLvl:1,badgesAt:{},streak:0,lastVisit:"",mini:{date:"",stars:0},quiz:{days:[]},best:{},feedDay:"",claims:{},seenPicks:{},seenVer:"",seenNew:{},rooms:{}});
/* V3.1 (11/12) : nouveautés montrées à l'ouverture une fois par version */
const MOIS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
/* MARKV : version des pastilles « nouveau » (Bazar, Quêtes, jeux) ; APPV : version des cartes montrées à l'ouverture */
const APPV="4.6",MARKV="4.2",NEWPETS=new Set(["hamster","capybara","loutre","herisson","grenouille","corgi","chouette","dragon","phoque"]),NEWTABS={bazar:1,quests:1};
/* V3.3 (12/12) : choix de la mascotte et de sa chambre, gratuit, suivi du choix pour le test Bahutopia */
const MASCOTS=[{id:"classic",name:"Ton premier tanuki",sub:"Ton décor et tes compagnons"},{id:"tanuki",name:"Tanuki",sub:"Kawaii · chambre cocon",of:"du Tanuki"},{id:"dragon",name:"Dragon",sub:"Affiche rétro · le repaire",of:"du Dragon"},{id:"ours",name:"Ours",sub:"Streetwear · studio street",of:"de l'Ours"},{id:"ado-g",name:"Ado garçon",sub:"Chibi · setup gaming",of:"de l'Ado garçon"},{id:"ado-f",name:"Ado fille",sub:"Pop 90s · chambre rétro",of:"de l'Ado fille"}];
/* V3.4 (12/12) : chambres immersives. Position de la mascotte [centre x %, pieds y % depuis le bas, hauteur %], objet de premier plan à gauche (l) ou à droite (r) */
const MPOS={tanuki:[50,12,42,"l"],dragon:[56,10,50,"r"],ours:[52,13,52,"l"],"ado-g":[47,7,56,"r"],"ado-f":[60,7,56,"r"]};
const MFACE={tanuki:[50,10,300],dragon:[185,35,150],ours:[180,15,150],"ado-g":[140,20,230],"ado-f":[170,15,120]};
/* V4.0 (23/12, décision de Papa) : une mascotte de son choix par niveau passé, à partir du niveau 3 ; chaque mascotte a sa chambre, nue au départ (`rooms.js`),
   meublée avec les étoiles du Bazar et des pièces maîtresses gagnées par un résultat. `play.rooms[id]` = {at, own, on} ; la chambre du début reste à part. */
const MLVL=3;
/* V4.2 : Papa garde sur son appareil la chambre qu'il regarde ; celle de la joueuse est dans `play.mascot` */
const papaRoom=()=>{try{return localStorage.getItem("tq-papa-room")}catch(e){return null}};
const masc=()=>{const m=G.play&&(!mine()&&papaRoom()||G.play.mascot);return m&&m!=="classic"&&MASCOTS.some(z=>z.id===m)&&(G.play.rooms||{})[m]?m:"classic"};
const roomIds=()=>MASCOTS.filter(z=>z.id!=="classic"&&(G.play.rooms||{})[z.id]).map(z=>z.id);
const mLvl=()=>Math.max(G.play.seenLvl||1,G.R.rank.lvl)+(G.sandbox?G.simLvl||0:0);
const mSlots=()=>Math.max(0,Math.min(MASCOTS.length-1,mLvl()-MLVL+1));
const mAvail=()=>Math.max(0,mSlots()-roomIds().length);
const mNext=()=>roomIds().length+mAvail()<MASCOTS.length-1?MLVL+roomIds().length+mAvail():null;
const roomCount=id=>{const o=((G.play.rooms||{})[id]||{}).own||[];return[ROOMS[id].filter(i=>o.includes(i.id)).length,ROOMS[id].length]};
const winText=w=>w.t==="defi"?`${w.n} défis de la semaine réussis`:w.t==="classe"?`${w.n} notes au-dessus de la classe`:w.n>1?`${w.n} notes de ${w.min} ou plus`:`une note de ${w.min} ou plus`;
function winProg(w,at){if(G.sandbox&&G.simWin)return w.n;const v=e=>{const m=/([\d]+(?:,\d+)?)\/20/.exec(e.why);return m?+m[1].replace(",","."):-1};
  return Math.min(w.n,G.R.events.filter(e=>e.date>=at&&e.date<=today&&(w.t==="defi"?e.type==="defi":w.t==="classe"?e.type==="note"&&/^Au-dessus de la classe/.test(e.why):e.type==="note"&&/^(Bonne note|Note de bac blanc)/.test(e.why)&&v(e)>=w.min)).length)}
/* V4.5 (30/12, demande de Papa) : aucune note ne tombe pendant les vacances. Une pièce maîtresse qui demande des notes se gagne alors aussi
   avec VQ jours à 5/5 au Quiz flash, comptés les jours de vacances depuis l'ouverture de la chambre (`play.quizLog`). Les défis de la semaine ont déjà leur version vacances. */
const VQ=5,VACD={};
const isVac=d=>d in VACD?VACD[d]:VACD[d]=CQ.run({grades:[],work:[],abs:[],reports:[]},{},G.cfg,d).vacToday;
const vacQuiz=at=>Math.min(VQ,Object.entries(G.play.quizLog||{}).filter(([d,n])=>d>=at&&d<=today&&n>=5&&isVac(d)).length);
const winDone=(w,at)=>winProg(w,at)>=w.n||w.t!=="defi"&&vacQuiz(at)>=VQ;
/* objectif affiché aujourd'hui : {p, n, t: texte, s: précision} */
const winNow=(w,at)=>w.t!=="defi"&&G.R.vacToday?{p:vacQuiz(at),n:VQ,t:`${VQ} jours avec un Quiz flash à 5/5`,s:`Vacances : remplace ${winText(w)}`}:{p:winProg(w,at),n:w.n,t:winText(w),s:""};
/* V4.5 : chaque mascotte porte le nom que la joueuse lui donne (`play.rooms[id].name`) ; celui du tanuki du début reste dans `play.name` */
const NAMEMAX=16;
const mKind=id=>id==="classic"?"Ton premier tanuki":MASCOTS.find(z=>z.id===id).name;
const mNamed=id=>id==="classic"?tName():((G.play.rooms||{})[id]||{}).name||"";
const mName=id=>mNamed(id)||mKind(id);
const mOf=id=>{const n=mNamed(id);return n?(/^[aeiouàâäéèêëîïôöùûü]/i.test(n)?"d'":"de ")+n:MASCOTS.find(z=>z.id===id).of};
function nameHTML(id){const n=mNamed(id),pic=id==="classic"?'<canvas id="dlgc" width="32" height="32"></canvas>':`<img class="nw-big" alt="" src="mascots/${id}.webp">`;
  return`${pic}<h2>${n?"Changer son nom":"Donne-lui un nom"}</h2><label class="f" for="mname">Comment s'appelle ${id==="classic"?"ton premier tanuki":"ta mascotte"} ?</label><input id="mname" type="text" maxlength="${NAMEMAX}" value="${esc(n)}" placeholder="${esc(id==="classic"?"Ponpoko":mKind(id))}" autocomplete="off" enterkeyhint="done" data-id="${id}"><button class="btn pink" data-a="mname-ok" data-v="${id}" style="width:100%;margin-top:10px">C'est son nom</button><button class="btn" data-a="close" style="width:100%;margin-top:8px">Plus tard</button>`}
/* V4.2 : compagnon exclusif de la mascotte (`buds.js`). `play.rooms[id].bud` = {at, on, free, st, sim} ; il grandit avec les jours de connexion depuis son arrivée */
const budOf=m=>m!=="classic"&&typeof BUDS!=="undefined"&&BUDS[m]&&((G.play.rooms||{})[m]||{}).bud||null;
const budDays=b=>(G.play.visits||[]).filter(d=>d>=b.at).length+(b.sim||0);
const budStage=b=>{const n=budDays(b);return n>=BUD_DAYS[2]?3:n>=BUD_DAYS[1]?2:1};
const budIn=()=>{const m=masc(),b=budOf(m);return b&&b.on?m:null};
/* exploits qui offrent un compagnon : une note au-dessus de 15, une mention au bulletin, une mention au bac blanc (12 ou plus) */
function budTokens(){const n=G.R.events.filter(e=>{if(e.date<BUD_FROM||e.date>today)return false;if(e.type==="mention")return e.xp>0;
    const k=e.type==="note"&&/^(Bonne note|Note de bac blanc)/.exec(e.why);if(!k)return false;const v=/([\d]+(?:,\d+)?)\/20/.exec(e.why),x=v?+v[1].replace(",","."):0;return x>15||k[1]!=="Bonne note"&&x>=12}).length;
  return Math.max(0,n+(G.sandbox?G.simTok||0:0)-(G.play.budGifts||0))}
const MIMG={};
const svgUrl=s=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);
const G={db:null,user:null,owner:false,sandbox:false,feed:null,cfg:DEF_CFG,play:null,picks:[],quests:[],tab:"room",R:null,ready:false,bubble:"",hearts:[],bubbles:[],sparkleUntil:0,cheerUntil:0,queue:[]};
MASCOTS.forEach(m=>{if(m.id==="classic")return;const im=new Image();im.onload=()=>{if(G.ready)paintFace()};im.src=`mascots/${m.id}.webp`;MIMG[m.id]=im});

/* ---------- petites icônes (V3 : vectorielles, repère 16 × 16) ---------- */
const ICON={
  coin:()=>{ART.O(8,8,6.4,6.4,K.gold,1);ART.O(8,8,3.6,3.6,"#ffe9a0",.8)},
  jar:()=>{ART.RR(4.2,11,2,3.2,.8,K.rose,.9);ART.RR(9.4,11,2,3.2,.8,K.rose,.9);ART.O(7.8,8.8,5.8,4.4,K.pink,1);ART.P("M10.4 5.2 L12.6 3.4 L12.8 6.4Z",K.pink,.9);ART.O(13.2,9,1.6,1.7,K.rose,.8);ART.P("M5.6 5.6 h3.4",null,1.1);ART.O(7.3,2.6,1.9,1.9,K.gold,.8);ART.D(10.6,7.6,1,1,K.ink)},
  star:()=>{ART.P("M8 1.6 l1.9 4 4.4 .6 -3.2 3 .8 4.4 -3.9 -2.2 -3.9 2.2 .8 -4.4 -3.2 -3 4.4 -.6z",K.gold,1)},
  room:()=>{ART.P("M2.4 8 L8 3 L13.6 8 V14 H2.4Z",K.cream,1);ART.P("M1.4 8.4 L8 2.4 L14.6 8.4",null,1.2);ART.RR(6.4,10,3.2,4,1,K.rose,.8)},
  quest:()=>{ART.RR(3,2,10,12,2,"#fff3c4",1);ART.P("M5.4 6 l1.2 1.2 l2 -2.2 M5.4 10 l1.2 1.2 l2 -2.2",null,.9);ART.P("M10 6.4 h1.4 M10 10.4 h1.4",null,.9)},
  badge:()=>{ART.P("M5 1.6 L7.4 6.4 M11 1.6 L8.6 6.4",null,1.4);ART.O(8,10,4.4,4.4,K.gold,1);ART.STAR(8,10,2.2,"#fff3c4")},
  shop:()=>{ART.RR(2.4,6.4,11.2,8,1.4,K.rose,1);ART.RR(1.8,4.6,12.4,3,1,K.pink,.9);ART.P("M8 4.6 V14.4",null,.9);ART.P("M8 4.6 C6 1 3.6 2.4 5 4.6 M8 4.6 C10 1 12.4 2.4 11 4.6",null,.9)},
  bazar:()=>{ART.P("M8 .8 V3",null,.9);ART.O(8,8.6,5,5.4,K.red,1);ART.P("M4 4.4 h8 M4 12.8 h8",null,1.1);ART.RR(6.4,6.4,3.2,4.4,1,K.gold,0)},
  game:()=>{ART.RR(1.4,5,13.2,7.6,3.4,K.lav,1);ART.P("M4.4 8.8 h3 M5.9 7.3 v3",null,1);ART.O(10.6,7.6,1,1,K.rose,.6);ART.O(12,9.6,1,1,K.mint,.6)},
  rules:()=>{ART.P("M8 3.6 C6 2.4 3.6 2.4 2 3.2 V13 C3.6 12.2 6 12.2 8 13.4Z",K.lav,1);ART.P("M8 3.6 C10 2.4 12.4 2.4 14 3.2 V13 C12.4 12.2 10 12.2 8 13.4Z","#ece6ff",1)},
  papa:()=>{ART.O(5,8,3.4,3.4,K.gold,1);ART.P("M8.4 8 H14 M12 8 V10.6 M10 8 V10",null,1.2)},
  feed:()=>{ART.P("M8 2.6 C9.6 2.6 13.4 9.4 12.8 11.4 C12.4 13 3.6 13 3.2 11.4 C2.6 9.4 6.4 2.6 8 2.6Z","#fff",1);ART.RR(5.4,9.6,5.2,3.6,.8,"#3f5b4a",.7)},
  hug:()=>{ART.HEART(8,8.4,5,K.rose)},
  bath:()=>{ART.O(5.4,9.4,3.6,3.6,K.sky,.9);ART.O(11,5,2.4,2.4,K.sky,.8);ART.O(11.4,11.4,2,2,K.sky,.8);ART.D(4.4,8.4,1,1,"#fff")},
  sleep:()=>{ART.P("M10 2.4 A6 6 0 1 0 13.6 11.2 A4.6 4.6 0 1 1 10 2.4Z",K.gold,1);ART.P("M2 2 h3 l-3 3 h3",K.lav,.9)},
  play:()=>{ART.O(8,8.6,5.6,5.6,K.pink,1);ART.P("M3 7 Q8 10 13 7 M8 3 Q10.6 8.6 8 14.2",null,.8)}
};
function ic(name,size){const c=document.createElement("canvas");c.width=16;c.height=16;ART.use(c.getContext("2d"));ICON[name]&&ICON[name]();c.className="ico";if(size)c.style.width=c.style.height=size+"px";c.setAttribute("aria-hidden","true");return c.outerHTML.replace("<canvas",`<canvas data-ic="${name}"`)}
function paintIcons(root){(root||document).querySelectorAll("canvas[data-ic]").forEach(c=>{if(c.dataset.done)return;ART.use(c.getContext("2d"));ICON[c.dataset.ic]();c.dataset.done=1})}
/* V3 : les dessins vectoriels arrivent un instant après le premier rendu ; on repeint ce qui est fixe */
ART.onload=()=>{[()=>paintBadges(document),paintItems,paintFace,()=>G.dlgPaint&&G.dlgPaint()].forEach(f=>{try{f()}catch(e){}})};
function paintBadges(root){(root||document).querySelectorAll("canvas[data-badge]").forEach(c=>{ART.badge(c,c.dataset.badge,c.dataset.on==="1")})}

/* ---------- données ---------- */
const chains={};
function write(path,fn){if(!G.db||G.sandbox)return Promise.resolve();const p=(chains[path]||Promise.resolve()).then(()=>fn(G.db.doc(path))).catch(e=>{toast(e&&e.code==="denied"?"Ça, c'est Papa qui le fait.":e&&e.code==="key"?"Lien plus valable : demande un nouveau lien à Papa.":e&&e.code==="device"?"Ce téléphone n'est pas autorisé.":"Pas de réseau : ce sera envoyé dès que possible.");throw e});chains[path]=p.catch(()=>{});return p}
/* V4.2 : copie immédiate sur le téléphone (l'appli fermée dans la demi-seconde ne perd plus le dernier choix) ; l'essai de Papa se garde sur son appareil, jamais en ligne */
const ESSAI="tq-essai";
let saveT=null;function save(){if(G.owner&&!G.sandbox)return;
  if(G.sandbox){try{localStorage.setItem(ESSAI,JSON.stringify({play:G.play,simLvl:G.simLvl||0,simTok:G.simTok||0,simP:G.simP||[],simC:G.simC||0}))}catch(e){}return}
  if(G.db&&G.db.stash)G.db.stash("play/state",JSON.parse(JSON.stringify(G.play)));clearTimeout(saveT);saveT=setTimeout(()=>{write("play/state",r=>r.set(JSON.parse(JSON.stringify(G.play)))).catch(()=>{})},500)}
const strip=o=>{const c=Object.assign({},o);delete c.id;return c};
const mine=()=>!G.owner||G.sandbox;

/* ---------- base : API Apps Script (V2, app Android) ---------- */
function devId(){try{let d=localStorage.getItem("tq-dev");if(!d){d=(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2));localStorage.setItem("tq-dev",d)}return d}catch(e){return""}}
function devUa(){const u=navigator.userAgent||"",m=u.match(/Android[^;)]*;\s*([^;)]+)/);return(m&&m[1].trim().length>2?m[1]:/Android/.test(u)?"Téléphone Android":/iPhone|iPad/.test(u)?"iPhone":/Mac/.test(u)?"Mac":/Windows/.test(u)?"PC":"Navigateur").trim().slice(0,60)}
function apiDb(url,key){
  let docs={},sig="",subs=[],ready=false,role=null;const dev=devId(),ua=devUa();
  const notify=()=>subs.forEach(f=>{try{f()}catch(e){}});
  const pendK="tq-pending";
  const readPend=()=>{try{return JSON.parse(localStorage.getItem(pendK)||"{}")}catch(e){return{}}};
  const savePend=o=>{try{localStorage.setItem(pendK,JSON.stringify(o))}catch(e){}};
  async function post(body){const r=await fetch(url,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(Object.assign({k:key,d:dev,ua},body))});const j=await r.json();if(!j.ok){const e=new Error(j.error);e.code=j.error;throw e}return j}
  /* V3.7 : les demandes (picks) attendent aussi le réseau. « denied » sur une demande = déjà reçue par le serveur ou invalide : on la retire de la file pour ne pas bloquer la suite */
  const isPick=p=>p.startsWith("picks/")&&role!=="papa",unpend=p=>{const Q=readPend();delete Q[p];savePend(Q)};
  let flushing=null;const denied={};
  const flush=()=>flushing||(flushing=flush1().finally(()=>{flushing=null}));
  async function flush1(){const P=readPend();for(const p of Object.keys(P)){try{await post({op:"set",path:p,data:P[p]});const Q=readPend();if(JSON.stringify(Q[p])===JSON.stringify(P[p])){delete Q[p];savePend(Q)}}catch(e){if(e.code==="denied"&&isPick(p)){unpend(p);denied[p]=1;continue}if(e.code)throw e;return}}}
  function apply(j){role=j.role;const P=readPend();Object.keys(P).forEach(p=>{if(isPick(p)&&j.docs[p]){unpend(p);delete P[p]}});const d=Object.assign({},j.docs);Object.keys(P).forEach(p=>{d[p]={data:P[p],updatedAt:"local"}});const ns=JSON.stringify(d);if(ns!==sig||!ready){sig=ns;docs=d;ready=true;notify()}}
  async function pull(){try{await flush()}catch(e){}const j=await post({op:"get"});try{localStorage.setItem("tq-cache",JSON.stringify(j))}catch(e){}apply(j);return j}
  function fromCache(){try{const j=JSON.parse(localStorage.getItem("tq-cache")||"null");if(j){apply(j);return true}}catch(e){}return false}
  const snap=p=>({exists:!!docs[p],data:()=>docs[p]?JSON.parse(JSON.stringify(docs[p].data)):undefined});
  const coll=c=>({docs:Object.keys(docs).filter(k=>k.split("/")[0]===c).map(k=>({id:k.split("/")[1],data:()=>JSON.parse(JSON.stringify(docs[k].data))}))});
  const stash=(p,d)=>{const P=readPend();P[p]=d;savePend(P)};
  return{pull,fromCache,post,stash,get role(){return role},
    doc:p=>({get:async()=>snap(p),
      set:async d=>{docs[p]={data:d,updatedAt:new Date().toISOString()};sig="";
        if(p.startsWith("play/")||isPick(p)){const P=readPend();P[p]=d;savePend(P);if(isPick(p))notify();await flush();if(readPend()[p])await flush();if(denied[p]){delete denied[p];delete docs[p];notify();const e=new Error("denied");e.code="denied";throw e}return readPend()[p]?"queued":"sent"}
        await post({op:"set",path:p,data:d});notify()},
      delete:async()=>{await post({op:"delete",path:p});delete docs[p];notify()},
      onSnapshot:f=>{const s=()=>f(snap(p));subs.push(s);if(ready)setTimeout(s,0);return()=>{}}}),
    collection:c=>({onSnapshot:f=>{const s=()=>f(coll(c));subs.push(s);if(ready)setTimeout(s,0);return()=>{}}})}}
function getKey(){let k="";try{const u=new URL(location.href);k=u.searchParams.get("k")||(location.hash.match(/k=([\w-]+)/)||[])[1]||"";if(k){localStorage.setItem("tq-key",k);u.searchParams.delete("k");history.replaceState(null,"",u.pathname+u.search)}else k=localStorage.getItem("tq-key")||""}catch(e){}return k}
function noKey(msg,sub){$("#app").innerHTML=`<div class="load"><div>${LOGO}<p><b>${esc(msg)}</b></p><p class="muted small">${esc(sub||"Ouvre le lien d'installation envoyé par Papa, une seule fois : le tanuki s'en souviendra.")}</p></div></div>`}
/* V3.9 : le logo animé reste au moins 2,8 s, le temps de l'arrivée et du sourire (0 si « réduire les animations ») */
const LOGO=($(".tqlogo")||{}).outerHTML||"",T0=performance.now(),MIN_LOAD=matchMedia("(prefers-reduced-motion:reduce)").matches?0:2800;
async function boot(){
  const key=getKey(),url=window.TQ_API;
  if(!key){noKey("Le tanuki ne te reconnaît pas encore.");return}
  const db=apiDb(url,key);G.db=db;
  try{await db.pull()}catch(e){
    if(e&&e.code==="key"){try{localStorage.removeItem("tq-key")}catch(x){}noKey("Ce lien n'est plus valable.");return}
    if(e&&e.code==="device"){noKey("Tanuki Quest est déjà installé sur un autre téléphone.","Un seul téléphone peut jouer. Pour en changer, Papa autorise le nouvel appareil depuis son onglet Papa.");return}
    if(!db.fromCache()){noKey("Pas de réseau pour le premier lancement.");return}G.offline=true}
  G.owner=db.role==="papa";
  let got={feed:0,cfg:0,play:0};const ready=()=>{if(G.ready)return refresh();if(!got.feed||!got.cfg||!got.play||G.opening)return;G.opening=true;setTimeout(()=>{G.ready=true;start()},Math.max(0,MIN_LOAD-(performance.now()-T0)))};
  db.doc("feed/school").onSnapshot(s=>{G.feed=s.exists?s.data():null;got.feed=1;ready()});
  db.doc("feed/old").onSnapshot(s=>{G.old=s.exists?s.data():null;if(G.ready)refresh()});
  db.doc("feed/quiz").onSnapshot(s=>{G.quizFeed=s.exists?s.data():null;if(G.ready&&G.tab==="game"&&G.sub==="quiz"&&!G.qz)render()});
  db.doc("cfg/game").onSnapshot(s=>{G.cfg=Object.assign({},DEF_CFG,s.exists?s.data():{});if(!G.cfg.rewards||!G.cfg.rewards.length)G.cfg.rewards=DEF_REWARDS;got.cfg=1;ready()});
  db.doc("srv/visits").onSnapshot(s=>{G.srvVisits=s.exists?(s.data().dates||[]):[];if(G.ready)refresh()});
  db.doc("srv/devices").onSnapshot(s=>{G.devices=s.exists?s.data():{list:[]};if(G.ready&&G.tab==="papa"&&!busy())render()});
  db.doc("play/state").onSnapshot(s=>{const d=s.exists?s.data():null;if(!G.play||(G.owner&&!G.sandbox)){G.play=Object.assign(DEF_PLAY(),d||{});G.firstTime=!d}got.play=1;ready()});
  db.collection("picks").onSnapshot(s=>{G.picks=s.docs.map(d=>Object.assign({id:d.id},d.data())).sort((a,b)=>(b.at||"")<(a.at||"")?-1:1);if(G.ready)refresh()});
  db.collection("quests").onSnapshot(s=>{G.quests=s.docs.map(d=>Object.assign({id:d.id},d.data()));if(G.ready)refresh()});
  const poll=()=>{if(!document.hidden)dayTick();if(!document.hidden)db.pull().then(()=>{G.offline=false}).catch(e=>{if(e&&e.code==="device")noKey("Ce téléphone n'est plus autorisé.","Papa a autorisé un autre appareil.");else G.offline=true})};
  setInterval(poll,60000);document.addEventListener("visibilitychange",poll);addEventListener("online",poll);
}

/* ---------- calcul ---------- */
/* V3.7 : feed/school ne garde que 60 jours de devoirs ; les plus anciens sont dans feed/old, sinon leur XP disparaîtrait */
function allWork(){const W=(G.feed&&G.feed.work)||[],ids=new Set(W.map(w=>w.id));return((G.old&&G.old.work)||[]).filter(w=>!ids.has(w.id)).concat(W)}
function compute(){const P=G.play,F=G.feed||{};
  G.R=CQ.run({grades:F.grades||[],work:allWork(),abs:F.abs||[],reports:F.reports||[]},{visits:G.srvVisits||[],quests:G.quests.filter(q=>q.doneAt),picks:allPicks(),badgesAt:P.badgesAt,quizLog:P.quizLog||{}},G.cfg,today);
  if(G.sandbox&&G.simC){const c=G.R.coins;c.purse+=G.simC;c.jar+=G.simC;c.balance=Math.min(c.purse,c.room)}
  return G.R}
function decay(){const n=G.play.needs,now=Date.now(),h=Math.max(0,(now-(n.at||now))/36e5);
  const asleep=G.play.sleepUntil>now;n.f=cl(n.f-4*h);n.j=cl(n.j-3*h);n.e=cl(n.e+(asleep?25:-2)*h);n.p=cl(n.p-2.5*h);n.at=now}
const cl=v=>Math.max(0,Math.min(100,Math.round(v)));
function mood(){const n=G.play.needs,now=Date.now();if(G.play.sleepUntil>now)return"sleep";if(G.cheerUntil>now)return"cheer";if(Math.min(n.f,n.j,n.e,n.p)<25)return"sad";return"happy"}

/* ---------- démarrage : visite du jour, badges, niveaux ---------- */
function start(){
  if(G.owner)try{const e=JSON.parse(localStorage.getItem(ESSAI)||"null");if(e&&e.play){G.play=Object.assign(DEF_PLAY(),e.play);G.simLvl=e.simLvl||0;G.simTok=e.simTok||0;G.simP=e.simP||[];G.simC=e.simC||0;G.sandbox=true;G.firstTime=false}}catch(e){}
  const P=G.play;decay();
  daily();
  compute();checkProgress(true);
  if(G.firstTime&&mine()){P.seenVer=APPV;G.queue.unshift({kind:"welcome"})}
  else if(mine()&&P.seenVer!==APPV)G.queue.unshift({kind:"news"});
  if(mine()&&mAvail()&&!G.queue.some(q=>q.kind==="level"))G.queue.push({kind:"choose"});
  jarAsk();
  if(GO&&(TABS.some(x=>x[0]===GO)||GO==="papa"&&G.owner))G.tab=GO;
  renderTabs();render();runQueue();loop();pushInit();
}
function daily(){const P=G.play;if(mine()&&P.lastVisit!==today){const y=CQ.addD(today,-1);P.streak=P.lastVisit===y?(P.streak||0)+1:1;P.lastVisit=today;if(!P.visits.includes(today))P.visits.push(today);P.visits=P.visits.slice(-400);
    const bonus=5+Math.min(7,P.streak-1);P.stars+=bonus;G.queue.push({kind:"toast",text:`Connexion du jour : +${bonus} étoiles · +2 XP`+(P.streak>1?` · ${P.streak} jours d'affilée`:"")});save()}}
/* V3.7 : l'appli restée ouverte passe à la date du jour (repas offert, quiz, connexion), jamais pendant une partie */
function dayTick(){const d=CQ.ymd(new Date());if(d===today||!G.ready||G.gameOn)return;today=d;daily();refresh();jarAsk();runQueue()}
function refresh(){compute();if(mine())checkProgress(false);renderTabs();if(!busy())render()}
function busy(){const a=document.activeElement;return a&&(a.tagName==="TEXTAREA"||a.tagName==="INPUT"||a.tagName==="SELECT")||$("#dlg").open||G.gameOn}
/* V4.3.2 : Papa n'écrit jamais `play/state` ; ce qu'il a déjà lu se retient sur son appareil, une fois la fenêtre fermée */
const PAPA_XP="tq-papa-xp";
const papaSeen=()=>{try{const v=JSON.parse(localStorage.getItem(PAPA_XP)||"null");return v&&typeof v.xp==="number"?v:null}catch(e){return null}};
const papaRead=xp=>{try{localStorage.setItem(PAPA_XP,JSON.stringify({xp,day:today}))}catch(e){}};
function checkProgress(initial){const P=G.play,R=G.R;let ch=false;
  if(!mine()){const v=papaSeen();if(v){P.seenXp=v.xp;P.lastSeenDay=v.day}if(P.seenXp===R.xp)papaRead(R.xp)}
  R.badges.forEach(b=>{if(b.got&&!P.seenBadges.includes(b.id)){P.seenBadges.push(b.id);P.badgesAt[b.id]=P.badgesAt[b.id]||today;if(mine()){P.stars+=b.mini?10:20;G.queue.push({kind:"badge",b})}ch=true}});
  if(R.rank.lvl>P.seenLvl){const d=R.rank.lvl-P.seenLvl;P.seenLvl=R.rank.lvl;if(mine()){P.stars+=30*d;G.queue.push({kind:"level",rank:R.rank})}ch=true}
  if(mine())roomIds().forEach(id=>{const r=P.rooms[id];ROOMS[id].forEach(i=>{if(i.win&&!r.own.includes(i.id)&&winDone(i.win,r.at)){r.own.push(i.id);r.on.push(i.id);G.queue.push({kind:"piece",room:id,i});ch=true}});const b=budOf(id);if(b){const st=budStage(b);if(st>(b.st||1)){b.st=st;G.queue.push({kind:"budup",room:id,st});ch=true}}});
  if(R.xp!==P.seenXp){const gain=R.xp-P.seenXp,news=R.events.filter(e=>e.tot>P.seenXp||e.date>=(P.lastSeenDay||today)).slice(-6);
    if(P.seenXp>0||!initial||gain)G.queue[initial?"unshift":"push"]({kind:"xp",gain,from:P.seenXp,news,initial,papa:mine()?0:R.xp});P.seenXp=R.xp;P.lastSeenDay=today;ch=true}
  G.picks.forEach(p=>{if(p.status!=="demandé"&&P.seenPicks[p.id]!==p.status){P.seenPicks[p.id]=p.status;if(mine())G.queue.push({kind:"pick",p});ch=true}});
  if(ch&&mine())save()}
const NEWS32=()=>[
 {h:"La salle de jeux s'agrandit",img:`<div class="nw-games">${["taiko","memory","saut","quiz"].map(gicon).join("")}</div>`,p:"4 nouveaux jeux à côté des onigiris : le Taiko du tanuki (rythme), le Memory kawaii, le Tanuki sauteur et le Quiz flash. Bouton « Jeux » dans ta Chambre."},
 {h:"Quiz flash : tes révisions en 60 secondes",img:`<div class="nw-games">${gicon("quiz")}</div>`,p:"Chaque matin, des questions sur tes contrôles qui arrivent, ou de la culture et des révisions quand il n'y en a pas. Jusqu'à 100 étoiles par jour, et +15 si tu joues 3 jours de suite."},
 {h:"Combien d'étoiles ?",img:`<table class="nw-t"><tr><td>Jeux d'adresse</td><td>30 ⭐ / jour</td></tr><tr><td>Quiz flash</td><td>100 ⭐ / jour</td></tr></table>`,p:"Les jeux rapportent seulement des étoiles pour le Bazar : ton XP et tes pièces viennent toujours de Pronote."}];
const NEWS34=()=>[
 {h:"Entre dans la chambre !",img:`<div class="nw-pets">${MASCOTS.filter(z=>z.id!=="classic").map(z=>`<img alt="" src="mascots/${z.id}.webp">`).join("")}</div>`,p:"Les chambres des mascottes sont maintenant de vraies pièces, à la bonne taille. Incline ton téléphone : la chambre bouge avec toi."}];
const NEWS33=()=>[
 {h:"Choisis ta mascotte !",img:`<div class="nw-pets">${MASCOTS.filter(z=>z.id!=="classic").map(z=>`<img alt="" src="mascots/${z.id}.webp">`).join("")}</div>`,p:"Tanuki, dragon, ours, ado garçon ou ado fille : chacun a sa propre chambre. Bouton « Mascotte » en haut de ta Chambre."}];
const NEWS35=()=>{const d=G.R.challenge;return[
 {h:"Les vacances, version révisions",img:`<div class="nw-games">${gicon("quiz")}</div>`,p:`Pas de notes pendant les vacances, alors le défi de la semaine passe au Quiz flash. Cette semaine : <b>${esc(d.title)}</b> (${esc(d.desc.charAt(0).toLowerCase()+d.desc.slice(1))}) : +${d.xp} XP.`}]};
const NEWS36=()=>{const c=G.R.coins,m=MOIS[+c.lockFrom.slice(5,7)-1];return[
 {h:"Le coffre à pièces 🔒",img:`<div class="nw-coin">${ic("coin",64)}</div>`,p:c.lockOn?`Chaque mois, la moitié de tes pièces se dépense tout de suite et l'autre moitié attend dans un coffre jusqu'au 1er du mois suivant. Si une mauvaise note tombe en fin de mois, c'est le coffre qui paie : ce que tu as déjà dépensé reste à toi. Ce mois-ci : ${c.balance} pièce${c.balance>1?"s":""} à dépenser tout de suite, ${c.locked} en coffre.`:`À partir du 1er ${m}, la moitié des pièces gagnées chaque mois se dépensera tout de suite et l'autre moitié attendra dans un coffre jusqu'au 1er du mois suivant. Si une mauvaise note tombe en fin de mois, c'est le coffre qui paiera, jamais ce que tu as déjà dépensé. <b>Tes ${c.balance} pièces d'aujourd'hui restent toutes à toi.</b>`}]};
const NEWS=()=>NEWS46().concat((G.play.seenVer||"")>="4.5"?[]:NEWSR());
const NEWS46=()=>[
 {h:"Placer, c'est 10 € minimum",img:`<div class="nw-coin">${ic("jar",72)}</div>`,p:`Papa fait chaque virement à la main. Alors pour tes vrais comptes, c'est <b>${PLCMIN} pièces ou plus</b> à chaque fois. Tu n'y es pas encore ? Range-les dans un bocal et attends d'en avoir assez.`}];
const NEWSR=()=>NEWS45().concat((G.play.seenVer||"")>="4.4"?[]:NEWST());
const NEWS45=()=>[
 {h:"Chacun son nom",img:`<div class="nw-pets">${MASCOTS.filter(z=>z.id!=="classic").map(z=>`<img alt="" src="mascots/${z.id}.webp">`).join("")}</div>`,p:`Tu peux baptiser chaque mascotte : bouton <b>Nommer</b>, dans ta Chambre. Son nom la suit partout, au Bazar comme dans les dialogues. ${esc(tName())} garde le sien.`},
 {h:"Les 👑 se gagnent aussi en vacances",img:`<div class="nw-games">${gicon("quiz")}</div>`,p:`Pas de notes, pas de couronne ? C'est réglé. Pendant les vacances, ${VQ} jours avec un Quiz flash à 5/5 remplacent les notes demandées. Tes sans-faute depuis l'ouverture de la chambre comptent déjà.`}];
const NEWST=()=>NEWS44().concat((G.play.seenVer||"")>="4.3"?[]:NEWSU());
const NEWS44=()=>[
 {h:"Tes pièces ont des bocaux",img:`<div class="nw-jars">${jarSVG("coup",.35,84)}${jarSVG("plaisir",.6,84)}${jarSVG("projet",.9,84)}</div>`,p:`Dans la Boutique, onglet <b>Ma tirelire</b> : un bocal pour les coups durs, et ceux que tu crées pour tes projets et tes envies. Tu choisis le nom et le montant.`},
 {h:"Et ils mènent à tes vrais comptes",img:`<div class="nw-coin">${ic("jar",72)}</div>`,p:`Tu peux placer tes pièces sur ton Livret A, ton Livret Jeune ou ton compte à vue : Papa fait le virement. Un projet plein peut dépasser la limite du mois, trois fois par an au plus, si ton compte à vue a plus de 150 €.`}];
const NEWSU=()=>NEWS43().concat((G.play.seenVer||"")>="4.2"?[]:NEWSV());
const NEWS43=()=>[
 {h:"Il peut t'écrire",img:`<div class="nw-coin">🔔</div>`,p:`Réponses de Papa, nouvelle note, contrôle du lendemain : ${esc(tName())} te prévient même quand le jeu est fermé. Deux messages par jour au plus, hors réponses de Papa. Rien la nuit, rien pendant les cours, et jamais le chiffre d'une note.${pushOk()?` <button class="btn mint" data-a="push-on" style="width:100%;margin-top:10px">Activer les notifications</button>`:""}<span class="small muted" style="display:block;margin-top:8px">Réglable à tout moment dans l'onglet Règles.</span>`}];
const NEWSV=()=>NEWS42().concat((G.play.seenVer||"")>="4.1"?[]:NEWSW());
const NEWS42=()=>[
 {h:"Ta mascotte n'est plus seule",img:`<div class="nw-pets buds">${Object.keys(BUDS).map(m=>`<img alt="" src="buds/${m}-1.webp">`).join("")}</div>`,p:`Chaque mascotte peut adopter son compagnon : ${BUD_COST} étoiles au Bazar, ou gratuit avec une note au-dessus de 15, une mention au bulletin ou au bac blanc. Il grandit avec tes jours de connexion, et il répond.`},
 {h:"On voit enfin ta chambre",img:`<div class="nw-coin">🖼️</div>`,p:"Les dialogues sont passés sous la chambre, et le bouton posé sur le décor a disparu. Pour changer de mascotte, utilise le bloc « Chambre du moment », sous les jauges."}];
const NEWSW=()=>NEWS41().concat((G.play.seenVer||"")>="4.0"?[]:NEWSX());
const NEWS41=()=>[
 {h:"Il a changé de ton",img:`<div class="nw-coin">💬</div>`,p:`${esc(tName())} dit maintenant ce qu'il pense de tes notes, de tes devoirs et de l'heure qu'il est. C'est du second degré. Enfin, surtout du second.`}];
const NEWSX=()=>NEWS40().concat((G.play.seenVer||"")>="3.9"?[]:NEWSY());
const NEWS40=()=>{const n=mAvail(),x=mNext();return[
 {h:"Une mascotte à chaque niveau",img:`<div class="nw-pets">${MASCOTS.filter(z=>z.id!=="classic").map(z=>`<img alt="" src="mascots/${z.id}.webp">`).join("")}</div>`,p:`Tanuki, dragon, ours, ado garçon, ado fille : à partir du niveau ${MLVL}, chaque niveau passé t'en offre une, celle que tu veux. ${n?`<b>Tu en as déjà ${n} à choisir !</b>`:`La première t'attend au niveau ${x}.`}`},
 {h:"Une chambre vide, à toi de la remplir",img:`<div class="nw-room"><img alt="" src="rooms/dragon-bare.webp"><span aria-hidden="true">→</span><img alt="" src="mascots/dragon-room.webp"></div>`,p:"Chaque mascotte arrive dans une chambre nue. Tu achètes ses meubles au Bazar avec tes étoiles, et les plus belles pièces ne s'achètent pas : elles se gagnent avec tes notes et tes défis."},
 {h:"Tu changes quand tu veux",img:`<div class="nw-coin">🔁</div>`,p:"Bloc « Chambre du moment », sous les jauges : chaque chambre garde ses meubles. Ta chambre actuelle, tes compagnons et tes étoiles ne bougent pas."}]};
const NEWSY=()=>NEWS39().concat((G.play.seenVer||"")>="3.8"?[]:NEWSZ());
const NEWS39=()=>[
 {h:"Tanuki Quest a son logo",img:`<img class="nw-big" alt="" src="icons/tanuki-q-512.png">`,p:"Un nouveau tanuki t'accueille à l'ouverture : regarde bien sa queue. L'icône de l'appli va changer toute seule, d'ici quelques jours."}];
const NEWSZ=()=>NEWS38().concat((G.play.seenVer||"")>="3.7"?[]:NEWSA());
const NEWS38=()=>{const c=G.R.coins;return[
 {h:"Ta tirelire arrive",img:`<div class="nw-coin">${ic("jar",72)}</div>`,p:`Les pièces que tu ne dépenses pas dans le mois ne disparaissent pas : le 1er du mois suivant, elles tombent dans ta tirelire. Tu y puises quand tu veux dans la Boutique. La seule limite : <b>${c.cap} pièces dépensées par mois</b> au maximum, tirelire comprise.`}]};
const NEWSA=()=>NEWS37().concat((G.play.seenVer||"")>="3.6"?[]:NEWSB());
const NEWS37=()=>[
 {h:"Tes demandes ne se perdent plus",img:`<div class="nw-coin">🎁</div>`,p:"Pas de réseau quand tu choisis une récompense ? Elle part toute seule dès que la connexion revient. Et si Papa répond « pas encore » à un objectif, tu peux le redemander le jour même."}];
const NEWSB=()=>{const v=G.play.seenVer||"";return NEWS36().concat(v>="3.5"?[]:v>="3.4"?NEWS35():NEWS35().concat(NEWSOLD()))};
const NEWSOLD=()=>((G.play.seenVer||"")>="3.3"?NEWS34():NEWS34().concat(NEWS33())).concat((G.play.seenVer||"")>="3.2"?[]:NEWS32()).concat((G.play.seenVer||"")>="3.1"?[]:NEWS31());
const NEWS31=()=>{const d=G.R.challenge,pets=["hamster","capybara","loutre","herisson","grenouille","corgi"];return[
 {h:"Ton tanuki a changé de look !",img:`<img class="nw-big" alt="" src="${svgUrl(ART.svgTanuki(G.R.rank.stage,"joie"))}">`,p:"Un style tout doux et des tenues qui changent à chaque stade : feuille, col marin, bandeau de ninja, chapeau de magicienne, couronne de Légende."},
 {h:"Les bonnes notes rapportent beaucoup plus",img:`<table class="nw-t"><tr><td>12</td><td>+12 XP</td></tr><tr><td>13</td><td>+20 XP</td></tr><tr><td><b>14</b></td><td><b>+35 XP</b></td></tr><tr><td>16</td><td>+60 XP</td></tr><tr><td>18</td><td>+100 XP</td></tr><tr><td>20</td><td>+150 XP</td></tr></table>`,p:"En bonus : au-dessus de la classe +10, record du trimestre dans une matière +15, 3 bonnes notes d'affilée +20."},
 {h:"Jusqu'à 60 pièces par mois",img:`<div class="nw-coin">${ic("coin",64)}</div>`,p:"Papa a monté le plafond : tu peux gagner jusqu'à 60 pièces, soit 60 € de récompenses chaque mois."},
 {h:"9 nouveaux compagnons",img:`<div class="nw-pets">${pets.map(id=>`<img alt="" src="${svgUrl(ART.svgPet(id))}">`).join("")}</div><div class="nw-pets rare">${["chouette","dragon","phoque"].map(id=>`<img alt="" src="${svgUrl(ART.svgPet(id))}">`).join("")}</div>`,p:"6 à adopter avec tes étoiles dans le Bazar, et 3 compagnons rares à débloquer par un exploit : une mention au bulletin, le stade Légende, 30 jours de connexion d'affilée."},
 {h:"Le défi de la semaine",img:`<div class="nw-coin">🎯</div>`,p:`Chaque lundi, un nouveau défi. Cette semaine : <b>${esc(d.title)}</b> (${esc(d.desc.charAt(0).toLowerCase()+d.desc.slice(1))}) : +${d.xp} XP. Il est dans ta Chambre et dans Quêtes.`},
 {h:"Une Boutique toute neuve",img:`<div class="nw-coin">🎁</div>`,p:"Les récompenses sont rangées comme dans un distributeur, et tu peux proposer ta propre idée avec le prix, une date et un mot pour Papa."}]};
function newsHTML(i){const N=NEWS(),n=N[i],last=i===N.length-1;return`<p class="nw-tag">Nouveau · ${i+1} / ${N.length}</p><h2>${n.h}</h2>${n.img}<p>${n.p}</p><div class="nw-dots">${N.map((_,k)=>`<i class="${k===i?"on":""}"></i>`).join("")}</div><button class="btn pink" data-a="nw" data-v="${last?"end":i+1}" style="width:100%">${last?"C'est parti !":"Suivant"}</button>`}
function newsDlg(i,next){if(i===0)dialog(newsHTML(0),null,()=>{G.play.seenVer=APPV;save();next&&next()});else{const d=$("#dlg");d.innerHTML=newsHTML(i);paintIcons(d)}}
function defiCard(){const d=G.R.challenge;if(!d)return"";const pct=Math.round(Math.min(d.prog,d.goal)/Math.max(1,d.goal)*100);
  return`<section class="card defi${d.done?" ok":""}"><h2>🎯 Défi de la semaine</h2><p><b>${esc(d.title)}</b><br><span class="small">${esc(d.desc)}</span></p><div class="xpbar"><i style="width:${pct}%"></i><span>${d.done?"Réussi ! +"+d.xp+" XP":d.prog+" / "+d.goal+" · +"+d.xp+" XP"}</span></div><p class="small muted" style="margin:8px 0 0">${d.vac?"Vacances : le défi se gagne au Quiz flash (salle de jeux). ":""}Un nouveau défi chaque lundi.</p></section>`}
let qRun=false;
function runQueue(){if(qRun||!G.queue.length)return;const q=G.queue.shift();qRun=true;const next=()=>{if(q.papa)papaRead(q.papa);qRun=false;setTimeout(runQueue,250)};
  if(q.kind==="toast"){toast(q.text);next();return}
  if(q.kind==="xp"&&q.initial&&q.gain>0&&q.from>0&&q.news.some(e=>e.xp&&e.type!=="visite")){animXp(q.from,G.R.xp);G.cheerUntil=Date.now()+4000;const L=q.news.filter(e=>e.xp&&e.type!=="visite").slice(-6).reverse();
    dialog(`<canvas id="dlgc" width="32" height="32"></canvas><h2>Depuis ta dernière visite</h2><p class="recap-xp">+${q.gain} XP</p><ul class="log">${L.map(logLi).join("")}</ul><button class="btn pink" data-a="close" style="width:100%">Super !</button>`,c=>{ART.use(c.getContext("2d"));ART.tanuki(16,6,{size:30,stage:G.R.rank.stage,mood:"cheer",sparkle:true})},next);if(q.gain>=30)confetti(.6);return}
  if(q.kind==="news"){newsDlg(0,next);return}
  if(q.kind==="xp"){animXp(q.from,G.R.xp);if(q.gain){floatTxt(sg(q.gain)+" XP",q.gain<0);G.cheerUntil=q.gain>0?Date.now()+2500:0}next();return}
  if(q.kind==="welcome"){dialog(`<canvas id="dlgc" width="32" height="32"></canvas><h2>Bienvenue !</h2><p>Voici ton tanuki. Il grandit avec tes efforts au lycée : notes, devoirs, bulletins, ponctualité.</p><label class="f" for="tname">Comment veux-tu l'appeler ?</label><input id="tname" type="text" maxlength="16" placeholder="Ponpoko" autocomplete="off"><p class="small muted">Tu commences avec 100 XP de bienvenue. Les règles sont dans l'onglet Règles.</p><button class="btn pink" data-a="name-ok" style="width:100%">C'est parti !</button>`,c=>{ART.use(c.getContext("2d"));ART.tanuki(16,6,{size:30,stage:G.R.rank.stage,mood:"cheer"})},next);return}
  if(q.kind==="badge"){confetti();dialog(`<canvas id="dlgc" width="32" height="32"></canvas><h2>Badge débloqué !</h2><p><b>${esc(q.b.name)}</b><br><span class="muted small">${esc(q.b.how)}</span></p><p class="row" style="justify-content:center">${ic("star")} +${q.b.mini?10:20} étoiles</p><p class="small muted">Papa gagne aussi ${q.b.mini?5:20} points dans son propre jeu.</p><button class="btn gold" data-a="close" style="width:100%">Trop bien !</button>`,c=>ART.badge(c,q.b.id,true),next);return}
  if(q.kind==="choose"){if(!mAvail()){next();return}confetti(.5);dialog(chooseHTML(),chooseC,next);return}
  if(q.kind==="piece"){confetti();dialog(`<div class="piece">${thumb(q.room,q.i)}</div><h2>Pièce maîtresse gagnée !</h2><p><b>${esc(q.i.name)}</b><br><span class="small muted">Chambre ${esc(mOf(q.room))}</span></p><p class="small">Elle est déjà en place.</p><button class="btn gold" data-a="close" style="width:100%">Trop bien !</button>`,null,()=>{render();next()});return}
  if(q.kind==="budup"){const B=BUDS[q.room];confetti();dialog(`<img class="nw-big bud-big" alt="" src="buds/${q.room}-${q.st}.webp"><h2>${esc(B.name)} a grandi !</h2><p>Nouveau stade : <b>${esc(B.stages[q.st-1])}</b>.</p><p class="small muted">${q.st<3?`Prochain stade à ${BUD_DAYS[2]} jours de connexion ensemble.`:"Son dernier stade. Il va devenir insupportable."}</p><button class="btn pink" data-a="close" style="width:100%">Trop fort !</button>`,null,()=>{render();next()});return}
  if(q.kind==="level"){const av=mAvail();confetti();dialog(`<canvas id="dlgc" width="32" height="32"></canvas><h2>Niveau ${q.rank.lvl} !</h2><p>${esc(tName())} devient <b>${esc(q.rank.name)}</b>.${q.rank.stage!=="bébé"?`<br><span class="small muted">Nouvelle apparence : ${esc(q.rank.stage)}</span>`:""}</p><p class="row" style="justify-content:center">${ic("star")} +30 étoiles</p>${av?`<p><b>🎁 Une nouvelle mascotte t'attend.</b></p><button class="btn pink" data-a="mascot" style="width:100%">Choisir ma mascotte</button><button class="btn" data-a="close" style="width:100%;margin-top:8px">Plus tard</button>`:`<button class="btn pink" data-a="close" style="width:100%">Yatta !</button>`}`,c=>{ART.use(c.getContext("2d"));ART.tanuki(16,6,{size:30,stage:q.rank.stage,mood:"cheer",sparkle:true})},next);return}
  if(q.kind==="save"){dialog(jarAskHTML(q.n),null,next);return}
  if(q.kind==="pick"){const ok=q.p.status==="offerte";if(ok)confetti();dialog(`<h2>${ok?"Papa a dit oui !":q.p.refund?"Pièces rendues":"Pas cette fois"}</h2><p><b>${esc(q.p.title)}</b></p><p class="small muted">${ok?({plc:"Le virement est pour toi : tes pièces sont devenues de vrais euros.",out:"Les pièces sont de nouveau libres.",buy:"Ton bocal a servi. C'est toi qui l'as payé."}[(JARS.parse(q.p.rewardId)||{}).t]||"Ta récompense est validée. Profite !"):q.p.refund?`Pas utilisée, donc remboursée : ${pcs(+q.p.cost||0)} de retour chez toi.`:"Papa a refusé cette demande : tes pièces te sont rendues."}${q.p.reply?"<br>« "+esc(q.p.reply)+" »":""}</p><button class="btn ${ok?"mint":"lav"}" data-a="close" style="width:100%">D'accord</button>`,null,next);return}
  next()}
const tName=()=>G.play.name||"Ponpoko";

const thumb=(m,i)=>i.fg?`<img class="prev" alt="" loading="lazy" src="mascots/${m}-fg.webp">`:`<div class="prev rp" aria-hidden="true"><div style="width:${(1e4/i.crop[2]).toFixed(1)}%;left:${(-i.crop[0]/i.crop[2]*100).toFixed(1)}%;top:${(-i.crop[1]/i.crop[2]/.8889*100).toFixed(1)}%;background-image:url(rooms/${m}-bare.webp)"><img alt="" loading="lazy" src="rooms/${m}-${i.id}.webp" style="${i.full?"left:0;top:0;width:100%;height:100%":`left:${i.pos[0]}%;top:${i.pos[1]}%;width:${i.pos[2]}%;height:${i.pos[3]}%`}"></div></div>`;

/* ---------- interface ---------- */
const TABS=[["room","Chambre","room"],["quests","Quêtes","quest"],["badges","Badges","badge"],["shop","Boutique","shop"],["bazar","Bazar","bazar"],["rules","Règles","rules"]];
function renderTabs(){const t=TABS.concat(G.owner?[["papa","Papa","papa"]]:[]);const pend=G.picks.filter(p=>p.status==="demandé").length,claims=Object.keys(G.play.claims||{}).filter(id=>G.quests.some(q=>q.id===id&&!q.doneAt)).length;
  $("#tabs").innerHTML=`<div class="tabs-in${t.length>6?" seven":""}">${t.map(([id,l,i])=>`<button class="tab" data-tab="${id}" ${G.tab===id?'aria-current="page"':""}>${ic(i,26)}<span>${l}</span>${id==="papa"&&(pend+claims)?'<i class="dot" aria-label="à traiter"></i>':""}${NEWTABS[id]&&mine()&&(G.play.seenNew||{})[id]!==MARKV?'<i class="dot nw" aria-label="nouveau"></i>':""}</button>`).join("")}</div>`;paintIcons($("#tabs"));fitTabs()}
/* V4.4.1 : si les sept noms ne tiennent pas côte à côte, seul celui de l'onglet ouvert reste écrit */
function fitTabs(){const n=$("#tabs .tabs-in");if(!n)return;n.classList.remove("compact");n.classList.toggle("compact",n.scrollWidth>n.clientWidth)}
addEventListener("resize",fitTabs);if(document.fonts)document.fonts.ready.then(fitTabs);
function hud(){const R=G.R,P=G.play,r=R.rank,pct=r.to?Math.round((R.xp-r.from)/(r.to-r.from)*100):100;
  return`<header class="hud"><canvas class="hud-face" id="face" width="24" height="24" aria-hidden="true"></canvas><div class="hud-mid"><div class="hud-name"><b>${esc(mName(masc()))}</b><span class="hud-rank">Nv ${r.lvl} · ${esc(r.name)}</span></div>
  <div class="xpbar" role="progressbar" aria-label="Expérience" aria-valuenow="${R.xp}" aria-valuemin="${r.from}" aria-valuemax="${r.to||R.xp}"><i id="xpfill" style="width:${pct}%"></i><span id="xptxt">${R.xp} XP${r.to?" / "+r.to:""}</span></div></div>
  <div class="wallet"><span class="chip" title="Pièces à dépenser : 1 pièce = 1 €${R.coins.locked?" · "+R.coins.locked+" en coffre":""}">${ic("coin")}<b>${jarCalc().now}</b>${R.coins.locked?`<span class="small" aria-label="en coffre">🔒${R.coins.locked}</span>`:""}</span><span class="chip star" title="Étoiles du bazar">${ic("star")}<b id="starn">${P.stars}</b></span></div></header>`}
function render(){if(!G.ready)return;const v={room:vRoom,quests:vQuests,badges:vBadges,shop:vShop,bazar:vBazar,game:vGame,rules:vRules,papa:vPapa}[G.tab]||vRoom;
  $("#app").innerHTML=(G.offline?`<div class="off" role="status">Hors ligne : tes progrès partiront dès le retour du réseau.</div>`:"")+(G.sandbox?`<div class="info lav small"><b>Essai de Papa</b> : gardé sur cet appareil, invisible pour elle. <button class="btn" data-a="sandbox" style="margin-top:6px;width:100%">Quitter l'essai</button></div>`:"")+hud()+v();paintIcons($("#app"));paintBadges($("#app"));paintFace();paintItems();
  const bt=$(".seg.rooms [aria-pressed=true]");if(bt)bt.parentElement.scrollLeft=bt.offsetLeft-bt.parentElement.offsetLeft-60;
  if(G.tab==="room")mountRoom();if(G.tab==="game")mountGame()}
function paintFace(){const c=$("#face");if(!c)return;const x=c.getContext("2d");ART.use(x);x.clearRect(0,0,24,24);ART.R(0,0,24,24,K.pink2);const mi=MIMG[masc()],mf=MFACE[masc()];if(mi&&mi.complete&&mi.naturalWidth&&mf){x.imageSmoothingEnabled=true;x.drawImage(mi,mf[0],mf[1],mf[2],mf[2],0,0,24,24);return}ART.tanuki(12,7,{size:26,stage:G.R.rank.stage,mood:mood()==="sad"?"sad":"happy",acc:G.play.acc})}

/* --- Chambre --- */
function layers(m){const on=G.play.rooms[m].on,jp=G.justPut;G.justPut="";return ROOMS[m].filter(i=>!i.fg&&on.includes(i.id)).map(i=>`<img class="ml${i.full?" full":""}${jp===m+":"+i.id?" in":""}" alt="" src="rooms/${m}-${i.id}.webp"${i.full?"":` style="left:${i.pos[0]}%;top:${i.pos[1]}%;width:${i.pos[2]}%;height:${i.pos[3]}%"`}>`).join("")}
function roomCard(m){const[a,b]=roomCount(m),r=G.play.rooms[m],w=ROOMS[m].filter(i=>i.win&&!r.own.includes(i.id));
  return`<section class="card rcard"><h2>Chambre ${esc(mOf(m))}</h2><div class="xpbar" role="progressbar" aria-label="Objets de la chambre" aria-valuenow="${a}" aria-valuemin="0" aria-valuemax="${b}"><i style="width:${Math.round(a/b*100)}%${a?"":";border:0"}"></i><span>${a} / ${b} objets</span></div>
  ${w.length?`<ul class="wins">${w.map(i=>{const o=winNow(i.win,r.at);return`<li><span aria-hidden="true">👑</span><div><b>${esc(i.name)}</b><br><span class="small">${esc(o.t)}</span>${o.s?`<br><span class="small muted">${esc(o.s)}</span>`:""}</div><span class="st">${o.p} / ${o.n}</span></li>`}).join("")}</ul>`:a===b?`<p class="small" style="margin:8px 0 0"><b>Chambre complète, bravo !</b></p>`:""}${BUDS[m]&&!r.bud?`<p class="small" style="margin:10px 0 0">🐾 <b>${esc(BUDS[m].name)}</b>, son compagnon, attend d'être adopté au Bazar.</p>`:""}
  <button class="btn gold" data-a="deco" data-v="${m}" style="width:100%;margin-top:10px">Meubler au Bazar</button></section>`}
function giftCard(){const n=mAvail();return n&&mine()?`<section class="card mbar gift"><div><b>🎁 ${n>1?n+" mascottes à choisir":"Une mascotte à choisir"}</b><span class="small">Offerte avec ton niveau</span></div><button class="btn pink" data-a="mascot">Choisir</button></section>`:mascBar()}
/* V4.2 : changer de chambre se fait ici, plus de bouton posé sur le décor */
function mascBar(){const m=masc(),x=mNext(),L=roomIds().length;return`<section class="card mbar two"><div><b>${esc(mName(m))}</b><span class="small">Chambre du moment${mNamed(m)&&m!=="classic"?" · "+esc(mKind(m)):""}${x&&!L?` · première mascotte au niveau ${x}`:""}</span></div><div class="mbtns">${mine()?`<button class="btn" data-a="mname" data-v="${m}">${mNamed(m)?"Renommer":"Nommer"}</button>`:""}<button class="btn" data-a="mascot">${L?"Changer":"Voir les mascottes"}</button></div></section>`}
const simCard=()=>G.sandbox?`<section class="card lavc"><h2>Essai de Papa</h2><p class="small muted" style="margin-top:-4px">Pour tout voir sans attendre. Rien n'arrive dans son jeu.</p><div class="sims"><button class="btn" data-a="sim" data-v="stars">+200 ⭐</button><button class="btn" data-a="sim" data-v="coins">+50 pièces</button><button class="btn" data-a="sim" data-v="lvl">+1 niveau</button><button class="btn" data-a="sim" data-v="win">Gagner les 👑</button><button class="btn" data-a="sim" data-v="days">+5 jours</button></div></section>`:"";
/* choix d'une mascotte : possédées (on change), à choisir, verrouillées */
function chooseHTML(){const n=mAvail(),x=mNext(),own=roomIds();
  return`<h2>${n?"Choisis ta mascotte":"Ma chambre du moment"}</h2><p class="small muted" style="margin:0">${n?`${n>1?`Tu en as ${n} à choisir`:"Tu en as une à choisir"}. Les autres viendront avec les prochains niveaux.`:x?`Change quand tu veux. Prochaine mascotte au niveau ${x}.`:"Change quand tu veux : tu les as toutes !"}</p><div class="mgrid">${MASCOTS.map(z=>{const has=z.id==="classic"||own.includes(z.id),c=has&&z.id!=="classic"?roomCount(z.id):null;return`<button class="mcard${z.id===masc()?" on":""}${has?"":n?" pickme":" lock"}" data-a="${has?"mpick":"mview"}" data-v="${z.id}" ${z.id===masc()?'aria-current="true"':""}>${z.id==="classic"?'<canvas id="dlgc" width="32" height="32"></canvas>':`<img alt="" src="mascots/${z.id}.webp">`}<b>${esc(has?mName(z.id):z.name)}</b><span class="small">${c?`${mNamed(z.id)?esc(z.name)+"<br>":""}${c[0]} / ${c[1]} objets`:has?z.sub:n?"À découvrir":`🔒 niveau ${x}`}</span></button>`}).join("")}</div>${mine()?`<button class="btn" data-a="mname" data-v="${masc()}" style="width:100%;margin-top:10px">${mNamed(masc())?"Renommer "+esc(mName(masc())):"Donner un nom à ta mascotte"}</button>`:""}<button class="btn" data-a="close" style="width:100%;margin-top:8px">${n?"Plus tard":"Fermer"}</button>`}
const chooseC=c=>{ART.use(c.getContext("2d"));ART.tanuki(16,6,{size:30,stage:G.R.rank.stage,mood:"happy",acc:G.play.acc})};
function viewHTML(id){const z=MASCOTS.find(y=>y.id===id),n=mAvail(),q=MPOS[id];
  return`<h2>${z.name}</h2><div class="mprev" style="background-image:url(mascots/${id}-room.webp)"><img alt="" src="mascots/${id}.webp" style="left:${q[0]}%;bottom:${q[1]}%;height:${q[2]}%"></div><p class="small">Voilà ce que sa chambre peut devenir. Elle est <b>vide au départ</b> : ${ROOMS[id].filter(i=>!i.win).length} objets à acheter avec tes étoiles, ${ROOMS[id].filter(i=>i.win).length} pièces maîtresses 👑 à gagner.</p>${n?`<button class="btn pink" data-a="mtake" data-v="${id}" style="width:100%">Je choisis ${z.name==="Ours"?"l'":z.name.startsWith("Ado")?"l'":"le "}${z.name.charAt(0).toLowerCase()+z.name.slice(1)}</button>`:`<p class="small"><b>🔒 Prochaine mascotte au niveau ${mNext()}.</b></p>`}<button class="btn" data-a="mascot" style="width:100%;margin-top:8px">Voir les autres</button>`}
const CALM=matchMedia("(prefers-reduced-motion:reduce)");
function budImg(m){const b=budOf(m);if(!b||!b.on)return"";const B=BUDS[m],st=budStage(b);return`<button class="mbud${B.pos[0]>50?" r":""}" id="mbud" data-a="budpet" style="--bx:${B.pos[0]}%;--bb:${B.pos[1]}%;--bh:${B.h[st-1]}%" aria-label="${esc(B.name)}, son compagnon. Touche pour le saluer."><span class="mshadow"></span><img alt="" src="buds/${m}-${st}${CALM.matches?"":"-a"}.webp" onerror="this.onerror=null;this.src='buds/${m}-${st}.webp'"></button>`}
function vRoom(){const P=G.play,n=G.play.needs,need=(k,l,c)=>`<div class="need${n[k]<25?" low":""}"><span>${l}</span><span class="bar"><i style="width:${n[k]}%;background:${c}"></i></span></div>`;
  const freeFood=G.play.feedDay!==today;
  const m=masc(),M=MASCOTS.find(z=>z.id===m),scene=m==="classic"?`<canvas id="roomc" width="160" height="120" aria-label="La chambre de ${esc(tName())}. Touche le tanuki pour un câlin."></canvas>`:(()=>{const q=MPOS[m]||[50,10,50,"l"];return`<div class="mroom" id="mroom" style="--hx:${q[0]}%;--hb:${q[1]}%;--hh:${q[2]}%"><div class="mscene" style="background-image:url(rooms/${m}-bare.webp)">${layers(m)}</div><div class="mglow"></div><div class="mhero"><div class="mshadow"></div><img class="mimg" id="mimg" src="mascots/${m}.webp" alt="${esc(mName(m))}, ta mascotte. Touche pour un câlin."></div>${budImg(m)}${P.rooms[m].on.includes("devant")?`<img class="mfg ${q[3]}" src="mascots/${m}-fg.webp" alt="" aria-hidden="true">`:""}<div class="mvig"></div></div>`})();
  return`<div class="room" id="roomw">${scene}<div class="talk" id="talk"><p><b id="who"></b><span id="bub" aria-live="polite"></span></p></div></div>
  <section class="card" aria-label="Besoins"><div class="needs">${need("f","Faim",K.gold)}${need("j","Joie",K.pink)}${need("e","Énergie",K.lav)}${need("p","Propreté",K.mint)}</div>
  <div class="acts"><button class="btn act" data-a="feed">${ic("feed",28)}Nourrir<span class="small muted">${freeFood?"offert":"2 ⭐"}</span></button><button class="btn act" data-a="hug">${ic("hug",28)}Câlin</button><button class="btn act" data-a="bath">${ic("bath",28)}Bain</button><button class="btn act" data-a="sleep">${ic("sleep",28)}Dodo</button><button class="btn act" data-a="tab" data-v="game">${ic("game",28)}Jeux${mine()&&(G.play.seenNew||{}).game!==MARKV?'<i class="dot nw" aria-label="nouveau"></i>':""}</button></div>
  <p class="small muted" style="margin:10px 0 0">Ses besoins n'enlèvent jamais d'XP ni de pièces : ${esc(mName(masc()))} apprécie la visite, c'est tout.</p></section>
  ${giftCard()}${m==="classic"?"":roomCard(m)}${defiCard()}${weekCard()}${simCard()}`}
function weekCard(){const R=G.R,wk=CQ.monday(today),ev=R.events.filter(e=>e.date>=wk&&e.date<=today&&e.xp).slice(-5).reverse();
  return`<section class="card"><h2>Cette semaine · ${sg(R.weekXp)} XP</h2>${ev.length?`<ul class="log">${ev.map(logLi).join("")}</ul>`:`<p class="empty">Rien encore cette semaine. Chaque devoir fait rapporte de l'XP !</p>`}
  <button class="btn" data-a="tab" data-v="quests" style="width:100%;margin-top:8px">Voir toutes mes quêtes</button></section>`}
const logLi=e=>`<li><div>${esc(e.why)}<div class="d">${fr(e.date)}</div></div><span class="xp${e.xp<0?" n":e.xp===0?" z":""}">${sg(e.xp)} XP</span></li>`;
/* V4.1 (24/12, demande de Papa) : répliques en second degré, écrites sur les vraies données. Règles : jamais sur le physique, le corps, la nourriture ou l'hygiène de la joueuse, ni sur son intelligence, sa famille ou ses amis ; l'EPS n'est jamais commentée. Une note basse n'est piquée qu'une fois par ouverture. */
const QUIPS={
  sleep:["Zzz… je révise. Les yeux fermés, c'est ma méthode.","Zzz… mode avion. Tu devrais essayer, il paraît que ça existe.","Zzz… si Pronote appelle, je n'habite plus ici."],
  f:["J'ai faim. J'ai commencé à regarder le tapis différemment.","Un onigiri, ou je mange ton cahier. Je commence par les pages vides, j'en ai pour la semaine."],
  p:["Un bain, s'il te plaît. La poussière commence à m'appeler par mon prénom.","Mousse, eau chaude, silence. Ce n'est pas une demande, c'est un programme électoral."],
  e:["Je dors debout. Comme toi en première heure, mais je l'assume.","Batterie à 3 %. Toi, à 3 %, tu paniques. Moi, je m'allonge."],
  j:["Je ne boude pas. Je te note. Sur 20. Coefficient 8.","Tu m'as mis en « vu ». Moi. Dans ma propre chambre."]};
/* réplique suivante : pas deux fois la même tant que le sac n'est pas vide, et jamais deux fois le même sujet de suite */
const SAID=new Set();let lastTheme="",lastLine="";
const pick1=L=>{let o=L.filter(x=>!SAID.has(x));if(!o.length){L.forEach(x=>SAID.delete(x));o=L.filter(x=>x!==lastLine);if(!o.length)o=L}const x=o[Math.floor(Math.random()*o.length)];SAID.add(x);lastLine=x;return x};
function quipThemes(now=new Date()){const sn=k=>k==="es"?"enseignement scientifique":["hlp","ses","emc"].includes(k)?CQ.sname(k):CQ.sname(k).toLowerCase(),P=G.play,R=G.R,F=G.feed||{},c=R.coins||{},T=[],h=now.getHours(),vac=!!R.vacToday,we=[0,6].includes(now.getDay());
  const th=(k,w,l,once)=>{l=l.filter(Boolean);if(once)l=l.filter(x=>!SAID.has(x));if(l.length)T.push({k,w,l})};
  const W=dedupWork(F.work||[]).filter(w=>!w.done&&w.date>=today&&w.date<=CQ.addD(today,3)),ex=W.find(w=>w.kind==="controle"||w.important),dv=W.find(w=>w!==ex&&w.kind!=="controle"&&!w.important);
  if(ex){const s=sn(ex.subj),q=(ex.important?"Grosse épreuve":"Contrôle")+" de "+s,tm=ex.date===CQ.addD(today,1);
    th("controle",4,ex.date===today?[`${q}, c'est aujourd'hui. Respire. Lis la consigne. Relis la consigne. Voilà, tu as déjà de l'avance.`]:tm?[`${q}, demain. « Je regarderai ce soir » : un grand classique de la comédie française.`,`${q}, demain. On révise ensemble ? Je tiens le cahier, tu tiens le coup.`]:
      [`${q} le ${fr(ex.date)}. On ouvre le cahier, ou on mise tout sur la chance ?`,`${q} le ${fr(ex.date)}. Le cahier t'attend. Il a fini par se faire des amis dans ton sac.`])}
  if(dv)th("devoir",3,[`Le devoir de ${sn(dv.subj)} pour le ${fr(dv.date)} ne s'est pas fait tout seul. J'ai surveillé toute la nuit.`,`Devoir de ${sn(dv.subj)} le ${fr(dv.date)}. +5 XP pour vingt minutes. Même moi, je ferais l'effort. Non, je mens.`]);
  /* notes des trois dernières semaines, sans l'EPS */
  const N=(F.grades||[]).filter(g=>g.subj!=="eps"&&g.date&&g.date<=today&&g.date>=CQ.addD(today,-21)&&g.val!=null&&g.val!==""&&!isNaN(+g.val)).sort((a,b)=>a.date<b.date?1:-1),
    n20=g=>g.sur?+g.val/+g.sur*20:+g.val,nb=x=>String(Math.round(x*10)/10).replace(".",","),nt=g=>nb(+g.val)+"/"+(+g.sur||20),bad=N.find(g=>n20(g)<10),top=N.find(g=>n20(g)>=14),abv=N.find(g=>g.cls!=null&&n20(g)>=10&&+g.val>+g.cls),low=N.find(g=>g.cls!=null&&n20(g)>=10&&n20(g)<15&&(+g.cls-+g.val)*20/(+g.sur||20)>=2);
  if(bad){const q=`${nt(bad)} en ${sn(bad.subj)}.`,L=[`${q} On va dire que la copie était en version bêta.`,`${q} On n'en parle pas. Enfin si, mais je voulais avoir l'air classe.`,`${q} Dans tous les films, c'est la scène juste avant que ça s'arrange.`];if(!L.some(x=>SAID.has(x)))th("note-",2,L)}
  if(low)th("classe-",1,[`${nb(n20(low))} en ${sn(low.subj)}, la classe à ${nb(+low.cls*20/(+low.sur||20))}. Tu leur laisses de l'avance. C'est élégant.`],true);
  if(top)th("note+",3,[`${nt(top)} en ${sn(top.subj)}. Arrête, les autres vont croire que c'est facile.`,`${nt(top)} en ${sn(top.subj)}. Je l'ai dit à tout le quartier. Personne n'avait demandé.`]);
  if(abv)th("classe+",2,[`Au-dessus de la classe en ${sn(abv.subj)}. Reste humble. Non, je rigole : sois insupportable.`]);
  if(R.badStep>0)th("compteur",1,[`La prochaine note sous 10 me coûte ${Math.abs(R.nextBad)} XP. Un 12, et le compteur redescend. Je dis ça, je tiens à mon train de vie.`]);
  if(R.events.some(e=>/^Devoir non fait/.test(e.why)&&e.date>=CQ.addD(today,-7)))th("oubli",2,["Un devoir non fait, −3 XP. Laisse-moi deviner : c'est le chien. Quel chien ?"],true);
  if(R.weekXp>0)th("semaine",2,[`${R.weekXp} XP cette semaine. Continue, et je vais devoir te respecter.`]);
  else if(R.weekXp===0)th("semaine",2,["0 XP cette semaine. C'est minimaliste. Très japonais."]);
  else th("semaine",1,[`${R.weekXp} XP cette semaine. On creuse, on creuse. Il y a peut-être du pétrole.`]);
  const qz=(P.quizLog||{})[today];
  if(qz==null)th("quiz",vac?4:2,["Le quiz du jour dure 60 secondes. Tu as déjà mis plus longtemps à choisir une série.","Quiz flash : cinq questions, une minute. Je ne dis pas que tu as peur. Je dis que je l'ai noté."]);
  else if(qz>=5)th("quiz",3,["5 sur 5 au quiz. D'accord. Tu m'énerves."]);
  else if(qz<=2)th("quiz",2,[`${qz} sur 5 au quiz. J'ai répondu au hasard à côté de toi. On ne parlera pas de mon score.`],true);
  else th("quiz",2,[`${qz} sur 5 au quiz. Il en manque${qz===4?" une":""}. Je ne regarde personne, on est deux dans la pièce.`]);
  if(vac)th("vacances",4,["Ton sac de cours n'a pas été ouvert depuis la dernière sonnerie. Quelque chose bouge dedans.","C'est les vacances. Même mes blagues font grasse matinée.","Le toi de la rentrée compte sur le toi d'aujourd'hui. Je préfère ne pas lui dire."]);
  if(h>=23||h<5)th("nuit",6,[`Il est ${h===0?"minuit":h+" h"}. Moi, je suis un jeu, je ne dors pas. C'est quoi, ton excuse ?`,"À cette heure-ci, même Pronote est couché."]);
  else if(!vac&&!we&&h>=5&&h<8)th("matin",4,[`Il est ${h} h. Je te parle, mais on sait tous les deux que personne n'est encore là.`]);
  if(P.stars>=200)th("etoiles",1,[`${P.stars} étoiles en banque. Tu économises pour racheter le lycée ?`]);
  if(c.cap&&c.room===0)th("pieces",2,["Budget du mois terminé. Même tes pièces ont demandé une pause."]);
  th("vie",3,["Ma chambre est mieux rangée que la tienne. Et moi, je n'existe même pas.","Tu parles à une créature dans ton téléphone. Je ne juge pas. Je prends des notes.","Je ne te dis pas de réviser. Je te fixe, c'est tout.","Je crois en toi. C'est dans mon contrat, mais quand même.","Papa pense que tu ne viens que pour les pièces. On ne va pas le détromper.","On vise le prochain badge, ou on continue à faire semblant de réfléchir ?","Je t'attendais. En vrai je dormais, mais c'est l'intention qui compte."]);
  return T}
function speech(){const n=G.play.needs;
  if(G.play.sleepUntil>Date.now())return pick1(QUIPS.sleep);
  const low=["f","p","e","j"].find(k=>n[k]<25);if(low&&lastTheme!==low&&Math.random()<.6){lastTheme=low;return pick1(QUIPS[low])}
  let T=quipThemes().filter(x=>x.k!==lastTheme);const fresh=T.map(x=>Object.assign({},x,{l:x.l.filter(y=>!SAID.has(y))})).filter(x=>x.l.length);if(fresh.length)T=fresh;else SAID.clear();
  let z=Math.random()*T.reduce((a,x)=>a+x.w,0);const x=T.find(y=>(z-=y.w)<0)||T[0];lastTheme=x.k;return pick1(x.l)}
/* dialogue sous la scène (V4.2) : la mascotte, ou son compagnon si `m` est donné */
let budT=0;
function say(t,m){clearTimeout(budT);const b=$("#bub"),w=$("#who");if(!b)return;G.bubble=t;b.textContent=t;w.textContent=m?BUDS[m].name:mName(masc());const k=$("#talk");k.classList.toggle("bud",!!m);k.classList.remove("pop");void k.offsetWidth;k.classList.add("pop");lastSay=performance.now()}
/* une réplique ; si le compagnon est là, il répond une fois sur deux environ, sur le même sujet, ou lance un dialogue à deux */
function chat(){const m=budIn(),B=m&&BUDS[m];if(B&&G.play.sleepUntil<=Date.now()&&Math.random()<.3){const L=B.duo.filter(d=>!SAID.has(d[0])),d=(L.length?L:B.duo)[Math.floor(Math.random()*(L.length||B.duo.length))];SAID.add(d[0]);say(d[0]);reply(d[1],m);return}
  say(speech());const R=B&&B.re[lastTheme];if(R&&G.play.sleepUntil<=Date.now()&&!["f","p","e","j"].includes(lastTheme)&&Math.random()<.6)reply(pick1(R),m)}
function reply(t,m){budT=setTimeout(()=>{if(G.tab==="room"&&budIn()===m)say(t,m)},6000)}

/* boucle de la chambre */
let raf=0,lastSay=0,blinkAt=0;
/* mouvement : inclinaison du téléphone (ou souris), sinon léger balancement ; coupé si « réduire les animations » */
const tilt={x:0,y:0,tx:0,ty:0,at:0};let tiltOn=false;
function tiltInit(){if(tiltOn)return;tiltOn=true;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  addEventListener("deviceorientation",e=>{if(e.gamma==null)return;tilt.tx=Math.max(-1,Math.min(1,e.gamma/22));tilt.ty=Math.max(-1,Math.min(1,((e.beta==null?45:e.beta)-45)/22));tilt.at=performance.now()},{passive:true});
  addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;tilt.tx=e.clientX/innerWidth*2-1;tilt.ty=e.clientY/innerHeight*2-1;tilt.at=performance.now()},{passive:true});
  const step=t=>{requestAnimationFrame(step);const r=$("#mroom");if(!r)return;if(t-tilt.at>2500){tilt.tx=Math.sin(t/2600)*.35;tilt.ty=Math.sin(t/3700)*.2}
    tilt.x+=(tilt.tx-tilt.x)*.07;tilt.y+=(tilt.ty-tilt.y)*.07;r.style.setProperty("--mpx",tilt.x.toFixed(3));r.style.setProperty("--mpy",tilt.y.toFixed(3))};requestAnimationFrame(step)}
function mountRoom(){chat();const c=$("#roomc"),mi=$("#mimg");if($("#mroom"))tiltInit();
  if(mi)mi.addEventListener("click",()=>{mi.classList.remove("joy");void mi.offsetWidth;mi.classList.add("joy");act("hug")});
  if(c)c.addEventListener("click",e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*160,y=(e.clientY-r.top)/r.height*120;if(Math.abs(x-80)<18&&y>50&&y<96)act("hug")})}
function loop(){cancelAnimationFrame(raf);let last=0;const f=t=>{raf=requestAnimationFrame(f);if(t-last<83)return;last=t;if(G.tab!=="room")return;if(t-lastSay>12000&&$("#bub"))chat();const c=$("#roomc");if(!c)return;
  if(t>blinkAt){blinkAt=t+2500+Math.random()*2500}const blink=blinkAt-t>2400;
  G.hearts=G.hearts.filter(h=>(h.y-=0.8)>h.end);G.bubbles=G.bubbles.filter(b=>(b.y-=0.6)>b.end);
  const m=mood();ART.room(c,{t,placed:G.play.placed,pet:G.play.pet,acc:G.play.acc,stage:G.R.rank.stage,mood:m==="sleep"?"happy":m,sleep:m==="sleep",blink,bob:Math.floor(t/500)%2===0,hearts:G.hearts,bubbles:G.bubbles,food:G.foodUntil>Date.now(),sparkle:G.sparkleUntil>Date.now(),night:new Date().getHours()>=19||new Date().getHours()<6});};raf=requestAnimationFrame(f)}

function act(a){const P=G.play,n=P.needs;decay();
  if(G.owner&&!G.sandbox&&a!=="hug"){toast("Mode Papa : active l'essai dans l'onglet Papa pour jouer.");return}
  if(a==="feed"){const free=P.feedDay!==today;if(!free&&P.stars<2){toast("Il faut 2 étoiles. La salle de jeux en rapporte !");return}if(free)P.feedDay=today;else P.stars-=2;n.f=cl(n.f+35);n.j=cl(n.j+5);G.foodUntil=Date.now()+1500;say(pick1(["Enfin. J'allais commander avec le compte de Papa.","Itadakimasu ! Service impeccable. Je mettrai un avis.","Merci. Je retire ce que j'ai dit. Une partie."]))}
  if(a==="hug"){n.j=cl(n.j+12);for(let i=0;i<5;i++)G.hearts.push({x:68+Math.random()*24,y:60+Math.random()*8,end:20+Math.random()*20});say(pick1(["Oui, bon, ça va. Encore.","Devant tout le monde ? Bon, d'accord.","Un câlin, et on dit que le devoir est fait ? J'aurai essayé.","Attention, je m'attache. Après, il faudra venir tous les jours.","♡ Tu n'as rien vu."]))}
  if(a==="bath"){n.p=cl(n.p+45);n.e=cl(n.e-3);for(let i=0;i<10;i++)G.bubbles.push({x:60+Math.random()*40,y:80+Math.random()*12,end:30+Math.random()*30});say(pick1(["Tout propre. Ton bureau attend toujours son tour.","Je brille. C'est gênant pour les autres."]))}
  if(a==="sleep"){if(P.sleepUntil>Date.now()){P.sleepUntil=0;say(pick1(["Je ne dormais pas. Je réfléchissais très fort.","Ohayō. Cinq minutes de plus, c'était trop demander ?"]))}else{P.sleepUntil=Date.now()+20*60*1000;n.e=cl(n.e+15);say(pick1(["Bonne nuit. Toi aussi, un jour, tu poseras ce téléphone.","Je m'éteins. Réveille-moi quand tu veux, je ferai semblant d'avoir bien dormi."]))}}
  G.sparkleUntil=Date.now()+1200;save();updNeeds();const s=$("#starn");if(s)s.textContent=P.stars}
function updNeeds(){document.querySelectorAll(".need").forEach((el,i)=>{const k="fjep"[i],v=G.play.needs[k];el.querySelector("i").style.width=v+"%";el.classList.toggle("low",v<25)});const f=document.querySelector('[data-a="feed"] .small');if(f)f.textContent=G.play.feedDay!==today?"offert":"2 ⭐"}

/* --- Quêtes --- */
function dedupWork(W){const s=new Set(),o=[];W.slice().sort((a,b)=>a.date<b.date?-1:1).forEach(w=>{const k=w.date+"|"+w.subj+"|"+String(w.text||"").toLowerCase().replace(/https?:\S+/g,"").replace(/[^a-zà-ÿ0-9]+/g," ").trim().slice(0,38);if(!s.has(k)){s.add(k);o.push(w)}});return o}
function vQuests(){const R=G.R,F=G.feed||{},up=dedupWork(F.work||[]).filter(w=>w.date>=today).slice(0,12);
  const bad=R.badStep>0?`<div class="info">Droit à l'erreur utilisé. La prochaine note sous 10 coûtera <b>${R.nextBad} XP</b>. Chaque note de 12 ou plus fait redescendre le compteur d'un cran, et il repart à zéro au trimestre suivant.</div>`
    :`<div class="info ok">Droit à l'erreur disponible : une note sous 10 coûterait <b>${R.nextBad} XP</b>, puis le malus augmente si ça se répète.</div>`;
  const lifeQ=G.quests.filter(q=>!q.doneAt).sort((a,b)=>(a.due||"9")<(b.due||"9")?-1:1),doneQ=G.quests.filter(q=>q.doneAt);
  const weeks={};R.events.filter(e=>e.xp||e.type==="note").slice().reverse().slice(0,60).forEach(e=>{const w=CQ.monday(e.date);(weeks[w]=weeks[w]||[]).push(e)});
  const exs=up.filter(w=>CQ.isExam(w)),dvs=up.filter(w=>!CQ.isExam(w));
  return`${defiCard()}${bad}
  ${exs.length?`<section class="card"><h2>Échéances</h2><p class="small muted" style="margin-top:-4px">Les épreuves à venir. Rien à cocher : elles comptent d'office le jour J (+30 XP).</p>${exs.map(w=>{const n=Math.round((new Date(w.date)-new Date(today))/864e5),d=w.date.split("-");return`<div class="quest ech"><span class="ech-d" aria-hidden="true"><b>${+d[2]}</b>${["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."][+d[1]-1]}</span><div><b>${esc(String(w.text||"").replace(/https?:\S+/g,"").slice(0,80))}</b><div class="small"><span class="st no">${n<=0?"Aujourd'hui":n===1?"Demain":"Dans "+n+" jours"}</span></div></div><span class="xp">+30</span></div>`}).join("")}</section>`:""}
  <section class="card"><h2>Devoirs à cocher</h2>${dvs.length?dvs.map(w=>{const imp=w.important||/bac blanc|examen|[ée]preuve/i.test(w.text||"");return`<div class="quest"><span class="qbox${w.done?" on":""}" role="img" aria-label="${w.done?"fait":"à faire"}"></span><div><b>${esc(CQ.sname(w.subj))}</b> · ${fr(w.date)}${imp?' <span class="st no">Important</span>':""}<div class="small muted">${esc(String(w.text||"").replace(/https?:\S+/g,"").slice(0,110))}</div></div><span class="xp">+${imp?10:5}</span></div>`}).join(""):`<p class="empty">Aucun devoir à venir dans Pronote.</p>`}
  <p class="small muted" style="margin:8px 0 0">Coche tes devoirs dans Pronote : la synchro du matin te donne l'XP. Un devoir oublié coûte 3 XP.</p></section>
  <section class="card"><h2>Objectifs de vie</h2>${lifeQ.length?lifeQ.map(q=>{const cl=claimOf(q);return`<div class="quest"><span class="qbox${cl?" on":""}"></span><div><b>${esc(q.title)}</b>${q.due?`<div class="small muted">avant le ${fr(q.due)}</div>`:""}${cl?`<div class="small"><span class="st">En attente de Papa</span></div>`:""}</div>${cl?`<span class="xp z">+${q.xp}</span>`:`<button class="btn mint" data-a="claim" data-v="${esc(q.id)}">+${q.xp} XP</button>`}</div>`}).join(""):`<p class="empty">Papa n'a pas encore ajouté d'objectif.</p>`}
  ${doneQ.length?`<p class="small muted">Réussis : ${doneQ.map(q=>esc(q.title)).join(" · ")}</p>`:""}</section>
  <section class="card"><h2>Journal d'XP</h2>${Object.keys(weeks).length?Object.entries(weeks).map(([w,ev])=>`<div class="week"><span>Semaine du ${fr(w)}</span><b>${sg(ev.reduce((a,e)=>a+e.xp,0))} XP</b></div><ul class="log">${ev.map(logLi).join("")}</ul>`).join(""):`<p class="empty">Ton journal se remplira avec tes premières notes et tes devoirs.</p>`}</section>`}

/* --- Badges --- */
function vBadges(){const B=G.R.badges,n=B.filter(b=>b.got).length;
  const bb=b=>`<button class="badge${b.got?" on":""}" data-a="badge" data-v="${b.id}"><canvas width="32" height="32" data-badge="${b.id}" data-on="${b.got?1:0}" aria-hidden="true"></canvas><b>${esc(b.name)}</b><span>${b.got?"Obtenu"+(G.play.badgesAt[b.id]?" le "+fr(G.play.badgesAt[b.id]):""):esc(b.how)}</span></button>`;
  const mi=B.filter(b=>b.mini),bg=B.filter(b=>!b.mini);
  return`<section class="card"><h2>Premiers pas · ${mi.filter(b=>b.got).length} / ${mi.length}</h2><p class="small muted" style="margin-top:-4px">Des badges à portée de main : 10 étoiles chacun.</p><div class="bgrid">${mi.map(bb).join("")}</div></section>
  <section class="card"><h2>Grands badges · ${bg.filter(b=>b.got).length} / ${bg.length}</h2><p class="small muted" style="margin-top:-4px">Chaque grand badge rapporte 20 étoiles, et 20 points à Papa dans son jeu.</p>
  <div class="bgrid">${bg.map(b=>`<button class="badge${b.got?" on":""}" data-a="badge" data-v="${b.id}"><canvas width="32" height="32" data-badge="${b.id}" data-on="${b.got?1:0}" aria-hidden="true"></canvas><b>${esc(b.name)}</b><span>${b.got?"Obtenu"+(G.play.badgesAt[b.id]?" le "+fr(G.play.badgesAt[b.id]):""):esc(b.how)}</span></button>`).join("")}</div></section>`}

/* --- Boutique (vraies récompenses) --- */
function tooMuch(cost){const c=G.R.coins,JC=jarCalc(),m=cost-JC.free;if(m>0&&cost<=c.purse)return"Ces pièces sont rangées dans tes bocaux.";return m>0?`Il te manque ${m} pièce${m>1?"s":""}. Continue comme ça !`:cost>c.cap?`La limite est de ${c.cap} pièces par mois.`:`Limite du mois : encore ${c.room} pièce${c.room>1?"s":""} à dépenser. Ça repart à ${c.cap} le 1er ${MOIS[+c.unlockAt.slice(5,7)-1]}.`}
function vShop(){if(G.shopTab==="jars")return jarSeg()+vJars();const R=G.R,c=R.coins,cfg=G.cfg,mine2=G.picks,JC=jarCalc(),can=JC.now;
  const mon=c.month;
  return jarSeg()+`<section class="card"><h2>Mes pièces</h2><div class="row"><span class="chip" style="font-size:1.1rem">${ic("coin",22)}<b>${can}</b></span><span class="small muted grow">Pièces à dépenser maintenant${JC.inJars?`, sans compter les ${JC.inJars} rangées dans tes bocaux`:""}. 1 pièce = 1 €. 10 XP gagnés = 1 pièce, jusqu'à ${cfg.budget} pièces par mois. Gagnées ce mois-ci : ${mon} / ${cfg.budget}.</span></div>
  <div class="spend"><p><span>Dépensé ce mois-ci</span><b>${c.spentM} / ${c.cap}</b></p><div class="xpbar" aria-hidden="true"><i style="width:${Math.min(100,Math.round(c.spentM/Math.max(1,c.cap)*100))}%${c.spentM?"":";border:0"}"></i></div>${c.purse>c.room?`<p class="small" style="margin:6px 0 0">Tu as ${c.purse} pièces en tout. Avec la limite de ${c.cap} par mois, ${c.room?`tu peux encore en dépenser ${c.room}`:"tu ne peux plus en dépenser"} en ${MOIS[+today.slice(5,7)-1]}.</p>`:""}</div>
  <div class="lockbox jar">${ic("jar",40)}<div><b>${c.jar?`${c.jar} pièce${c.jar>1?"s":""} dans ta tirelire`:"Ta tirelire est vide"}</b><span class="small">${c.jar?`Tes économies des mois passés, à dépenser quand tu veux.${c.pocket?` Tes ${c.pocket>1?c.pocket+" pièces":"pièces"} de ce mois-ci partent en premier.`:""}`:`Les pièces que tu ne dépenses pas ce mois-ci y tomberont le 1er ${MOIS[+c.unlockAt.slice(5,7)-1]}.`}</span></div></div>
  ${!c.lockOn?`<div class="lockbox"><b>🔒 Nouveau dès le 1er ${MOIS[+c.lockFrom.slice(5,7)-1]} : le coffre</b><span class="small">La moitié des pièces gagnées chaque mois se dépensera tout de suite, l'autre moitié sortira du coffre le 1er du mois suivant. Tes pièces d'aujourd'hui restent toutes à toi.</span></div>`:""}${c.locked?`<div class="lockbox"><b>🔒 ${c.locked} pièce${c.locked>1?"s":""} en coffre</b><span class="small">Une partie des pièces de ${MOIS[+c.unlockAt.slice(5,7)-2<0?11:+c.unlockAt.slice(5,7)-2]} est déjà à toi. Le reste passe dans ta tirelire le <b>1er ${MOIS[+c.unlockAt.slice(5,7)-1]}</b>. Si une mauvaise note tombe d'ici là, c'est le coffre qui paie en premier.</span></div>`:""}
  ${c.spent?`<p class="small muted" style="margin:8px 0 0">Déjà réservées ou offertes : ${c.spent} pièces.</p>`:""}</section>
  <section class="card"><h2>Choisis ta récompense</h2><form id="pickf"><div class="pgrid" role="radiogroup" aria-label="Récompenses">${[...new Set(cfg.rewards.map(r=>r.cat||"Récompenses"))].map(cat=>`<h3 class="pcat">${esc(cat)}${cat==="Privilèges"?` <span class="small muted">· gratuits pour Papa, quelques pièces pour toi</span>`:""}</h3>`+cfg.rewards.filter(r=>(r.cat||"Récompenses")===cat).map(r=>{const lock=r.cost>can,cap=r.cost<=JC.free;return`<label class="pick${lock?" lock":""}"><input type="radio" name="rw" value="${esc(r.id)}"><span class="em" aria-hidden="true">${r.em||"🎁"}</span><span class="t">${esc(r.title)}</span><span class="c">${ic("coin")}${r.cost}</span>${lock?`<span class="enc">${cap?"limite du mois":"encore "+(r.cost-JC.free)}</span>`:""}</label>`}).join("")).join("")}
</div>
  <label class="f" for="note">Précise ton choix <span class="muted">(facultatif)</span></label><textarea id="note" maxlength="300" placeholder="Ex. : le tome 5 de mon manga, ou le ciné avec une amie samedi"></textarea>
  <button class="btn pink" type="submit" data-a="pick" style="width:100%;margin-top:12px">Envoyer ma demande à Papa</button></form></section>
  <section class="card"><h2>💭 Proposer une idée</h2><p class="small muted" style="margin-top:-4px">Pas dans la liste ? Écris ton idée et le prix que tu proposes. Papa dit oui, non, ou en discute avec toi.</p><form id="idf">
  <label class="f" for="idT">Ton idée</label><input id="idT" type="text" maxlength="80" required placeholder="Ex. : une amie vient samedi">
  <div class="row2"><div><label class="f" for="idC">Prix en pièces</label><input id="idC" type="number" min="0" max="${c.cap}" inputmode="numeric" required placeholder="0 = gratuit"></div>
  <div><label class="f" for="idD">Date <span class="muted">(facultatif)</span></label><input id="idD" type="date" min="${today}"></div></div>
  <label class="f" for="idM">Un mot pour Papa <span class="muted">(facultatif · reste <span id="idN">100</span>)</span></label><textarea id="idM" maxlength="100" rows="2" placeholder="Pourquoi ça te ferait plaisir"></textarea>
  <button class="btn lav" type="submit" style="width:100%;margin-top:12px">Proposer à Papa</button></form></section>
  <section class="card"><h2>Mes demandes</h2>${mine2.length?`<ul class="log">${mine2.map(p=>`<li><div>${esc(p.title)}${p.when?` <span class="small muted">· pour le ${fr(p.when)}</span>`:""}${p.note?`<div class="d">« ${esc(p.note)} »</div>`:""}<div class="d">${p.at?fr(p.at.slice(0,10)):""}${p.reply?" · Papa : « "+esc(p.reply)+" »":""}</div></div><span class="st ${p.status==="offerte"?"ok":p.status==="refusée"&&!p.refund?"no":""}">${p.refund?"remboursée":esc(p.status)} · ${+p.cost||0}</span></li>`).join("")}</ul>`:`<p class="empty">Aucune demande pour l'instant.</p>`}</section>`}

/* --- Bazar (étoiles) --- */
const CROP={wallL:[3,12,40],sill:[32,18,36],shelf:[118,34,42],floorL:[0,56,36],floorR:[104,62,52],rug:[48,78,64],ceil:[50,0,60],theme:[0,0,160]};
let bzCat="deco",bzRoom=null;
const bzWhere=()=>bzRoom&&(bzRoom==="classic"||(G.play.rooms||{})[bzRoom])?bzRoom:masc();
const bzTabs=()=>{const L=roomIds();return L.length?`<div class="seg rooms" role="group" aria-label="Chambre à meubler">${["classic"].concat(L).map(id=>`<button data-a="bzroom" data-v="${id}" aria-pressed="${bzWhere()===id}">${esc(mName(id))}</button>`).join("")}</div>`:""};
function budCard(m){const B=BUDS[m];if(!B)return"";const b=budOf(m),st=b?budStage(b):0,n=b?budDays(b):0,tk=budTokens(),goal=st<3?BUD_DAYS[st||1]:0;
  return`<h3 class="bz-h">🐾 Son compagnon</h3><div class="budc${b?" on":""}"><div class="buds3">${[1,2,3].map(k=>`<div class="${b&&k<=st?"got":"no"}${k===st?" cur":""}"><img alt="" src="buds/${m}-${k}.webp" style="height:${Math.round(B.h[k-1]/B.h[2]*100)}%"><span class="small">${b&&k<=st||k===1?esc(B.stages[k-1]):BUD_DAYS[k-1]+" jours"}</span></div>`).join("")}</div>
  <b class="budn">${esc(B.name)}</b><span class="small">${esc(B.kind)}</span>${b?(goal?`<div class="xpbar"><i style="width:${Math.min(100,Math.round(n/goal*100))}%"></i><span>${n} / ${goal} jours ensemble</span></div>`:`<span class="small"><b>Dernier stade atteint</b></span>`)+`<button class="btn ${b.on?"mint":""}" data-a="equip" data-v="bud:${m}">${b.on?"Dans la chambre":"Le faire venir"}</button>`
   :`${tk?`<button class="btn mint" data-a="buy" data-v="budfree:${m}">Adopter grâce à ton exploit</button>`:""}<button class="btn gold" data-a="buy" data-v="bud:${m}" ${G.play.stars<BUD_COST?"disabled":""}>${ic("star")} ${BUD_COST}</button><p class="small" style="margin:0">Gratuit avec une note au-dessus de 15, une mention au bulletin ou au bac blanc. Un exploit offre un compagnon.</p>`}</div>`}
function vBazarRoom(m){const P=G.play,r=P.rooms[m],[a,b]=roomCount(m);
  const card=i=>{const own=r.own.includes(i.id),on=r.on.includes(i.id),k="room:"+m+"/"+i.id,o=i.win?winNow(i.win,r.at):{p:0,n:1};return`<div class="item${on?" on":""}${i.win&&!own?" win":""}">${thumb(m,i)}<b>${esc(i.name)}</b>${own?`<button class="btn ${on?"mint":""}" data-a="equip" data-v="${k}">${on?"En place":"Placer"}</button>`:i.win?`<span class="small">${esc(o.t)}</span>${o.s?`<span class="small muted">${esc(o.s)}</span>`:""}<div class="xpbar"><i style="width:${Math.round(o.p/o.n*100)}%${o.p?"":";border:0"}"></i><span>${o.p} / ${o.n}</span></div>`:`<button class="btn gold" data-a="buy" data-v="${k}" ${P.stars<i.cost?"disabled":""}>${ic("star")} ${i.cost}</button>`}</div>`};
  return`<section class="card"><h2>Le bazar</h2>${bzTabs()}<div class="xpbar"><i style="width:${Math.round(a/b*100)}%${a?"":";border:0"}"></i><span>${esc(mName(m))} · ${a} / ${b}</span></div>
  ${budCard(m)}<h3 class="bz-h">👑 Pièces maîtresses</h3><p class="small muted" style="margin:0 0 8px">Elles ne s'achètent pas. Le compteur part du jour où tu as ouvert cette chambre.</p><div class="igrid big">${ROOMS[m].filter(i=>i.win).map(card).join("")}</div>
  <h3 class="bz-h">Meubles et déco</h3><p class="small muted" style="margin:0 0 8px">On paie en étoiles, jamais en pièces.</p><div class="igrid big">${ROOMS[m].filter(i=>!i.win).sort((x,y)=>x.cost-y.cost).map(card).join("")}</div></section>`}
function vBazar(){if(bzWhere()!=="classic")return vBazarRoom(bzWhere());const P=G.play,cats=[["deco","Décor"],["theme","Murs"],["pets","Compagnons"],["acc","Accessoires"]];let items=[];
  if(bzCat==="deco")items=Object.entries(ART.ITEMS).filter(([,i])=>i.slot!=="theme").map(([id,i])=>({id,kind:"item",name:i.name,cost:i.cost,own:P.owned.includes(id),on:P.placed[i.slot]===id}));
  if(bzCat==="theme")items=Object.entries(ART.ITEMS).filter(([,i])=>i.slot==="theme").map(([id,i])=>({id,kind:"item",name:i.name,cost:i.cost,own:P.owned.includes(id),on:P.placed.theme===id}));
  if(bzCat==="pets")items=Object.entries(ART.PETS).map(([id,p])=>({id,kind:"pet",name:p.name,cost:ART.PET_COST[id]||0,rare:ART.PET_RARE[id],lock:!!ART.PET_RARE[id]&&!(G.R.unlock||{})[id],nw:NEWPETS.has(id),own:P.pets.includes(id),on:P.pet===id}));
  if(bzCat==="acc")items=Object.entries(ART.ACC).map(([id,a])=>({id,kind:"acc",name:a.name,cost:a.cost,own:P.accs.includes(id),on:P.acc===id}));
  return`<section class="card"><h2>Le bazar</h2><p class="small muted" style="margin-top:-4px">Ici on paie en étoiles, pas en pièces : rien ne touche aux vraies récompenses. Étoiles : connexion du jour, badges, niveaux, mini-jeu.</p>
  ${bzTabs()}<div class="seg" role="group" aria-label="Rayons">${cats.map(([k,l])=>`<button data-a="bzcat" data-v="${k}" aria-pressed="${bzCat===k}">${l}</button>`).join("")}</div>
  <div class="igrid">${items.map(it=>`<div class="item${it.on?" on":""}${it.lock?" lock":""}"><canvas class="prev" width="80" height="60" data-prev="${it.kind}:${it.id}" aria-hidden="true"></canvas>${it.nw&&!it.own?'<span class="nw-badge">Nouveau</span>':""}<b>${esc(it.name)}</b>${it.rare&&!it.own?`<span class="small ${it.lock?"muted":""}">${it.lock?"🔒 ":"✨ "}${esc(it.rare)}</span>`:""}${it.own?`<button class="btn ${it.on?"mint":""}" data-a="equip" data-v="${it.kind}:${it.id}">${it.on?"En place":"Placer"}</button>`:it.rare?`<button class="btn ${it.lock?"":"mint"}" data-a="buy" data-v="${it.kind}:${it.id}" ${it.lock?"disabled":""}>${it.lock?"Rare":"Adopter"}</button>`:`<button class="btn gold" data-a="buy" data-v="${it.kind}:${it.id}" ${P.stars<it.cost?"disabled":""}>${ic("star")} ${it.cost}</button>`}</div>`).join("")}</div></section>`}
function paintItems(){document.querySelectorAll("canvas[data-prev]").forEach(c=>{const[kind,id]=c.dataset.prev.split(":"),x=c.getContext("2d");ART.use(x);x.clearRect(0,0,80,60);
  if(kind==="item"){const it=ART.ITEMS[id],off=document.createElement("canvas");off.width=160;off.height=120;const pl={theme:G.play.placed.theme};if(it.slot==="theme")pl.theme=id;else pl[it.slot]=id;
    ART.room(off,{t:900,placed:pl,stage:"bébé",mood:"happy",hide:true});const[cx,cy,w]=CROP[it.slot],s=off.width/160;x.drawImage(off,cx*s,cy*s,w*s,w*.75*s,0,0,80,60)}
  else{ART.R(0,0,80,60,K.cream);if(kind==="pet")ART.pic(ART.svgPet(id),13,3,54,54);else ART.tanuki(40,10,{size:52,stage:"bébé",mood:"happy",acc:id})}})}
let GM=null;
/* --- Salle de jeux (V3.2) : 5 mini-jeux, étoiles seulement, jamais d'XP ni de pièces ---
   Plafonds par jour : 30 étoiles pour les jeux d'adresse réunis (onigiris, taiko, memory, sauteur), 100 pour le quiz (décision de Papa du 11/12). */
const ARC_CAP=30,QUIZ_CAP=100;
const GAMES=[
 {id:"onigiri",name:"Attrape les onigiris",sub:"Adresse · 30 s",bg:"#d9f0fa"},
 {id:"taiko",name:"Taiko du tanuki",sub:"Rythme · 30 s",bg:"#fde3ea",nw:1},
 {id:"memory",name:"Memory kawaii",sub:"Mémoire · 8 paires",bg:"#efe9fb",nw:1},
 {id:"saut",name:"Tanuki sauteur",sub:"Réflexes · sans fin",bg:"#e2f6e9",nw:1},
 {id:"quiz",name:"Quiz flash",sub:"Révisions · 60 s",bg:"#fff1c6",nw:1,wide:1}];
const GIC={
 onigiri:`<path d="M40 14c8 0 22 22 20 28-1 4-39 4-40 0-2-6 12-28 20-28z" fill="#fff" stroke="#2f2326" stroke-width="3" stroke-linejoin="round"/><rect x="29" y="33" width="22" height="11" rx="2" fill="#2f2326"/><circle cx="35" cy="27" r="1.8" fill="#2f2326"/><circle cx="45" cy="27" r="1.8" fill="#2f2326"/><path d="M38 30q2 2 4 0" stroke="#2f2326" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="31" cy="30" rx="2.6" ry="1.6" fill="#f7a7b8"/><ellipse cx="49" cy="30" rx="2.6" ry="1.6" fill="#f7a7b8"/>`,
 taiko:`<rect x="18" y="22" width="44" height="26" rx="6" fill="#e8667a" stroke="#2f2326" stroke-width="3"/><ellipse cx="40" cy="22" rx="22" ry="7" fill="#fff8ee" stroke="#2f2326" stroke-width="3"/><path d="M24 30v14M56 30v14" stroke="#2f2326" stroke-width="2"/><circle cx="40" cy="22" r="3.5" fill="#ef7f9c"/><path d="M54 6l-8 13M66 9l-12 11" stroke="#c9a06f" stroke-width="4" stroke-linecap="round"/><circle cx="46" cy="19" r="2.6" fill="#2f2326"/><circle cx="54" cy="20" r="2.6" fill="#2f2326"/>`,
 memory:`<rect x="12" y="12" width="24" height="32" rx="5" fill="#c9b5f0" stroke="#2f2326" stroke-width="3" transform="rotate(-8 24 28)"/><rect x="40" y="10" width="24" height="32" rx="5" fill="#fff" stroke="#2f2326" stroke-width="3" transform="rotate(7 52 26)"/><path d="M47 25c2-4 7-4 8 0 1-4 6-4 7 0 0 4-7 9-7 9s-8-5-8-9z" fill="#ef7f9c" stroke="#2f2326" stroke-width="2" transform="rotate(7 52 26) translate(-3 -1)"/><text x="24" y="33" font-family="Fredoka,sans-serif" font-weight="700" font-size="15" text-anchor="middle" fill="#2f2326" transform="rotate(-8 24 28)">?</text>`,
 saut:`<path d="M6 50h68" stroke="#5fb784" stroke-width="4" stroke-linecap="round"/><rect x="54" y="36" width="9" height="14" rx="2" fill="#e8c79d" stroke="#2f2326" stroke-width="2.5"/><path d="M58 36c0-6 6-9 8-8" stroke="#5fb784" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="28" cy="24" rx="12" ry="11" fill="#efd3b2" stroke="#2f2326" stroke-width="3"/><path d="M19 22q9-6 18 0v4q-9-4-18 0z" fill="#c99a74"/><circle cx="24" cy="24" r="1.8" fill="#2f2326"/><circle cx="32" cy="24" r="1.8" fill="#2f2326"/><path d="M14 40q6 5 14 2" stroke="#2f2326" stroke-width="2" fill="none" stroke-dasharray="2 3" stroke-linecap="round"/>`,
 quiz:`<path d="M16 12h48a6 6 0 016 6v20a6 6 0 01-6 6H34l-10 8v-8h-8a6 6 0 01-6-6V18a6 6 0 016-6z" fill="#fff" stroke="#2f2326" stroke-width="3" stroke-linejoin="round"/><text x="40" y="36" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" text-anchor="middle" fill="#ef7f9c">?!</text>`};
const gicon=id=>`<svg class="arc-ic" viewBox="0 0 80 56" aria-hidden="true">${GIC[id]}</svg>`;
function arcDay(){const P=G.play;if(!P.mini||P.mini.date!==today)P.mini={date:today,stars:0};return P.mini}
function quizDay(){const P=G.play,q=P.quiz||{days:[]};if(q.date!==today)P.quiz={date:today,stars:0,done:[],bonus:false,days:q.days||[]};return P.quiz}
function award(kind,n){const st=kind==="quiz"?quizDay():arcDay(),cap=kind==="quiz"?QUIZ_CAP:ARC_CAP,won=Math.max(0,Math.min(cap-st.stars,Math.floor(n)));st.stars+=won;G.play.stars+=won;const sn=$("#starn");if(sn)sn.textContent=G.play.stars;return won}
function best(id,s,low){const B=G.play.best=G.play.best||{};const rec=B[id]==null||(low?s<B[id]:s>B[id]);if(rec)B[id]=s;return rec&&s>0}
function stopGame(){G.over=null;if(GM&&GM.stop)GM.stop();GM=null;G.gameOn=false}
function vGame(){const P=G.play,a=arcDay(),q=quizDay(),sub=G.sub||"hub";
  if(sub==="hub"){const B=P.best||{};return`<section class="card"><h2>Salle de jeux</h2><p class="small muted" style="margin-top:-4px">Les jeux rapportent des étoiles pour le Bazar, jamais d'XP ni de pièces.</p>
  <div class="arc-meter"><div><span class="small">Jeux d'adresse</span><div class="xpbar"><i style="width:${a.stars/ARC_CAP*100}%"></i><span>${a.stars} / ${ARC_CAP} ⭐</span></div></div><div><span class="small">Quiz flash</span><div class="xpbar q"><i style="width:${q.stars/QUIZ_CAP*100}%"></i><span>${q.stars} / ${QUIZ_CAP} ⭐</span></div></div></div></section>
  <div class="arc-grid">${GAMES.map(g=>`<button class="arc-card${g.wide?" wide":""}" data-a="play" data-v="${g.id}" style="--bg:${g.bg}">${g.nw&&(P.seenNew||{})["g_"+g.id]!==MARKV?'<span class="nw-badge">Nouveau</span>':""}${gicon(g.id)}<b>${g.name}</b><span class="small">${g.sub}</span>${B[g.id]!=null?`<span class="small muted">Record : ${B[g.id]}${g.id==="memory"?" coups":""}</span>`:""}</button>`).join("")}</div>`}
  const g=GAMES.find(x=>x.id===sub),left=sub==="quiz"?QUIZ_CAP-q.stars:ARC_CAP-a.stars;
  return`<button class="btn back" data-a="arc">← Salle de jeux</button><section class="card"><h2>${g.name}</h2>${({onigiri:vOni,taiko:vTaiko,memory:vMem,saut:vSaut,quiz:vQuiz})[sub](left)}</section>`}
function mountGame(){const s=G.sub||"hub";if(s==="onigiri")mountOni();if(s==="taiko")mountTaiko();if(s==="saut")mountSaut()}
function overHTML(title,lines,won,left,again){return`<div><p><b>${title}</b></p>${lines.map(l=>`<p class="small">${l}</p>`).join("")}<p class="row" style="justify-content:center">${won?ic("star")+" +"+won+" étoiles":left>0?"Pas d'étoile cette fois, retente !":"Plafond d'étoiles du jour atteint"}</p><button class="btn pink" data-a="${again}">Rejouer</button></div>`}
function endFx(won){decay();G.play.needs.j=cl(G.play.needs.j+20);G.play.needs.e=cl(G.play.needs.e-8);save();if(won)confetti(.6)}
const startOverlay=(left,cap,act)=>G.over&&G.over.sub===(G.sub||"")?`<div class="gover" id="gover">${G.over.html}</div>`:`<div class="gover" id="gover"><div><p><b>Prête ?</b></p><p class="small">Étoiles encore gagnables aujourd'hui : ${left} / ${cap}</p><button class="btn pink" data-a="${act}">Jouer</button></div></div>`;
const guard=()=>{G.over=null;if(G.owner&&!G.sandbox){toast("Mode Papa : active l'essai pour jouer.");return false}return true};

/* 1 · Attrape les onigiris */
function vOni(left){return`<p class="small muted" style="margin-top:-4px">30 secondes. Onigiri +1, fleur +2, étoile +3, nuage d'orage −3. Déplace ${esc(tName())} au doigt ou avec les flèches. 1 étoile tous les 4 points.</p>
  <div class="game" id="gamew"><canvas id="gamec" width="160" height="120"></canvas><div class="ghud"><span id="gsc">0</span><span id="gti">30</span></div>${startOverlay(left,ARC_CAP,"gstart")}</div>`}
function mountOni(){const c=$("#gamec"),x=c.getContext("2d");ART.use(x);drawOni(x,{px:80,items:[],t:0});
  const w=$("#gamew");const mv=e=>{if(!GM||GM.id!=="onigiri")return;const r=c.getBoundingClientRect();GM.tx=Math.max(10,Math.min(150,(e.clientX-r.left)/r.width*160))};
  w.addEventListener("pointerdown",mv);w.addEventListener("pointermove",mv)}
function drawOni(x,g){ART.use(x);ART.R(0,0,160,120,"#bfe6ff");ART.D(30,20,10,4,K.white);ART.D(120,30,12,4,K.white);ART.R(0,104,160,16,K.leaf);ART.R(0,104,160,2,K.leaf2);
  if(g.flash>0)ART.R(0,0,160,120,"rgba(61,47,91,.25)");g.items.forEach(i=>ART.drop(null,i.k,Math.round(i.x),Math.round(i.y)));ART.tanuki(Math.round(g.px),80,{stage:G.R.rank.stage,mood:g.hit>0?"cheer":"happy",t:g.t,acc:G.play.acc})}
function gameStart(){if(!guard())return;
  const c=$("#gamec"),x=c.getContext("2d");$("#gover").hidden=true;G.gameOn=true;GM={id:"onigiri",px:80,tx:80,items:[],score:0,t:0,next:0,end:30000,flash:0,hit:0};let last=performance.now();
  const key=e=>{if(!GM)return;if(e.key==="ArrowLeft")GM.tx=Math.max(10,GM.px-24);if(e.key==="ArrowRight")GM.tx=Math.min(150,GM.px+24)};addEventListener("keydown",key);GM.stop=()=>removeEventListener("keydown",key);
  const f=t=>{if(!GM||GM.id!=="onigiri")return;const dt=Math.min(50,t-last);last=t;GM.t+=dt;GM.px+=(GM.tx-GM.px)*Math.min(1,dt/80);
    if(GM.t>GM.next){const r=Math.random(),k=r<.55?"onigiri":r<.72?"sakura":r<.84?"star":"storm";GM.items.push({k,x:8+Math.random()*144,y:-6,v:28+GM.t/1000*1.6+Math.random()*14});GM.next=GM.t+380+Math.random()*420-GM.t/120}
    GM.items.forEach(i=>i.y+=i.v*dt/1000);
    GM.items=GM.items.filter(i=>{if(i.y>78&&i.y<96&&Math.abs(i.x-GM.px)<13){const p={onigiri:1,sakura:2,star:3,storm:-3}[i.k];GM.score=Math.max(0,GM.score+p);if(p<0)GM.flash=300;else GM.hit=250;return false}return i.y<112});
    GM.flash-=dt;GM.hit-=dt;drawOni(x,GM);$("#gsc").textContent=GM.score;$("#gti").textContent=Math.ceil((GM.end-GM.t)/1000);
    if(GM.t>=GM.end){const s=GM.score;stopGame();const won=award("arc",s/4),rec=best("onigiri",s);const o=$("#gover");o.hidden=false;o.innerHTML=overHTML("Score : "+s,[rec?"Nouveau record !":"",esc(tName())+" est ravi d'avoir joué (+20 joie)."],won,ARC_CAP-arcDay().stars,"gstart");G.over={sub:G.sub,html:o.innerHTML};paintIcons(o);endFx(won);return}requestAnimationFrame(f)};requestAnimationFrame(f)}

/* 2 · Taiko du tanuki : notes sur 3 tambours, airs originaux générés en gamme pentatonique */
let AC=null;const actx=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume()}catch(e){AC=null}return AC};
function tone(f,d,type,vol,when){const a=AC;if(!a||G.mute)return;const t=when||a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=type||"triangle";o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(vol||.18,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.02)}
function kick(when){const a=AC;if(!a||G.mute)return;const o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(140,when);o.frequency.exponentialRampToValueAtTime(48,when+.12);g.gain.setValueAtTime(.32,when);g.gain.exponentialRampToValueAtTime(.001,when+.18);o.connect(g).connect(a.destination);o.start(when);o.stop(when+.2)}
const PENTA=[261.6,293.7,329.6,392,440,523.3,587.3,659.3,784];
const PHR=[[1,0,1,0,1,0,1,0],[1,0,1,1,0,0,1,0],[1,1,0,1,0,1,1,0],[1,0,0,1,1,0,1,0],[1,0,1,0,1,1,1,0],[1,1,1,0,1,0,1,0]];
function chart(){const N=[];let t=2000,i=0,step=3;while(t<31000){const bpm=96+(t/31000)*40,beat=60000/bpm,ph=PHR[Math.min(PHR.length-1,Math.floor(i/2)%3+(t>16000?3:0))];
  for(let k=0;k<8&&t<31000;k++){if(ph[k]){step=Math.max(0,Math.min(8,step+[-2,-1,1,2,0][Math.floor(Math.random()*5)]));N.push({t,lane:step<3?0:step<6?1:2,f:PENTA[step],hit:0})}if(k%2===0)N.push({t,beat:1});t+=beat/2}i++}
  return N}
const LANE=[40,80,120],LCOL=[K.pink,K.lav,K.mint],TRAVEL=1500,HITY=98;
function vTaiko(left){return`<p class="small muted" style="margin-top:-4px">Tape le tambour quand la note arrive sur le cercle. Parfait +3, Super +2, Bien +1, et +5 tous les 10 d'affilée. Au clavier : flèches ← ↓ →. 1 étoile tous les 15 points.</p>
  <div class="game" id="gamew"><canvas id="gamec" width="160" height="120"></canvas><div class="ghud"><span id="gsc">0</span><span id="gcb"></span><span id="gti">30</span></div>${startOverlay(left,ARC_CAP,"tstart")}</div>
  <p class="row small" style="justify-content:center;margin:8px 0 0"><button class="btn" data-a="mute">${G.mute?"🔇 Son coupé":"🔊 Son"}</button></p>`}
function mountTaiko(){const c=$("#gamec"),x=c.getContext("2d");ART.use(x);drawTaiko(x,{notes:[],t:0,fx:[],pulse:[0,0,0]})}
function drawTaiko(x,g){ART.use(x);ART.R(0,0,160,120,"#fff4e6");for(let l=0;l<3;l++){ART.R(LANE[l]-14,0,28,120,l===1?"#f6effd":"#fdf1f4")}
  ART.tanuki(80,6,{size:26,stage:G.R.rank.stage,mood:g.cheer>0?"cheer":"happy",acc:G.play.acc});
  for(let l=0;l<3;l++){const p=g.pulse[l]>0?2:0;ART.O(LANE[l],HITY,12+p,12+p,LCOL[l],2);ART.O(LANE[l],HITY,5,5,K.white,1.5)}
  g.notes.forEach(n=>{if(n.beat||n.hit)return;const y=HITY-(n.t-g.t)/TRAVEL*HITY;if(y<-10||y>124)return;ART.O(LANE[n.lane],y,8,8,LCOL[n.lane],2);ART.D(LANE[n.lane]-2,y-3,2,2,K.white)});
  g.fx.forEach(f=>{x.save();x.globalAlpha=Math.max(0,f.life/600);x.fillStyle=f.c;x.font="700 9px Fredoka,sans-serif";x.textAlign="center";x.fillText(f.txt,f.x,f.y-(600-f.life)/40);x.restore()})}
function taikoStart(){if(!guard())return;actx();const c=$("#gamec"),x=c.getContext("2d");$("#gover").hidden=true;G.gameOn=true;
  const notes=chart(),T0=performance.now();GM={id:"taiko",notes,t:-0,score:0,combo:0,maxc:0,fx:[],pulse:[0,0,0],perf:0,cheer:0,nextBeat:0};
  const hit=l=>{if(!GM||GM.id!=="taiko")return;GM.pulse[l]=120;let b=null,bd=999;GM.notes.forEach(n=>{if(n.beat||n.hit||n.lane!==l)return;const d=Math.abs(n.t-GM.t);if(d<bd){bd=d;b=n}});
    if(b&&bd<=150){b.hit=1;const p=bd<=60?3:bd<=110?2:1;GM.score+=p;GM.combo++;GM.maxc=Math.max(GM.maxc,GM.combo);if(p===3)GM.perf++;tone(b.f,.35,"triangle",.2);
      GM.fx.push({txt:p===3?"Parfait !":p===2?"Super":"Bien",x:LANE[l],y:80,life:600,c:K.ink});if(GM.combo%10===0){GM.score+=5;GM.cheer=900;GM.fx.push({txt:GM.combo+" d'affilée ! +5",x:80,y:50,life:900,c:K.rose})}}};
  const pd=e=>{const r=c.getBoundingClientRect();hit(Math.max(0,Math.min(2,Math.floor((e.clientX-r.left)/r.width*3))))};c.addEventListener("pointerdown",pd);
  const key=e=>{const l={ArrowLeft:0,ArrowDown:1,ArrowRight:2,a:0,s:1,d:2,f:0,j:2,ArrowUp:1}[e.key];if(l!=null){e.preventDefault();hit(l)}};addEventListener("keydown",key);
  GM.stop=()=>{removeEventListener("keydown",key);c.removeEventListener("pointerdown",pd)};let last=T0;
  const f=now=>{if(!GM||GM.id!=="taiko")return;const dt=now-last;last=now;GM.t=now-T0;
    if(AC)GM.notes.forEach(n=>{if(n.beat&&!n.played&&n.t-GM.t<120){n.played=1;kick(AC.currentTime+Math.max(0,(n.t-GM.t)/1000))}});
    GM.notes.forEach(n=>{if(!n.beat&&!n.hit&&!n.miss&&GM.t-n.t>150){n.miss=1;if(GM.combo>=5)GM.fx.push({txt:"Raté",x:LANE[n.lane],y:80,life:500,c:"#9a7d86"});GM.combo=0}});
    GM.fx.forEach(q=>q.life-=dt);GM.fx=GM.fx.filter(q=>q.life>0);GM.pulse=GM.pulse.map(p=>p-dt);GM.cheer-=dt;
    drawTaiko(x,GM);$("#gsc").textContent=GM.score;$("#gcb").textContent=GM.combo>=3?"×"+GM.combo:"";$("#gti").textContent=Math.max(0,Math.ceil((32000-GM.t)/1000));
    if(GM.t>=32500){const s=GM.score,mc=GM.maxc,pf=GM.perf,tot=GM.notes.filter(n=>!n.beat).length,ok=GM.notes.filter(n=>n.hit).length;stopGame();const won=award("arc",s/15),rec=best("taiko",s);const o=$("#gover");o.hidden=false;
      o.innerHTML=overHTML("Score : "+s,[`${ok} / ${tot} notes · ${pf} parfaites · meilleure série ${mc}`,rec?"Nouveau record !":""],won,ARC_CAP-arcDay().stars,"tstart");G.over={sub:G.sub,html:o.innerHTML};paintIcons(o);endFx(won);return}
    requestAnimationFrame(f)};requestAnimationFrame(f)}

/* 3 · Memory kawaii : 8 paires de compagnons */
function vMem(left){const m=G.mem;return`<p class="small muted" style="margin-top:-4px">Retrouve les 8 paires de compagnons. Moins tu fais de coups, plus tu gagnes d'étoiles : jusqu'à 10.</p>
  <div class="mem-hud"><span>Coups : <b id="mmv">${m?m.moves:0}</b></span><span>Paires : <b id="mpr">${m?m.found:0}</b> / 8</span></div>
  ${m?`<div class="mem-grid" id="memg">${m.cards.map((c,i)=>`<button class="mem-c${c.open||c.ok?" open":""}${c.ok?" ok":""}" data-a="mflip" data-v="${i}" aria-label="${c.open||c.ok?esc(c.name):"Carte cachée"}"><span class="mem-f"><img alt="" src="${svgUrl(ART.svgPet(c.id))}"></span><span class="mem-b"></span></button>`).join("")}</div>${m.done?`<div class="mem-end">${m.done}</div>`:""}`
   :`<div class="mem-start"><p class="small">Étoiles encore gagnables aujourd'hui : ${left} / ${ARC_CAP}</p><button class="btn pink" data-a="mstart">Jouer</button></div>`}`}
function memStart(){if(!guard())return;const ids=Object.keys(ART.PETS).sort(()=>Math.random()-.5).slice(0,8);
  const cards=ids.concat(ids).sort(()=>Math.random()-.5).map(id=>({id,name:ART.PETS[id].name}));G.mem={cards,moves:0,found:0,t0:Date.now(),busy:false};G.gameOn=true;render()}
function memFlip(i){const m=G.mem;if(!m||m.busy||m.done)return;const c=m.cards[i];if(c.open||c.ok)return;c.open=true;const open=m.cards.filter(x=>x.open&&!x.ok);
  const el=document.querySelectorAll(".mem-c")[i];if(el){el.classList.add("open");el.setAttribute("aria-label",c.name)}
  if(open.length<2)return;m.moves++;$("#mmv").textContent=m.moves;
  if(open[0].id===open[1].id){open.forEach(x=>{x.ok=true;x.open=false});m.found++;tone(PENTA[Math.min(8,m.found)],.25,"triangle",.15);$("#mpr").textContent=m.found;document.querySelectorAll(".mem-c").forEach((b,k)=>{if(m.cards[k].ok)b.classList.add("ok")});
    if(m.found===8){const s=m.moves,sec=Math.round((Date.now()-m.t0)/1000),bonus=s<=12?6:s<=16?4:s<=20?2:0,won=award("arc",4+bonus),rec=best("memory",s,true);G.gameOn=false;
      m.done=`<p><b>Bravo ! ${s} coups en ${sec} s</b></p>${rec?'<p class="small">Nouveau record !</p>':""}<p class="row" style="justify-content:center">${won?ic("star")+" +"+won+" étoiles":"Plafond d'étoiles du jour atteint"}</p><button class="btn pink" data-a="mstart">Rejouer</button>`;endFx(won);render()}}
  else{m.busy=true;setTimeout(()=>{open.forEach(x=>x.open=false);m.busy=false;document.querySelectorAll(".mem-c").forEach((b,k)=>{if(!m.cards[k].open&&!m.cards[k].ok){b.classList.remove("open");b.setAttribute("aria-label","Carte cachée")}})},750)}}

/* 4 · Tanuki sauteur : sauter les souches de bambou, ramasser les onigiris */
function vSaut(left){return`<p class="small muted" style="margin-top:-4px">Touche l'écran (ou Espace) pour sauter par-dessus les souches. Les onigiris valent +5. Ça accélère ! 1 étoile tous les 12 points.</p>
  <div class="game" id="gamew"><canvas id="gamec" width="160" height="120"></canvas><div class="ghud"><span id="gsc">0</span><span></span></div>${startOverlay(left,ARC_CAP,"sstart")}</div>`}
function mountSaut(){const c=$("#gamec"),x=c.getContext("2d");ART.use(x);drawSaut(x,{y:0,obs:[],t:0,off:0})}
function drawSaut(x,g){ART.use(x);ART.R(0,0,160,120,"#d9f0fa");const o=g.off||0;[[20,22,12],[90,16,10],[140,28,9]].forEach(([cx,cy,r])=>{const xx=((cx-o*.2)%190+190)%190-15;ART.D(xx,cy,r,r*.45,K.white)});
  for(let i=0;i<4;i++){const xx=((i*60-o*.5)%240+240)%240-40;ART.D(xx,104,34,16,"#bfe6c9")}
  ART.R(0,100,160,20,K.leaf);ART.R(0,100,160,2,K.leaf2);for(let i=0;i<12;i++){const xx=((i*16-o)%192+192)%192-16;ART.R(xx,108,6,2,K.leaf2)}
  g.obs.forEach(b=>{if(b.k==="oni"){ART.drop(null,"onigiri",Math.round(b.x),Math.round(b.y));return}ART.RR(b.x-b.w/2,100-b.h,b.w,b.h,2,K.wood,1.5);ART.R(b.x-b.w/2+1,100-b.h+1,b.w-2,2,K.wood2);ART.D(b.x+b.w/2,100-b.h-2,3,2,K.leaf2)});
  ART.tanuki(30,100-26-g.y,{size:26,stage:G.R.rank.stage,mood:g.dead?"triste":g.y>2?"cheer":"happy",acc:G.play.acc})}
function sautStart(){if(!guard())return;actx();const c=$("#gamec"),x=c.getContext("2d");$("#gover").hidden=true;G.gameOn=true;
  GM={id:"saut",y:0,vy:0,obs:[],t:0,off:0,v:58,dist:0,oni:0,next:900,score:0};
  const jump=e=>{if(e&&e.type==="keydown"&&e.key!==" "&&e.key!=="ArrowUp")return;if(e&&e.type==="keydown")e.preventDefault();if(!GM||GM.id!=="saut")return;if(GM.y<=0.5){GM.vy=150;tone(523,.12,"square",.06)}};
  c.addEventListener("pointerdown",jump);addEventListener("keydown",jump);GM.stop=()=>{c.removeEventListener("pointerdown",jump);removeEventListener("keydown",jump)};let last=performance.now();
  const f=now=>{if(!GM||GM.id!=="saut")return;const dt=Math.min(40,now-last)/1000;last=now;GM.t+=dt*1000;GM.v=58+GM.t/1000*2.2;const dx=GM.v*dt;GM.off+=dx;GM.dist+=dx;
    GM.vy-=430*dt;GM.y=Math.max(0,GM.y+GM.vy*dt);if(GM.y===0)GM.vy=0;
    if(GM.t>GM.next){const r=Math.random();if(r<.72)GM.obs.push({k:"bam",x:172,w:8+Math.random()*4,h:10+Math.random()*(GM.t>15000?8:5)});else GM.obs.push({k:"oni",x:172,y:58+Math.random()*16});
      const gap=Math.max(520,1300-GM.t/30)+Math.random()*700;GM.next=GM.t+gap*58/GM.v}
    GM.obs.forEach(b=>b.x-=dx);let dead=false;
    GM.obs=GM.obs.filter(b=>{if(b.x<-10)return false;const ty=100-GM.y;if(b.k==="oni"){if(Math.abs(b.x-30)<10&&Math.abs(b.y-(ty-14))<12){GM.oni++;tone(784,.15,"triangle",.15);return false}return true}
      if(Math.abs(b.x-30)<(b.w/2+7)&&ty>100-b.h+3)dead=true;return true});
    GM.score=Math.floor(GM.dist/10)+GM.oni*5;drawSaut(x,GM);$("#gsc").textContent=GM.score;
    if(dead){GM.dead=1;drawSaut(x,GM);const s=GM.score,o2=GM.oni;stopGame();tone(196,.3,"sawtooth",.08);const won=award("arc",s/12),rec=best("saut",s);const o=$("#gover");o.hidden=false;
      o.innerHTML=overHTML("Score : "+s,[`${o2} onigiri${o2>1?"s":""} ramassé${o2>1?"s":""}`,rec?"Nouveau record !":""],won,ARC_CAP-arcDay().stars,"sstart");G.over={sub:G.sub,html:o.innerHTML};paintIcons(o);endFx(won);return}
    requestAnimationFrame(f)};requestAnimationFrame(f)}

/* 5 · Quiz flash : questions du jour préparées par la synchro (feed/quiz), sinon banque intégrée culture et révisions */
const QB=[
 ["culture","Dans quel pays le manga est-il né ?",["Au Japon","En Corée du Sud","En Chine"],"Le webtoon, lui, vient de Corée du Sud."],
 ["culture","Dans quel sens se lit un manga japonais traditionnel ?",["De droite à gauche","De gauche à droite","De bas en haut"],"On commence par ce qui serait, pour nous, la dernière page."],
 ["culture","Quel studio a réalisé Le Voyage de Chihiro ?",["Le studio Ghibli","Pixar","DreamWorks"],"Un film de Hayao Miyazaki, Oscar du film d'animation en 2003."],
 ["culture","Que veut dire « kawaii » en japonais ?",["Mignon","Délicieux","Rapide"],"Kawaii : mignon, adorable."],
 ["culture","Le tanuki existe vraiment. C'est…",["Un canidé, le chien viverrin","Un raton laveur","Un petit ours"],"Le chien viverrin est de la famille du chien, malgré son air de raton laveur."],
 ["culture","Quel est le point culminant de La Réunion ?",["Le Piton des Neiges","Le Piton de la Fournaise","Le Maïdo"],"Il culmine à 3 070 m ; le Piton de la Fournaise, lui, est le volcan actif."],
 ["culture","Que commémore le 20 décembre à La Réunion ?",["L'abolition de l'esclavage","La fête nationale","La fin de la Première Guerre mondiale"],"Le 20 décembre 1848, l'abolition est proclamée dans l'île : c'est le Fèt Kaf."],
 ["culture","Quelle langue parle-t-on surtout au Brésil ?",["Le portugais","L'espagnol","L'anglais"],"Le Brésil a été une colonie portugaise."],
 ["musique","Combien de lignes compte une portée ?",["5","4","6"],"Cinq lignes et quatre interlignes."],
 ["musique","En clé de sol, quelle note est sur la ligne du milieu ?",["Si","La","Do"],"De bas en haut, les lignes : mi, sol, si, ré, fa."],
 ["musique","En 4/4, combien de temps dure une blanche ?",["2 temps","1 temps","4 temps"],"Ronde 4, blanche 2, noire 1, croche ½."],
 ["musique","Combien de demi-tons dans une octave ?",["12","8","7"],"Les 12 touches, blanches et noires, d'une octave de piano."],
 ["musique","Quel tempo est le plus lent ?",["Largo","Allegro","Presto"],"Largo, très lent ; allegro, rapide ; presto, très rapide."],
 ["musique","Quel gros tambour est au cœur du maloya ?",["Le roulèr","Le djembé","Le tambour d'aisselle"],"Avec le kayamb et le bobre. Le maloya est au patrimoine de l'UNESCO depuis 2009."],
 ["musique","Quel compositeur, devenu sourd, a écrit la 9e symphonie et l'« Ode à la joie » ?",["Beethoven","Mozart","Bach"],"L'Ode à la joie est aujourd'hui l'hymne de l'Union européenne."],
 ["français","« Je meurs de soif » est…",["Une hyperbole","Une litote","Une antithèse"],"Une hyperbole exagère pour frapper les esprits."],
 ["français","« Va, je ne te hais point » (Le Cid) est…",["Une litote","Une hyperbole","Une personnification"],"Une litote dit moins pour faire entendre plus : Chimène aime Rodrigue."],
 ["français","Qu'est-ce qui distingue une comparaison d'une métaphore ?",["Un outil de comparaison (comme, tel…)","Une rime","Une répétition"],"« Tes yeux sont comme des étoiles » : comparaison. « Tes yeux sont des étoiles » : métaphore."],
 ["français","Une anaphore, c'est…",["Répéter un mot en début de phrase ou de vers","Exagérer","Poser une question sans réponse"],"« Paris ! Paris outragé ! Paris brisé ! »"],
 ["français","Combien de syllabes compte un alexandrin ?",["12","10","8"],"Souvent coupé en deux par la césure : 6 + 6."],
 ["français","Quel mouvement du XVIIIe siècle défend la raison et la tolérance ?",["Les Lumières","Le romantisme","Le surréalisme"],"Voltaire, Diderot, Rousseau, Montesquieu."],
 ["ses","Où se fait surtout la socialisation primaire ?",["Dans la famille","Au travail","Au club de sport adulte"],"Elle a lieu pendant l'enfance ; la socialisation secondaire vient ensuite."],
 ["ses","Que mesure le PIB ?",["La richesse produite dans un pays sur une année","Le patrimoine des ménages","Les seules exportations"],"PIB : produit intérieur brut, la somme des valeurs ajoutées."],
 ["ses","Quand le prix d'un bien monte, sa demande en général…",["Baisse","Monte","Ne change pas"],"C'est la loi de la demande : la courbe est décroissante."],
 ["ses","Qui fixe les taux directeurs dans la zone euro ?",["La Banque centrale européenne","Le gouvernement français","Les banques commerciales"],"La BCE, installée à Francfort."],
 ["histoire","En quelle année commence la Révolution française ?",["1789","1815","1848"],"Prise de la Bastille le 14 juillet 1789."],
 ["histoire","Qui proclame l'abolition de l'esclavage à La Réunion le 20 décembre 1848 ?",["Sarda Garriga","Napoléon Bonaparte","Jules Ferry"],"Le commissaire de la République ; le décret avait été préparé par Victor Schœlcher."],
 ["histoire","En quelle année Napoléon Bonaparte devient-il empereur ?",["1804","1799","1815"],"Sacre à Notre-Dame le 2 décembre 1804."],
 ["anglais","« If I were you, I would… » sert à…",["Donner un conseil","Donner un ordre","Raconter un souvenir"],"Le prétérit modal « were » pour une hypothèse."],
 ["anglais","Quel est le prétérit de « to go » ?",["went","goed","gone"],"go, went, gone : « gone » est le participe passé."],
 ["anglais","« I have lived here for ten years » veut dire…",["J'habite ici depuis dix ans","J'ai habité ici il y a dix ans","J'habiterai ici dans dix ans"],"Present perfect + for : l'action dure encore."],
 ["espagnol","Comment dit-on « demain » en espagnol ?",["Mañana","Ayer","Hoy"],"Ayer : hier. Hoy : aujourd'hui."],
 ["espagnol","« Tengo que estudiar » signifie…",["Je dois étudier","J'aime étudier","J'ai étudié"],"Tener que + infinitif : l'obligation."],
 ["espagnol","Ser et estar se traduisent tous les deux par…",["Être","Avoir","Faire"],"Ser pour l'identité, estar pour l'état ou le lieu."],
 ["hlp","Qui a écrit « Je pense, donc je suis » ?",["Descartes","Rousseau","Voltaire"],"Dans le Discours de la méthode, en 1637."],
 ["hlp","Qui a écrit les Essais au XVIe siècle ?",["Montaigne","Molière","Victor Hugo"],"« Que sais-je ? » était sa devise."],
 ["sciences","En combien de temps environ la Terre tourne-t-elle sur elle-même ?",["24 heures","365 jours","1 mois"],"En un an, elle fait le tour du Soleil."],
 ["sciences","Que rejettent les plantes grâce à la photosynthèse ?",["Du dioxygène","Du dioxyde de carbone","De l'azote"],"Elles absorbent du CO₂ et rejettent du dioxygène, grâce à la lumière."],
 ["sciences","Où le son se propage-t-il le plus vite ?",["Dans les solides","Dans l'air","Dans le vide"],"Dans le vide, il ne se propage pas du tout."]];
const QSUBJ={culture:"Culture",musique:"Musique",français:"Français",ses:"SES",histoire:"Histoire",anglais:"Anglais",espagnol:"Espagnol",hlp:"HLP",sciences:"Sciences",geo:"Géographie",philo:"Philosophie"};
function seeded(a,seed){let s=0;for(const ch of seed)s=(s*31+ch.charCodeAt(0))>>>0;const r=()=>(s=(s*1664525+1013904223)>>>0)/4294967296;return a.map(v=>[r(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1])}
function quizPool(){const Q=G.quizFeed;if(Q&&Q.date>=CQ.addD(today,-1)&&(Q.questions||[]).length>=5)
    return{mode:Q.mode||"culture",title:Q.title||"",list:Q.questions.filter(q=>q&&q.q&&(q.a||[]).length>=2).map((q,i)=>({id:"f"+(q.id||i),subj:q.subj||"culture",q:q.q,a:q.a,ok:q.ok||0,ex:q.ex||""}))};
  return{mode:"culture",title:"",list:seeded(QB.map((q,i)=>({id:"b"+i,subj:q[0],q:q[1],a:q[2],ok:0,ex:q[3]})),today).slice(0,20)}}
function quizStreak(){const d=quizDay().days||[];let n=0,k=today;while(d.includes(k)){n++;k=CQ.addD(k,-1)}return n}
function vQuiz(left){const Z=G.qz,pool=quizPool(),done=quizDay().done;
  if(!Z){const rest=pool.list.filter(q=>!done.includes(q.id)).length,st=quizStreak();
    return`<p class="nw-tag" style="margin-top:-4px">${pool.mode==="controle"?"Spécial contrôle":pool.mode==="revision"?"Révisions de vacances":"Culture & révisions"}</p>${pool.title?`<p><b>${esc(pool.title)}</b></p>`:""}
    <p class="small muted">5 questions en 60 secondes. Bonne réponse +4 étoiles, +1 si tu réponds en moins de 8 s, et +5 pour un sans-faute. 3 jours de suite avec au moins 3 bonnes réponses : +15 bonus.</p>
    <p class="small">Questions du jour encore à réussir : <b>${rest}</b> / ${pool.list.length}${st?` · série : ${st} jour${st>1?"s":""} 🔥`:""}</p>
    <p class="small">Étoiles encore gagnables aujourd'hui : ${left} / ${QUIZ_CAP}</p>${rest?`<button class="btn pink" data-a="qstart" style="width:100%">C'est parti</button>`:`<p><b>Tu as réussi toutes les questions du jour. Reviens demain !</b></p>`}`}
  if(Z.end)return Z.end;
  const q=Z.qs[Z.i],ans=Z.ans;return`<div class="qz-top"><div class="qz-dots">${Z.qs.map((_,k)=>`<i class="${k<Z.i?(Z.res[k]?"ok":"ko"):k===Z.i?"on":""}"></i>`).join("")}</div><span class="qz-time" id="qzt">${Math.ceil(Z.left/1000)} s</span></div>
    <div class="xpbar qz-bar"><i id="qzb" style="width:${Z.left/600}%"></i></div><p class="qz-subj">${esc(QSUBJ[q.subj]||q.subj)}</p><h3 class="qz-q">${esc(q.q)}</h3>
    <div class="qz-a">${q.order.map(k=>`<button class="btn qz-b${ans!=null?(k===q.ok?" good":k===ans?" bad":" dim"):""}" data-a="qans" data-v="${k}" ${ans!=null?"disabled":""}>${esc(q.a[k])}</button>`).join("")}</div>
    ${ans!=null?`<p class="qz-ex"><b>${ans===q.ok?"Bonne réponse !":"Raté…"}</b> ${esc(q.ex||"")}</p><button class="btn pink" data-a="qnext" style="width:100%">${Z.i<Z.qs.length-1?"Question suivante":"Voir mon score"}</button>`:""}`}
function quizStart(){if(!guard())return;actx();const pool=quizPool(),done=quizDay().done;let L=pool.list.filter(q=>!done.includes(q.id));L=L.sort(()=>Math.random()-.5).slice(0,5);if(!L.length)return;
  G.qz={qs:L.map(q=>Object.assign({},q,{order:[0,1,2].slice(0,q.a.length).sort(()=>Math.random()-.5)})),i:0,res:[],fast:0,left:60000,ans:null,qt:Date.now()};G.gameOn=true;render();quizTick()}
function quizTick(){const Z=G.qz;if(!Z||Z.end)return;let last=performance.now();const f=now=>{if(G.qz!==Z||Z.end)return;const dt=now-last;last=now;if(Z.ans==null){Z.left-=dt;const t=$("#qzt"),b=$("#qzb");if(t)t.textContent=Math.max(0,Math.ceil(Z.left/1000))+" s";if(b)b.style.width=Math.max(0,Z.left/600)+"%";
    if(Z.left<=0){Z.left=0;quizEnd();return}}requestAnimationFrame(f)};requestAnimationFrame(f)}
function quizAns(k){const Z=G.qz;if(!Z||Z.ans!=null)return;const q=Z.qs[Z.i];Z.ans=+k;const ok=Z.ans===q.ok;Z.res[Z.i]=ok;if(ok){if(Date.now()-Z.qt<8000)Z.fast++;tone(659,.2,"triangle",.15);quizDay().done.push(q.id)}else tone(220,.25,"sine",.12);save();render()}
function quizNext(){const Z=G.qz;if(!Z)return;if(Z.i<Z.qs.length-1){Z.i++;Z.ans=null;Z.qt=Date.now();render()}else quizEnd()}
/* V3.5 : meilleur score du jour au Quiz flash (bonnes réponses sur 5), pour le défi des semaines de vacances */
function P35log(good){const L=G.play.quizLog=G.play.quizLog||{};if(!(L[today]>=good))L[today]=good;const ks=Object.keys(L).sort();ks.slice(0,Math.max(0,ks.length-60)).forEach(k=>delete L[k])}
function quizEnd(){const Z=G.qz;if(!Z||Z.end)return;const good=Z.res.filter(Boolean).length,perfect=good===Z.qs.length&&Z.qs.length===5,d=quizDay();
  let raw=good*4+Z.fast+(perfect?5:0);if(good>=3&&!d.days.includes(today)){d.days=d.days.concat(today).slice(-10)}const st=quizStreak();let bonusTxt="";if(st>=3&&!d.bonus){d.bonus=true;raw+=15;bonusTxt=`<p class="small">Série de ${st} jours : +15 bonus 🔥</p>`}
  P35log(good);const won=award("quiz",raw);G.gameOn=false;best("quiz",good);
  Z.end=`<div class="qz-end"><p class="recap-xp">${good} / ${Z.qs.length}</p><p class="small">${perfect?"Sans-faute ! Bravo !":good>=3?"Joli travail !":"Ça rentre petit à petit, retente !"}${Z.fast?` · ${Z.fast} réponse${Z.fast>1?"s":""} éclair`:""}</p>${bonusTxt}
    <p class="row" style="justify-content:center">${won?ic("star")+" +"+won+" étoiles":"Plafond d'étoiles du jour atteint"}</p><button class="btn pink" data-a="qagain" style="width:100%">Encore 5 questions</button></div>`;
  endFx(won);compute();if(mine())checkProgress(false);render();runQueue()}

/* --- Règles --- */
function vRules(){const c=G.cfg,rk=CQ.RANKS;return`<div class="rules">
${mine()?pushCard():""}
<section class="card"><h2>Le principe</h2><p>Ton tanuki grandit avec tes efforts au lycée. Tout se calcule tout seul depuis Pronote : tes notes, tes devoirs, tes absences et tes bulletins. Tu n'as rien à saisir.</p>
<p>Tu gagnes trois choses : de l'<b>XP</b> (ton niveau), des <b>pièces</b> (de vraies récompenses, payées par Papa) et des <b>étoiles</b> (pour décorer la chambre, sans rapport avec l'argent).</p></section>
<details class="card" open><summary>Ce qui rapporte de l'XP</summary><table><tr><td>Note de 20/20</td><td>+150</td></tr><tr><td>Note de 18 à 19,9</td><td>+100</td></tr><tr><td>Note de 17 à 17,9</td><td>+75</td></tr><tr><td>Note de 16 à 16,9</td><td>+60</td></tr><tr><td>Note de 15 à 15,9</td><td>+45</td></tr><tr><td>Note de 14 à 14,9</td><td>+35</td></tr><tr><td>Note de 13 à 13,9</td><td>+20</td></tr><tr><td>Note de 12 à 12,9</td><td>+12</td></tr><tr><td>Note de 11 à 11,9</td><td>+5</td></tr><tr><td>Note au-dessus de la moyenne de la classe</td><td>+10</td></tr><tr><td>Record du trimestre dans une matière (12 ou plus)</td><td>+15</td></tr><tr><td>3 bonnes notes (12 ou plus) d'affilée</td><td>+20</td></tr><tr><td>Défi de la semaine réussi (vacances : au Quiz flash)</td><td>+25 / +30</td></tr><tr><td>Devoir fait à temps</td><td>+5</td></tr><tr><td>Contrôle révisé, devoir important fait</td><td>+5 / +10</td></tr><tr><td><b>Bac blanc</b> : épreuve passée (le jour J, rien à cocher)</td><td>+30</td></tr><tr><td><b>Bac blanc</b> : note reçue</td><td>+20</td></tr><tr><td><b>Bac blanc</b> : XP de la note</td><td>×2</td></tr><tr><td><b>Bac blanc</b> : au-dessus de la classe</td><td>+15</td></tr><tr><td>Semaine propre (aucune absence injustifiée, aucun devoir oublié)</td><td>+15</td></tr><tr><td>Semaines propres d'affilée</td><td>+10 par semaine, jusqu'à +50</td></tr><tr><td>Moyenne générale ≥ classe au bulletin</td><td>+20</td></tr><tr><td>Moyenne générale en hausse</td><td>+30</td></tr><tr><td>Moyenne de matière ≥ classe</td><td>+10</td></tr><tr><td>Appréciation positive d'un prof</td><td>+10</td></tr><tr><td>Encouragements / Compliments / Félicitations</td><td>+50 / +80 / +120</td></tr><tr><td>Objectif de vie validé par Papa</td><td>selon l'objectif</td></tr><tr><td>Connexion du jour</td><td>+2</td></tr></table></details>
<details class="card"><summary>Bocaux et vrais comptes</summary><p>Ranger des pièces dans un bocal est libre. Les reprendre demande l'accord de Papa.</p><p>Tu peux acheter ce que finance un bocal, ou placer tes pièces sur ton Livret A, ton Livret Jeune ou ton compte à vue : <b>${PLCMIN} € minimum</b> par placement. Papa fait le virement lui-même.</p><p>Tout compte dans la limite de ${c.budget} pièces par mois. Une seule exception : un <b>projet plein</b> plus cher que la limite. Les pièces paient jusqu'à la limite, ton compte à vue complète, à condition d'avoir plus de 150 € dessus. Trois fois par an au plus, jamais deux mois de suite.</p></details>
<details class="card" open><summary>Ce qui coûte de l'XP</summary>
<p>Une <b>note de 10</b> est moyenne : elle ne rapporte rien et ne coûte rien.</p>
<p>Une <b>mauvaise note</b>, c'est sous 10. La première passe avec un malus léger : c'est ton <b>droit à l'erreur</b>. Si ça se répète, le malus grimpe. Chaque note de 12 ou plus fait redescendre le compteur d'un cran, et il repart à zéro à chaque trimestre. L'onglet Quêtes t'affiche toujours le prix de la prochaine.</p>
<table><tr><td>1re mauvaise note (droit à l'erreur)</td><td>${CQ.BAD[0]}</td></tr><tr><td>2e</td><td>${CQ.BAD[1]}</td></tr><tr><td>3e</td><td>${CQ.BAD[2]}</td></tr><tr><td>4e et suivantes</td><td>${CQ.BAD[3]}</td></tr>
<tr><td>Note entre 10 et la moyenne de la classe</td><td>−1 à −8</td></tr><tr><td>… mais si ta note dépasse 15</td><td>malus divisé par 2</td></tr><tr><td>Absence non justifiée</td><td>−15</td></tr><tr><td>Retard (relevé au bulletin)</td><td>−5</td></tr><tr><td>Devoir non fait</td><td>−3</td></tr><tr><td>Moyenne de matière sous 10 au bulletin</td><td>−15</td></tr><tr><td>Moyenne générale sous la classe / en baisse</td><td>−10 / −20</td></tr><tr><td>Appréciation « à travailler »</td><td>−5</td></tr><tr><td>Avertissement</td><td>−50</td></tr></table>
<p class="small muted">Les absences justifiées ne coûtent rien.</p></details>
<details class="card"><summary>Pièces et vraies récompenses</summary><p>10 XP gagnés = 1 pièce = 1 €. Tu peux gagner jusqu'à <b>${c.budget} pièces par mois</b>. Un mois où tu perds de l'XP fait baisser ton solde, jamais sous zéro.</p><p><b>Le coffre du mois</b> : la moitié des pièces gagnées ce mois-ci se dépense tout de suite, l'autre moitié attend dans un coffre 🔒 jusqu'au 1er du mois suivant. Si un malus tombe, il prend d'abord dans le coffre ; tes pièces à dépenser ne baissent que si le coffre est vide, et ce que tu as déjà dépensé reste à toi. </p><p><b>La tirelire</b> : le 1er du mois, les pièces que tu n'as pas dépensées (coffre compris) passent dans ta tirelire. Tu les gardes aussi longtemps que tu veux. Dans la Boutique, les pièces du mois partent en premier, puis la tirelire. Tu peux dépenser <b>${c.budget} pièces par mois au maximum</b>, tirelire comprise.</p><p>Dans la Boutique, coche la récompense que tu veux et envoie la demande, ou propose ta propre idée avec le prix, une date si tu veux et un mot pour Papa. Les pièces sont réservées ; si Papa refuse, elles te reviennent.</p></details>
<details class="card"><summary>Étoiles, bazar et tanuki</summary><p>Les étoiles servent à décorer ta chambre, adopter des compagnons et habiller ton tanuki. Elles ne touchent jamais aux pièces.</p><p><b>Chambres des mascottes</b> : elles sont vides au départ. Les meubles s'achètent au Bazar avec tes étoiles. Les pièces maîtresses 👑 ne s'achètent pas : elles se gagnent avec une note ou des défis de la semaine réussis depuis l'ouverture de la chambre. Pendant les vacances, ${VQ} jours avec un Quiz flash à 5/5 remplacent les notes demandées. Chaque chambre garde ses meubles quand tu changes de mascotte.</p><p><b>Compagnons</b> : chaque mascotte a le sien, au Bazar. ${BUD_COST} étoiles, ou gratuit avec un exploit : une note au-dessus de 15, une mention au bulletin, ou 12 et plus au bac blanc. Il grandit après ${BUD_DAYS[1]} puis ${BUD_DAYS[2]} jours de connexion.</p><table><tr><td>Connexion du jour</td><td>+5, +1 par jour d'affilée (max +12)</td></tr><tr><td>Nouveau badge</td><td>+20</td></tr><tr><td>Nouveau niveau</td><td>+30</td></tr><tr><td>Jeux d'adresse (onigiris, taiko, memory, sauteur)</td><td>jusqu'à +30 par jour en tout</td></tr><tr><td>Quiz flash</td><td>jusqu'à +100 par jour</td></tr><tr><td>Nourrir (le premier repas du jour est offert)</td><td>−2</td></tr></table><p>Faim, joie, énergie et propreté baissent avec le temps. Ton tanuki ne peut pas mourir et ses besoins ne changent jamais ton XP.</p></details>
<details class="card"><summary>Niveaux et évolution</summary><table>${rk.map((r,i)=>`<tr><td>Niveau ${i+1} · ${esc(r[1])}</td><td>${r[0]} XP</td></tr>`).join("")}</table><p><b>Mascottes</b> : à partir du niveau ${MLVL}, chaque niveau passé t'offre une mascotte de ton choix (5 à collectionner, la dernière au niveau ${MLVL+MASCOTS.length-2}).</p><p>Ton tanuki change d'apparence aux niveaux 3 (écolière), 5 (ninja), 7 (magicienne) et 9 (légende).</p></details>
<details class="card"><summary>Règle du jeu loyal</summary><p>Tout ton XP vient de Pronote : tes notes, devoirs, absences et bulletins. Il ne se tape pas à la main et ne se change pas depuis le téléphone. Tes visites sont notées par le serveur. Ton jeu est lié à ton téléphone : sur un autre appareil il ne s'ouvre pas, sauf si Papa l'autorise. Chaque récompense est validée par Papa.</p></details>
<details class="card"><summary>Badges et Papa</summary><p>25 badges à collectionner : 12 « premiers pas » faciles à décrocher (10 étoiles) et 13 grands badges (20 étoiles, dont le Samouraï du Bac), détaillés dans l'onglet Badges. Quand tu en débloques un, Papa gagne aussi des points dans son propre jeu : vous jouez en équipe.</p></details></div>`}

/* --- V4.3 : notifications. Le serveur chiffre et envoie ; ici on s'abonne et on règle --- */
const PKINDS={elle:[["reponse","Réponses de Papa"],["note","Nouvelle note","sans le chiffre"],["controle","Contrôle le lendemain","à 18 h 30"],["badge","Badge ou niveau gagné"],["defi","Défi de la semaine","le lundi"]],papa:[["demande","Demandes et objectifs à valider"],["badge","Ses badges et ses niveaux"],["appareil","Ouverture refusée sur un autre téléphone"],["nuit","Silence de 20 h à 7 h","les messages attendent le matin"]]};
G.push={st:"load",prefs:{}};
const pushHas=()=>"serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;
const pushOk=()=>pushHas()&&Notification.permission!=="denied"&&(G.push.st==="off"||G.push.st==="load")&&!G.sandbox;
async function pushReg(){const r=await navigator.serviceWorker.register("sw.js");if(!r.active)await new Promise((ok,ko)=>{const w=r.installing||r.waiting;if(!w)return ok();const f=()=>{if(w.state==="activated")ok();if(w.state==="redundant")ko(new Error("sw"))};w.addEventListener("statechange",f);f()});return r}
const unb64=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
function pushSet(j){Object.assign(G.push,{prefs:j.prefs||{},pub:j.pub,endpoint:j.endpoint,err:j.err,hers:j.hers,ready:j.ready,st:j.on?"on":"off"})}
function pushPaint(){const c=$("#pushc");if(c)c.outerHTML=pushCard()}
/* à l'ouverture : état relu sur le serveur ; l'abonnement est refait si Android l'a changé ou perdu */
async function pushInit(){if(!pushHas()){G.push.st="no";return}
  try{pushSet(await G.db.post({op:"push-get"}))}catch(e){G.push.st=e&&e.code?"old":"net";pushPaint();return}
  if(Notification.permission==="denied")G.push.st="denied";
  else if(G.push.st==="on"){if(Notification.permission!=="granted")G.push.st="off";else try{const s=await(await pushReg()).pushManager.getSubscription();if(!s||s.endpoint!==G.push.endpoint)await pushSub()}catch(e){G.push.st="off"}}
  pushPaint()}
async function pushSub(){if(!G.push.pub)pushSet(await G.db.post({op:"push-get"}));const r=await pushReg(),key=unb64(G.push.pub);let s=await r.pushManager.getSubscription();
  if(s&&s.options&&s.options.applicationServerKey){const k=new Uint8Array(s.options.applicationServerKey);if(k.length!==key.length||k.some((x,i)=>x!==key[i])){await s.unsubscribe();s=null}}
  if(!s)s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
  pushSet(await G.db.post({op:"push-on",sub:s.toJSON()}))}
let pushBusy=false;
async function pushDo(a,v){
  if(G.sandbox){toast("Essai : ce réglage est sur son téléphone, pas ici.");pushPaint();return}
  if(pushBusy)return;pushBusy=true;const btns=document.querySelectorAll('[data-a^="push-"]');btns.forEach(b=>b.disabled=true);
  try{
    if(a==="push-on"){const p=await Notification.requestPermission();if(p!=="granted"){G.push.st=p==="denied"?"denied":"off";toast(p==="denied"?"Notifications bloquées par le téléphone.":"Pas activé. Tu peux changer d'avis dans les réglages.")}else{await pushSub();toast("Activé. Un premier message arrive.")}}
    if(a==="push-off"){pushSet(await G.db.post({op:"push-off"}));try{const s=await(await pushReg()).pushManager.getSubscription();if(s)await s.unsubscribe()}catch(e){}toast("Notifications coupées sur ce téléphone.")}
    if(a==="push-pref"){pushSet(await G.db.post({op:"push-prefs",prefs:Object.assign({},G.push.prefs,{[v.id]:v.on})}));toast("Réglage enregistré.")}
    if(a==="push-demo"){await G.db.post({op:"push-demo"});toast("5 exemples envoyés sur ce téléphone.")}
  }catch(e){toast(e&&e.code==="wait"?"Attends 30 secondes avant de recommencer.":e&&e.code==="send"?"Le message n'est pas parti. Réessaie dans un moment.":e&&e.code?"Le serveur a refusé ("+e.code+").":"Ça n'a pas marché. Vérifie le réseau et réessaie.")}
  pushBusy=false;btns.forEach(b=>b.disabled=false);pushPaint();if($("#dlg").open&&a==="push-on"&&G.push.st==="on"){const b=$("#dlg [data-a='push-on']");if(b){b.disabled=true;b.textContent="Activé"}}}
function pushCard(){const S=G.push,papa=G.owner&&!G.sandbox,st=G.sandbox?"on":S.st,L=PKINDS[papa?"papa":"elle"];
  const why={load:"Lecture du réglage…",no:"Ce navigateur ne sait pas recevoir de notifications. Ouvre le jeu depuis l'appli installée.",old:"Le serveur du jeu n'est pas encore à jour.",net:"Réglage illisible sans réseau.",denied:"Android bloque les notifications du jeu. Appui long sur l'icône › Infos sur l'appli › Notifications, autorise-les, puis rouvre le jeu."}[st];
  return`<section class="card" id="pushc"><h2>Notifications</h2>${why?`<p class="small">${why}</p>`:st==="off"?`<p class="small">${papa?"Reçois ses demandes et ses objectifs à valider, même quand le jeu est fermé.":"Le tanuki te prévient même quand le jeu est fermé. Deux messages par jour au plus, hors réponses de Papa. Rien la nuit ni pendant les cours."}</p><button class="btn mint" data-a="push-on" style="width:100%">Activer les notifications</button>`
    :`<div class="pshl">${L.map(([id,l,sub])=>`<label class="psh"><input type="checkbox" data-push="${id}" ${G.sandbox||S.prefs[id]!==false?"checked":""}><span>${l}${sub?`<span class="small muted">${sub}</span>`:""}</span></label>`).join("")}</div>
    ${papa?`${S.ready?"":`<div class="info small">Le passage toutes les 10 minutes n'est pas lancé : exécute « installer » dans l'Apps Script.</div>`}${S.err&&Date.now()-Date.parse(S.err.at)<864e5?`<div class="info small">Dernier envoi en échec le ${fr(S.err.at.slice(0,10))} (code ${esc(S.err.code)}).</div>`:""}<p class="small muted">${S.hers?"Son téléphone est abonné.":"Son téléphone n'est pas encore abonné."}</p><button class="btn lav" data-a="push-demo" style="width:100%;margin-bottom:8px">Recevoir 5 exemples de ses messages</button>`:""}
    <button class="btn" data-a="push-off" style="width:100%">Couper sur ce téléphone</button>`}</section>`}
document.addEventListener("change",e=>{const i=e.target.closest&&e.target.closest("[data-push]");if(i)pushDo("push-pref",{id:i.dataset.push,on:i.checked})});
/* toucher une notification ouvre le bon onglet */
function goTab(t){if(!TABS.some(x=>x[0]===t)&&!(t==="papa"&&G.owner))return;if(G.gameOn||$("#dlg").open)return;G.tab=t;renderTabs();render();scrollTo({top:0})}
const GO=(()=>{try{const u=new URL(location.href),g=u.searchParams.get("go");if(g){u.searchParams.delete("go");history.replaceState(null,"",u.pathname+u.search+u.hash)}return g}catch(e){return null}})();
if("serviceWorker" in navigator)navigator.serviceWorker.addEventListener("message",e=>{if(e.data&&e.data.go&&G.ready){goTab(e.data.go);G.db.pull().catch(()=>{})}});

/* --- Papa --- */
function devHtml(){const D=G.devices||{list:[]},L=D.list||[];return (L.length?`<ul class="log">${L.map(d=>`<li><div>${esc(d.ua||"Appareil")}<div class="d">autorisé le ${fr(String(d.first).slice(0,10))} · vu le ${fr(String(d.last).slice(0,10))}</div></div><span class="st ok">autorisé</span></li>`).join("")}</ul>`:`<p class="empty">Aucun téléphone encore : le premier qui ouvre son lien sera le sien.</p>`)
  +(D.refused?`<div class="info small">Tentative refusée le ${fr(String(D.refused.at).slice(0,10))} depuis « ${esc(D.refused.ua||"un appareil")} ».</div>`:"")
  +`<p class="small muted">Son appli ne s'ouvre que sur ce téléphone. S'il change de téléphone, autorise le nouveau : le premier qui ouvrira son lien ensuite le prendra.</p><button class="btn" data-a="dev-reset" style="width:100%">Autoriser un nouveau téléphone</button>`}
/* une demande d'objectif refusée par Papa ne reste pas « en attente » : seule une demande postérieure au refus compte */
const claimOf=q=>{const c=G.play&&G.play.claims&&G.play.claims[q.id];return c&&(!q.refusedAt||c>q.refusedAt)?c:""};
/* V4.5.1 : une récompense offerte et pas utilisée se rembourse (statut « refusée » + refund:true : moteur, bocaux et serveur n'ont pas à changer). Jamais une demande liée à un bocal ou à un compte */
const canBack=p=>p.status==="offerte"&&+p.cost>0&&!JARS.parse(p.rewardId);
const backs=()=>G.picks.filter(canBack).sort((a,b)=>String(b.at||"").localeCompare(String(a.at||""))).slice(0,6);
function vPapa(){if(!G.owner)return vRoom();const pend=G.picks.filter(p=>p.status==="demandé"),claims=G.quests.filter(q=>!q.doneAt&&claimOf(q)),open=G.quests.filter(q=>!q.doneAt&&!claimOf(q));
  const F=G.feed||{};return`<section class="card"><h2>Demandes de récompense</h2>${pend.length?pend.map(p=>`<div class="quest"><span class="em" aria-hidden="true" style="font-size:1.4rem">🎁</span><div><b>${esc(p.title)}</b>${+p.cost>0?` · ${+p.cost} pièces`:(JARS.parse(p.rewardId)||{}).t==="out"?"":" · gratuit"}${p.when?" · pour le "+fr(p.when):""}${p.cost>G.R.coins.earned-G.R.coins.spent+p.cost?' <span class="st no">solde insuffisant</span>':""}${G.R.coins.over?' <span class="st no">limite du mois dépassée</span>':""}<div class="small muted">${p.note?"« "+esc(p.note)+" » · ":""}${p.at?fr(p.at.slice(0,10)):""}</div><input type="text" id="rep-${esc(p.id)}" maxlength="120" placeholder="Un mot pour elle (facultatif)" style="margin-top:6px"></div><div style="display:grid;gap:6px"><button class="btn mint" data-a="pk-ok" data-v="${esc(p.id)}">${{plc:"Virement fait",out:"D'accord"}[(JARS.parse(p.rewardId)||{}).t]||"Offrir"}</button><button class="btn" data-a="pk-no" data-v="${esc(p.id)}">Refuser</button></div></div>`).join(""):`<p class="empty">Aucune demande en attente.</p>`}</section>
  ${backs().length?`<section class="card"><h2>Récompenses offertes</h2><p class="small muted" style="margin-top:-4px">Pas utilisée ? Rembourse-la ici : ses pièces et sa marge du mois reviennent. Un objectif donnerait de l'XP, pas des pièces.</p>${backs().map(p=>`<div class="quest"><span class="em" aria-hidden="true" style="font-size:1.4rem">🎁</span><div><b>${esc(p.title)}</b><div class="small muted">${+p.cost} pièces${p.at?" · "+fr(p.at.slice(0,10)):""}</div></div><button class="btn" data-a="pk-back" data-v="${esc(p.id)}">Rembourser</button></div>`).join("")}</section>`:""}
  <section class="card"><h2>Objectifs de vie</h2>${claims.map(q=>`<div class="quest"><span class="qbox on"></span><div><b>${esc(q.title)}</b><div class="small muted">Elle dit l'avoir réussi le ${fr(String(G.play.claims[q.id]).slice(0,10))}</div></div><div style="display:grid;gap:6px"><button class="btn mint" data-a="q-ok" data-v="${esc(q.id)}">Valider +${+q.xp||0}</button><button class="btn" data-a="q-no" data-v="${esc(q.id)}">Pas encore</button></div></div>`).join("")}
  ${open.map(q=>`<div class="quest"><span class="qbox"></span><div><b>${esc(q.title)}</b><div class="small muted">+${+q.xp||0} XP${q.due?" · avant le "+fr(q.due):""}</div></div><button class="btn" data-a="q-del" data-v="${esc(q.id)}">Supprimer</button></div>`).join("")}
  <form id="qf"><label class="f" for="qt">Nouvel objectif</label><input id="qt" type="text" maxlength="80" placeholder="Ex. : ranger sa chambre toute la semaine" required>
  <div class="row" style="margin-top:8px"><select id="qx" class="grow" aria-label="XP"><option value="20">+20 XP · petit</option><option value="40" selected>+40 XP · moyen</option><option value="60">+60 XP · gros</option><option value="100">+100 XP · exploit</option></select><input id="qd" type="date" class="grow" aria-label="Échéance (facultatif)"></div>
  <button class="btn lav" type="submit" style="width:100%;margin-top:8px">Ajouter l'objectif</button></form></section>
  ${jarPapa()}
  ${pushCard()}
  <section class="card"><h2>Son téléphone</h2>${devHtml()}</section>
  <section class="card"><h2>Réglages</h2><label class="f" for="bud">Budget mensuel (pièces = €)</label><div class="row"><input id="bud" type="number" min="0" max="200" value="${G.cfg.budget}" class="grow"><button class="btn" data-a="bud">Enregistrer</button></div>
  <p class="small muted">Données scolaires du ${F.updatedAt?fr(F.updatedAt.slice(0,10)):"—"} · ${(F.grades||[]).length} notes · ${(F.work||[]).length} devoirs. Mises à jour chaque matin depuis Life OS.</p>
  <button class="btn ${G.sandbox?"mint":""}" data-a="sandbox" style="width:100%">${G.sandbox?"Quitter l'essai":"Essayer comme elle (rien n'est enregistré)"}</button></section>`}

/* ===== V4.4 : écran « Ma tirelire » (Boutique). Calculs dans jars.js, dessins en SVG, mêmes traits et couleurs que le jeu ===== */
const allPicks=()=>G.sandbox&&G.simP?G.picks.concat(G.simP):G.picks;
const jarCalc=()=>JARS.calc(G.play.jars,allPicks(),G.cfg.accts,G.R.coins,today);
const pcs=n=>`${n} pièce${n>1?"s":""}`,eur2=n=>(Number.isInteger(n)?String(n):n.toFixed(2)).replace(".",",")+"\u00a0€";
const JMARK={coup:'<path d="M-9 1a9 8 0 0 1 18 0q-3-2.6-6 0-3-2.6-6 0-3-2.6-6 0z"/><path d="M0 1v8q0 2.6 3 2.2" fill="none"/>',plaisir:'<path d="M0 8C-11 1-7-8 0-3 7-8 11 1 0 8z"/>',projet:'<path d="M0-9 2.7-3 9-2.4 4.2 1.9 5.6 8.2 0 5-5.6 8.2-4.2 1.9-9-2.4-2.7-3z"/>'};
let jarN=0;
function jarSVG(k,pct,size){const c=JARS.KIND[k].c,id="jc"+(++jarN),top=108-Math.round(Math.max(0,Math.min(1,pct))*72);let co="";
  if(pct>0){for(let y=103,r=0;y>top-2;y-=9,r++)for(let x=22+(r%2?7:0);x<82;x+=14)co=`<ellipse cx="${x}" cy="${y}" rx="8.5" ry="6"/>`+co}
  return`<svg class="jarv" viewBox="0 0 100 118" width="${size||96}" aria-hidden="true"><defs><clipPath id="${id}"><path d="M25 27h50q10 5 10 17v52q0 14-14 14H29q-14 0-14-14V44q0-12 10-17z"/></clipPath></defs>
  <path d="M25 27h50q10 5 10 17v52q0 14-14 14H29q-14 0-14-14V44q0-12 10-17z" fill="#fffdf9"/><g clip-path="url(#${id})" fill="#f6c74a" stroke="#2f2326" stroke-width="2">${co}</g>
  <path d="M25 27h50q10 5 10 17v52q0 14-14 14H29q-14 0-14-14V44q0-12 10-17z" fill="none" stroke="#2f2326" stroke-width="3.4"/><path d="M23 45v26" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  <rect x="22" y="8" width="56" height="19" rx="7" fill="${c}" stroke="#2f2326" stroke-width="3.4"/><circle cx="50" cy="70" r="16" fill="#fffaf5" stroke="#2f2326" stroke-width="2.6"/>
  <g transform="translate(50 70)" fill="${c}" stroke="#2f2326" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${JMARK[k]}</g></svg>`}
/* V4.6 (02/01/2027, décision de Papa) : un placement sur un vrai compte fait 10 € au moins, pris à un seul endroit (pièces libres ou un bocal) */
const PLCMIN=10;
const plcMax=(C,c)=>Math.min(c.room,Math.max(C.free,...C.open.map(q=>q.avail)));
const jarPct=q=>q.g?q.bal/q.g:q.bal?Math.min(1,.12+q.bal/60):0;
/* le bocal coup dur existe toujours ; il ne s'écrit qu'au premier dépôt */
const jarOpen=C=>{const L=C.open.slice();if(!L.some(q=>q.k==="coup"))L.unshift({id:"coup",k:"coup",n:"Coup dur",g:0,bal:0,avail:0,wait:[],full:false});return L.sort((a,b)=>(a.k==="coup"?0:1)-(b.k==="coup"?0:1)||(a.at||"").localeCompare(b.at||""))};
const jarSeg=()=>`<div class="seg jseg" role="group" aria-label="Boutique">${[["rw","Récompenses"],["jars","Ma tirelire"]].map(([k,l])=>`<button data-a="j-tab" data-v="${k}" aria-pressed="${(G.shopTab||"rw")===k}">${l}</button>`).join("")}</div>`;
function vJars(){const C=jarCalc(),c=G.R.coins,L=jarOpen(C),m=MOIS[+today.slice(5,7)-1];
  const real=C.acc.filter(a=>a.known).reduce((n,a)=>n+a.bal,0),anyA=C.acc.some(a=>a.known),tot=C.free+C.inJars+real,rows=[["f","Pièces libres",C.free],["j","Dans tes bocaux",C.inJars],["r","Sur tes vrais comptes",anyA?real:null]];
  return`<section class="card"><h2>Tout ce que tu as</h2><p class="jfree"><b>${eur2(tot)}</b></p>${tot>0?`<div class="jbar" aria-hidden="true">${rows.filter(x=>x[2]>0).map(x=>`<i class="${x[0]}" style="flex-grow:${x[2]}"></i>`).join("")}</div>`:""}
  <dl class="jsum">${rows.map(x=>`<div><dt><i class="${x[0]}" aria-hidden="true"></i>${x[1]}</dt><dd>${x[2]==null?"pas encore lus":eur2(x[2])}</dd></div>`).join("")}${c.locked?`<div class="lk"><dt><i class="l" aria-hidden="true"></i>En coffre jusqu'au 1er, pas compté</dt><dd>${eur2(c.locked)}</dd></div>`:""}</dl>
  <p class="small" style="margin:10px 0 0">${C.free?"Touche un bocal pour ranger tes pièces libres. Pour les ressortir, il faut l'accord de Papa.":C.inJars?"Toutes tes pièces sont rangées. Impressionnant, presque suspect.":"Pas de pièces libres pour l'instant. Elles arrivent avec les notes et les devoirs."}</p></section>
  <section class="card"><h2>Mes bocaux</h2><div class="shelf">${L.map(q=>`<button class="jarb" data-a="j-open" data-v="${esc(q.id)}">${jarSVG(q.k,jarPct(q))}<b>${esc(q.n)}</b><span class="jn">${q.bal}${q.g?` / ${q.g}`:""}</span>${q.wait.length?`<span class="st">chez Papa</span>`:q.full?`<span class="st ok">plein</span>`:""}</button>`).join("")}
  ${L.length<JARS.MAX?`<button class="jarb add" data-a="j-new"><span class="plus" aria-hidden="true">+</span><b>Nouveau bocal</b></button>`:""}</div>${C.done.length?`<p class="small muted" style="margin:12px 0 0">Déjà offerts grâce à tes bocaux : ${C.done.map(q=>esc(q.n)).join(", ")}.</p>`:""}</section>
  <section class="card"><h2>Mes vrais comptes</h2><p class="small" style="margin:0 0 6px">Tu choisis où placer, Papa fait le virement. 1 pièce = 1 €, <b>${PLCMIN} € minimum</b> à chaque fois. ${!c.room?`Limite de ${m} atteinte, ça repart le 1er.`:c.room<PLCMIN?`Encore ${pcs(c.room)} possible${c.room>1?"s":""} en ${m}, trop peu pour placer : ça repart le 1er.`:`Encore ${pcs(c.room)} possibles en ${m}.`}</p>${c.room>=PLCMIN&&plcMax(C,c)<PLCMIN?`<p class="small" style="margin:0 0 6px">Il t'en faut ${PLCMIN} au même endroit, en pièces libres ou dans un bocal. Pour l'instant, ton maximum est ${plcMax(C,c)}.</p>`:""}
  ${C.acc.map(a=>`<div class="jacc"><div><b>${esc(a.n)}</b><span class="small">${a.known?eur2(a.bal):"solde pas encore renseigné"}${a.wait?` · ${a.wait} € en attente`:""}</span></div><button class="btn mint" data-a="j-place" data-v="${a.id}" ${plcMax(C,c)>=PLCMIN?"":"disabled"}>Placer</button></div>`).join("")}</section>`}
const jErr=t=>`<p class="jerr" id="jerr" role="alert">${t||""}</p>`;
const jAmt=(max,v,min=1)=>`<label class="f" for="jA">Combien de pièces ?</label><div class="jamt"><button type="button" class="btn" data-a="j-step" data-v="-5" aria-label="5 de moins">−5</button><input id="jA" name="amt" type="number" inputmode="numeric" min="${min}" max="${max}" value="${v}" required><button type="button" class="btn" data-a="j-step" data-v="5" aria-label="5 de plus">+5</button><button type="button" class="btn gold" data-a="j-step" data-v="all">Tout</button></div>`;
const jForm=(op,id,body,go,cls)=>`<form id="jarf" data-op="${op}" data-id="${esc(id)}">${body}${jErr()}<button class="btn ${cls||"pink"}" type="submit" style="width:100%">${go}</button><button type="button" class="btn" data-a="close" style="width:100%;margin-top:8px">Annuler</button></form>`;
const jarWord={plc:x=>`Placement de ${x.p.cost} pièces`,out:x=>`Reprise de ${x.j.amt} pièces`,buy:()=>"Achat"};
function jarDlg(id){const C=jarCalc(),q=jarOpen(C).find(x=>x.id===id);if(!q)return;const buy=q.k!=="coup",pb=q.wait.some(x=>x.j.t==="buy");
  dialog(`${jarSVG(q.k,jarPct(q),120)}<h2>${esc(q.n)}</h2><p style="margin:0"><b class="jbig">${q.bal}</b>${q.g?` / ${pcs(q.g)}`:` ${q.bal>1?"pièces":"pièce"}`}</p>${q.g&&!q.full&&!pb?`<p class="small muted" style="margin:0">Encore ${q.g-q.bal} à trouver.</p>`:""}
  ${q.k==="coup"?`<p class="small">Pour les vraies galères : téléphone cassé, billet perdu. Un manga en promo n'est pas une galère.</p>`:""}
  ${q.wait.map(x=>`<p class="small"><span class="st">chez Papa</span> ${jarWord[x.j.t](x)}</p>`).join("")}
  <div class="jbtns"><button class="btn pink" data-a="j-in" data-v="${esc(id)}" ${C.free&&!(q.g&&q.full)&&!pb?"":"disabled"}>Ranger des pièces</button>
  ${buy?`<button class="btn mint" data-a="j-buy" data-v="${esc(id)}" ${q.avail&&!pb?"":"disabled"}>Me l'offrir</button>`:""}
  <button class="btn" data-a="j-out" data-v="${esc(id)}" ${q.avail&&!pb?"":"disabled"}>${q.k==="coup"?"J'ai un coup dur":"Reprendre des pièces"}</button>
  ${buy&&!q.bal&&!q.wait.length?`<button class="btn" data-a="j-del" data-v="${esc(id)}">Supprimer le bocal</button>`:""}<button class="btn lav" data-a="close">Fermer</button></div>`)}
function jarNew(){dialog(`<h2>Nouveau bocal</h2>`+jForm("new","",`<div class="jkind" role="radiogroup" aria-label="Type de bocal">${["projet","plaisir"].map((k,i)=>`<label><input type="radio" name="k" value="${k}" ${i?"":"checked"}>${jarSVG(k,.55,72)}<b>${JARS.KIND[k].n}</b><span class="small">${i?"Une envie, bientôt":"Un truc plus gros, ça se construit"}</span></label>`).join("")}</div>
  <label class="f" for="jN">Son nom</label><input id="jN" name="n" type="text" maxlength="24" required autocomplete="off" placeholder="Ex. : Japan Expo, tablette">
  <label class="f" for="jG">Il te faut combien ? <span class="muted">(1 pièce = 1 €)</span></label><input id="jG" name="g" type="number" inputmode="numeric" min="1" max="2000" required placeholder="Ex. : 80">`,"Créer le bocal"))}
const jMsg={price:()=>"Indique un prix.",short:p=>`Il manque ${pcs(p.miss)} dans ce bocal.`,room:()=>`Tu dépasses la limite du mois : encore ${pcs(G.R.coins.room)}. Seul un projet plein peut passer au-dessus.`,year:()=>"Tu as déjà dépassé la limite 3 fois cette année. Il faut étaler, ou attendre janvier.",month:()=>"Jamais deux dépassements en deux mois de suite. Celui-ci devra attendre.",unknown:()=>"Le solde de ton compte à vue n'est pas encore connu.",floor:p=>`Au-dessus de la limite, il faut plus de ${JARS.FLOOR} € sur ton compte à vue. Tu as ${eur2(p.bal)}.`,poor:p=>`Il manque ${p.ext} €, et ton compte à vue n'a que ${eur2(p.bal)}.`};
function jarSend(rid,title,cost,note,done){const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6),doc={rewardId:rid,title:title.slice(0,80),cost,note:(note||"").trim().slice(0,300),at:new Date().toISOString(),status:"demandé"};
  if(G.sandbox){G.simP=(G.simP||[]).concat(Object.assign({id},doc,{status:"offerte",decidedAt:doc.at}));save();$("#dlg").close();refresh();toast("Essai : Papa a dit oui, tout seul.");return}
  $("#dlg").close();write("picks/"+id,r=>r.set(doc)).then(s=>{toast(s==="queued"?"Pas de réseau : ta demande partira toute seule.":done);refresh()}).catch(()=>{})}
function jarAct(a,v,b){
  if(a==="j-tab"){G.shopTab=v;render();return}
  if(a==="j-open"){jarDlg(v);return}
  if(a==="j-step"){const i=$("#jA"),mx=+i.max;i.value=v==="all"?mx:Math.max(+i.min||1,Math.min(mx,(+i.value||0)+ +v));const e=$("#jerr");if(e)e.textContent="";return}
  if(a==="j-acc"){G.db&&!G.sandbox?jarSaveAcc():toast("Quitte d'abord l'essai.");return}
  if(!mine()){toast("Mode Papa : active l'essai dans l'onglet Papa pour essayer.");return}
  const C=jarCalc(),c=G.R.coins,q=jarOpen(C).find(x=>x.id===v),re=h=>{const d=$("#dlg");if(d.open)d.close();setTimeout(()=>dialog(h),30)};
  if(a==="j-new"){jarNew();return}
  if(a==="j-in"&&q){const mx=q.g?Math.min(C.free,q.g-q.bal):C.free;re(`<h2>Ranger dans « ${esc(q.n)} »</h2><p class="small">Tu as ${pcs(C.free)} libre${C.free>1?"s":""}. Une fois rangées, il faut l'accord de Papa pour les reprendre.</p>`+jForm("in",v,jAmt(mx,Math.min(5,mx)),"Ranger"));return}
  if(a==="j-out"&&q){re(`<h2>${q.k==="coup"?"Raconte":"Reprendre des pièces"}</h2><p class="small">Papa reçoit ta demande avec la raison. S'il dit oui, elles redeviennent libres.</p>`+jForm("out",v,jAmt(q.avail,Math.min(5,q.avail))+`<label class="f" for="jR">Pourquoi ?</label><textarea id="jR" name="r" maxlength="200" rows="2" required placeholder="${q.k==="coup"?"Ex. : j'ai cassé mon écran":"Ex. : j'ai changé d'avis"}"></textarea>`,"Demander à Papa"));return}
  if(a==="j-buy"&&q){const pr=q.g&&q.full?q.g:q.avail;re(`<h2>T'offrir « ${esc(q.n)} »</h2><p class="small">Le vrai prix, tel que tu l'as vu. Ce qui reste dans le bocal redevient libre après l'achat.</p>`+jForm("buy",v,`<label class="f" for="jP">Prix en euros</label><input id="jP" name="p" type="number" inputmode="numeric" min="1" max="2000" value="${pr}" required><div id="jplan">${jarPlanHTML(C,q,pr)}</div><label class="f" for="jR">Où ça ? <span class="muted">(facultatif)</span></label><input id="jR" name="r" type="text" maxlength="200" placeholder="Magasin, site, taille…">`,"Demander à Papa","mint"));return}
  if(a==="j-place"){const S=[{id:"0",n:"Pièces libres",m:C.free}].concat(C.open.map(x=>({id:x.id,n:x.n,m:x.avail}))).filter(x=>x.m>0);const ok=S.filter(x=>Math.min(x.m,c.room)>=PLCMIN);if(!ok.length)return;const mx=Math.min(ok[0].m,c.room);
    re(`<h2>Placer sur ton ${esc(JARS.ACC[v])}</h2><p class="small">Ces pièces quittent le jeu et deviennent de vrais euros sur ton compte. Elles comptent dans la limite du mois. ${PLCMIN} € minimum.</p>`+jForm("plc",v,`<label class="f" for="jS">D'où viennent-elles ?</label><select id="jS" name="s">${S.map(x=>`<option value="${esc(x.id)}" data-m="${Math.min(x.m,c.room)}"${ok.includes(x)?"":" disabled"}>${esc(x.n)} · ${x.m}${ok.includes(x)?"":` (moins de ${PLCMIN})`}</option>`).join("")}</select>`+jAmt(mx,PLCMIN,PLCMIN),"Demander le virement","mint"));return}
  if(a==="j-del"&&q){if(b.dataset.arm!=="1"){b.dataset.arm="1";b.textContent="Supprimer pour de bon ?";return}G.play.jars=(G.play.jars||[]).filter(x=>x.id!==v);save();$("#dlg").close();render();toast("Bocal supprimé.");return}}
function jarPlanHTML(C,q,p){const r=JARS.plan(C,q,p,G.R.coins);if(!r.ok)return`<p class="jerr">${jMsg[r.why](r)}</p>`;if(!r.ext)return`<p class="small">Payé avec ${pcs(r.cost)} du bocal.</p>`;
  return`<div class="lockbox"><b>Au-dessus de la limite du mois</b><span class="small">${r.cost} € en pièces, ${r.ext} € de ton compte à vue. Il te reste ${JARS_LEFT(C)} après celui-ci cette année.</span></div>`}
const JARS_LEFT=C=>{const n=C.ext.max-C.ext.n-1;return n?`${n} dépassement${n>1?"s":""}`:"aucun dépassement"};
function jarInput(e){const f=e.target.closest&&e.target.closest("#jarf");if(!f)return;const er=$("#jerr");if(er)er.textContent="";
  if(e.target.id==="jP"){const C=jarCalc(),q=jarOpen(C).find(x=>x.id===f.dataset.id);if(q)$("#jplan").innerHTML=jarPlanHTML(C,q,e.target.value)}
  if(e.target.id==="jS"){const o=e.target.selectedOptions[0],i=$("#jA");i.max=o.dataset.m;i.value=Math.max(+i.min||1,Math.min(+i.value||1,+o.dataset.m))}}
function jarSubmit(f){if(!mine())return;const op=f.dataset.op,id=f.dataset.id,D=new FormData(f),C=jarCalc(),c=G.R.coins,q=jarOpen(C).find(x=>x.id===id),err=t=>{$("#jerr").textContent=t},n=Math.round(+D.get("amt")||0),P=G.play,J=P.jars=P.jars||[];
  if(op==="new"){const nm=String(D.get("n")||"").trim().slice(0,24),g=Math.round(+D.get("g")||0),k=D.get("k")==="plaisir"?"plaisir":"projet";if(!nm){err("Donne-lui un nom.");return}if(!(g>=1&&g<=2000)){err("Entre 1 et 2000 pièces.");return}if(jarOpen(C).length>=JARS.MAX){err("7 bocaux, c'est déjà une collection. Vides-en un d'abord.");return}
    const nid="b"+Date.now().toString(36);J.push({id:nid,k,n:nm,g,at:new Date().toISOString(),dep:[]});save();$("#dlg").close();render();toast(`Bocal « ${nm} » créé.`);setTimeout(()=>jarDlg(nid),60);return}
  if(op==="in"&&q){const mx=q.g?Math.min(C.free,q.g-q.bal):C.free;if(!(n>=1&&n<=mx)){err(mx?`Entre 1 et ${pcs(mx)}.`:"Plus rien à ranger.");return}
    let r=J.find(x=>x.id===id);if(!r){r={id:"coup",k:"coup",n:"Coup dur",g:0,at:new Date().toISOString(),dep:[]};J.push(r)}r.dep=(r.dep||[]).concat({a:n,at:new Date().toISOString()});save();$("#dlg").close();render();const full=q.g&&q.bal+n>=q.g;if(full)confetti();toast(full?`« ${q.n} » est plein. Tu l'as fait.`:`${pcs(n)} dans « ${q.n} ».`);return}
  if(op==="out"&&q){const r=String(D.get("r")||"").trim();if(!(n>=1&&n<=q.avail)){err(`Entre 1 et ${pcs(q.avail)}.`);return}if(!r){err("Explique pourquoi, même en trois mots.");return}jarSend(`j.out.${id}.${n}`,`Reprendre ${n} € du bocal « ${q.n} »`,0,r,"Demande envoyée à Papa.");return}
  if(op==="buy"&&q){const r=JARS.plan(C,q,D.get("p"),c);if(!r.ok){err(jMsg[r.why](r));return}const x=r.ext?r.acc:"";
    jarSend(`j.buy.${id}.${r.ext}.${x}`,`${q.n} : ${r.cost+r.ext} €${r.ext?`, dont ${r.ext} € du ${JARS.ACC[x]}`:""}`,r.cost,D.get("r"),"Demande envoyée à Papa.");return}
  if(op==="plc"){const s=String(D.get("s")||"0"),src=s==="0"?{avail:C.free}:C.open.find(z=>z.id===s),mx=Math.min(src?src.avail:0,c.room);if(!(n>=PLCMIN&&n<=mx)){err(!c.room?"Limite du mois atteinte.":mx<PLCMIN?`${PLCMIN} € minimum par placement : il n'y a que ${pcs(mx)} ici.`:`Entre ${PLCMIN} et ${pcs(mx)}.`);return}
    jarSend(`j.plc.${id}.${s}`,`Placer ${n} € sur le ${JARS.ACC[id]}`,n,"","Demande envoyée : Papa fera le virement.");return}}
/* début de mois : une seule fois, on propose de ranger ou de placer la tirelire */
function jarAsk(){const m=today.slice(0,7),P=G.play;if(!mine()||+today.slice(8)>7||P.jarAsk===m)return;const n=jarCalc().free;if(G.R.coins.jar<5||n<5)return;P.jarAsk=m;save();G.queue.push({kind:"save",n})}
const jarAskHTML=n=>`${jarSVG("projet",.7,110)}<h2>Nouveau mois, ${n} pièces libres</h2><p class="small">Tu peux les ranger dans un bocal, ${n<PLCMIN?"":`les placer sur un vrai compte (${PLCMIN} € minimum), `}ou les regarder. Regarder ne rapporte rien.</p><button class="btn pink" data-a="j-go" style="width:100%">Ouvrir ma tirelire</button><button class="btn" data-a="close" style="width:100%;margin-top:8px">Plus tard</button>`;
/* onglet Papa : soldes de ses vrais comptes */
function jarPapa(){const C=jarCalc();return`<section class="card"><h2>Ses vrais comptes</h2><p class="small" style="margin:0">Life OS les met à jour après chaque lecture de la banque${C.acc.some(a=>a.at)?`, la dernière le ${fr(CQ.ymd(new Date(C.acc.map(a=>a.at).sort().pop())))}`:""}. Entre deux, le jeu ajoute tout seul les placements acceptés. Jamais de numéro de compte.</p>${C.acc.map(a=>`<label class="f" for="ac-${a.id}">${a.n}</label><input id="ac-${a.id}" type="number" inputmode="decimal" step="0.01" min="0" value="${a.known?a.bal:""}" placeholder="Solde">`).join("")}<button class="btn mint" data-a="j-acc" style="width:100%;margin-top:10px">Enregistrer les soldes</button>
  ${C.list.length?`<p class="small" style="margin:12px 0 0"><b>Ses bocaux :</b> ${C.open.map(q=>`${esc(q.n)} ${q.bal}${q.g?"/"+q.g:""}`).join(" · ")||"aucun"}. Dépassements cette année : ${C.ext.n} / ${C.ext.max}.</p>`:""}</section>`}
function jarSaveAcc(){const old=G.cfg.accts||{},C=jarCalc(),o={},now=new Date().toISOString();for(const a of C.acc){const s=$("#ac-"+a.id).value.trim();if(s===""){if(old[a.id])o[a.id]=old[a.id];continue}const b=Math.round(+s*100)/100;if(!(b>=0)){toast("Solde invalide : "+a.n+".");return}o[a.id]=a.known&&b===a.bal?old[a.id]:{b,at:now}}
  write("cfg/game",r=>r.set(Object.assign({},G.cfg,{accts:o}))).then(()=>toast("Soldes enregistrés.")).catch(()=>{})}

/* ---------- actions ---------- */
let armed=null;
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="mname"){e.preventDefault();$("[data-a=mname-ok]").click()}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-a],[data-tab]");if(!b)return;
  if(b.dataset.tab){G.tab=b.dataset.tab;if(NEWTABS[G.tab]&&mine()){G.play.seenNew=G.play.seenNew||{};if(G.play.seenNew[G.tab]!==MARKV){G.play.seenNew[G.tab]=MARKV;save()}}stopGame();G.qz=null;G.mem=null;renderTabs();render();scrollTo({top:0});return}
  const a=b.dataset.a,v=b.dataset.v,P=G.play;
  if(a==="j-go"){$("#dlg").close();G.shopTab="jars";goTab("shop");return}
  if(a.startsWith("j-")){jarAct(a,v,b);return}
  if(a==="tab"){if(v==="game"){G.sub="hub";G.play.seenNew=G.play.seenNew||{};if(mine()&&G.play.seenNew.game!==MARKV){G.play.seenNew.game=MARKV;save()}}G.tab=v;renderTabs();render();scrollTo({top:0});return}
  if(["feed","hug","bath","sleep"].includes(a)){b.classList.add("press");setTimeout(()=>b.classList.remove("press"),120);act(a);return}
  if(a==="nw"){if(v==="end"){$("#dlg").close();return}newsDlg(+v);return}
  if(a==="close"){$("#dlg").close();return}
  if(a.startsWith("push-")){pushDo(a);return}
  if(a==="mascot"){if(mine()){P.seenNew=P.seenNew||{};if(P.seenNew.mascot!==MARKV){P.seenNew.mascot=MARKV;save()}}
dialog(chooseHTML(),chooseC);return}
  if(a==="mpick"){const M=MASCOTS.find(z=>z.id===v);if(M&&(v==="classic"||(P.rooms||{})[v])&&masc()!==v){if(!mine()){try{localStorage.setItem("tq-papa-room",v)}catch(e){}$("#dlg").close();render();return}P.mascot=v;P.mascotLog=(P.mascotLog||[]).concat({id:v,at:Date.now()}).slice(-60);save();toast(`${mName(v)} est de retour dans sa chambre !`)}$("#dlg").close();render();return}
  if(a==="mview"){dialog(viewHTML(v));return}
  if(a==="mtake"){if(!mine()){toast("Mode Papa : c'est elle qui choisit.");return}if(!mAvail()||!ROOMS[v]||(P.rooms||{})[v])return;P.rooms=P.rooms||{};P.rooms[v]={at:today,own:[],on:[]};P.mascot=v;P.mascotLog=(P.mascotLog||[]).concat({id:v,at:Date.now()}).slice(-60);bzRoom=null;P.seenNew=P.seenNew||{};P.seenNew.mascot=MARKV;save();G.tab="room";renderTabs();render();scrollTo({top:0});confetti();dialog(nameHTML(v));return}
  if(a==="mname"){if(!mine()){toast("Mode Papa : c'est elle qui choisit.");return}const o=mNamed(v);dialog(nameHTML(v),chooseC);const f=$("#mname");if(f&&o)f.select();return}
  if(a==="mname-ok"){if(!mine())return;const n=($("#mname").value||"").replace(/\s+/g," ").trim().slice(0,NAMEMAX);if(v==="classic")P.name=n||"Ponpoko";else{const r=(P.rooms||{})[v];if(!r)return;if(n)r.name=n;else delete r.name}save();$("#dlg").close();render();toast(n?`Enchanté, ${n} !`:"Il garde son nom de départ.");return}
  if(a==="budpet"){const m=budIn();if(!m)return;b.classList.remove("joy");void b.offsetWidth;b.classList.add("joy");hearts(b);say(pick1(BUDS[m].touch),m);return}
  if(a==="bzroom"){bzRoom=v;render();return}
  if(a==="deco"){bzRoom=v;G.tab="bazar";renderTabs();render();scrollTo({top:0});return}
  if(a==="sim"&&G.sandbox){if(v==="stars")P.stars+=200;if(v==="coins"){G.simC=(G.simC||0)+50;compute();toast("50 pièces de plus, pour l'essai.")}if(v==="lvl"){G.simLvl=(G.simLvl||0)+1;toast("Un niveau de plus, pour l'essai.")}if(v==="win"){G.simWin=true;checkProgress(false);G.simWin=false;G.simTok=(G.simTok||0)+1;if(!roomIds().length)toast("Choisis d'abord une mascotte.")}if(v==="days"){const L=roomIds().map(budOf).filter(Boolean);L.forEach(x=>x.sim=(x.sim||0)+5);toast(L.length?"5 jours passent.":"Adopte d'abord un compagnon.");checkProgress(false)}save();renderTabs();render();runQueue();return}
  if(a==="name-ok"){const n=($("#tname").value||"").trim().slice(0,16);P.name=n||"Ponpoko";save();$("#dlg").close();render();return}
  if(a==="badge"){const bd=G.R.badges.find(x=>x.id===v);dialog(`<canvas id="dlgc" width="32" height="32"></canvas><h2>${esc(bd.name)}</h2><p>${esc(bd.how)}</p><p class="small muted">${bd.got?"Obtenu"+(P.badgesAt[bd.id]?" le "+fr(P.badgesAt[bd.id]):""):"Pas encore obtenu : à toi de jouer !"}</p><button class="btn" data-a="close" style="width:100%">Fermer</button>`,c=>ART.badge(c,bd.id,bd.got));return}
  if(a==="bzcat"){bzCat=v;render();return}
  if(a==="buy"||a==="equip"){if(G.owner&&!G.sandbox){toast("Mode Papa : active l'essai pour jouer.");return}const[kind,id]=v.split(":");
    if(kind==="bud"||kind==="budfree"){const r=(P.rooms||{})[id],B=BUDS[id];if(!r||!B)return;
      if(a==="equip"){if(r.bud)r.bud.on=!r.bud.on}
      else{if(r.bud)return;if(kind==="budfree"){if(!budTokens())return;P.budGifts=(P.budGifts||0)+1}else{if(P.stars<BUD_COST)return;P.stars-=BUD_COST}
        r.bud={at:today,on:true,st:1,free:kind==="budfree"};confetti();toast(`${B.name} est arrivé dans la chambre !`);if(masc()===id){save();G.tab="room";renderTabs();render();scrollTo({top:0});return}}
      save();render();return}
    if(kind==="room"){const[m,oid]=id.split("/"),r=(P.rooms||{})[m],it=r&&ROOMS[m].find(i=>i.id===oid);if(!it)return;
      if(a==="buy"){if(it.win||r.own.includes(oid)||P.stars<it.cost)return;P.stars-=it.cost;r.own.push(oid);r.on.push(oid);G.justPut=m+":"+oid;toast("Acheté ! Il est déjà en place.")}
      else if(r.own.includes(oid)){if(r.on.includes(oid))r.on=r.on.filter(x=>x!==oid);else{r.on.push(oid);G.justPut=m+":"+oid}}save();render();return}
    if(a==="buy"){if(kind==="pet"&&ART.PET_RARE[id]&&!(G.R.unlock||{})[id])return;const cost=kind==="item"?ART.ITEMS[id].cost:kind==="pet"?(ART.PET_COST[id]||0):ART.ACC[id].cost;if(P.stars<cost)return;P.stars-=cost;(kind==="item"?P.owned:kind==="pet"?P.pets:P.accs).push(id);toast("Acheté ! Il est déjà en place.");}
    if(kind==="item"){const s=ART.ITEMS[id].slot;if(a==="equip"&&P.placed[s]===id&&s!=="theme")delete P.placed[s];else P.placed[s]=id}
    if(kind==="pet")P.pet=(a==="equip"&&P.pet===id)?null:id;if(kind==="acc")P.acc=(a==="equip"&&P.acc===id)?null:id;save();render();return}
  if(a==="gstart"){gameStart();return}
  if(a==="play"){stopGame();G.qz=null;G.mem=null;G.sub=v;if(mine()){G.play.seenNew=G.play.seenNew||{};if(G.play.seenNew["g_"+v]!==MARKV){G.play.seenNew["g_"+v]=MARKV;save()}}render();scrollTo({top:0});return}
  if(a==="arc"){stopGame();G.qz=null;G.mem=null;G.sub="hub";render();scrollTo({top:0});return}
  if(a==="tstart"){taikoStart();return}
  if(a==="sstart"){sautStart();return}
  if(a==="mstart"){memStart();return}
  if(a==="mflip"){memFlip(+v);return}
  if(a==="qstart"||a==="qagain"){G.qz=null;quizStart();return}
  if(a==="qans"){quizAns(v);return}
  if(a==="qnext"){quizNext();return}
  if(a==="mute"){G.mute=!G.mute;b.textContent=G.mute?"🔇 Son coupé":"🔊 Son";return}
  if(a==="claim"){if(G.owner&&!G.sandbox)return;P.claims=P.claims||{};P.claims[v]=new Date().toISOString();save();toast("Envoyé à Papa pour validation !");render();return}
  if(G.sandbox&&["pk-ok","pk-no","pk-back","q-ok","q-no","q-del","bud"].includes(a)){toast("Quitte d'abord l'essai : ta réponse ne partirait pas.");return}
  if(a==="pk-ok"||a==="pk-no"){if(a==="pk-no"&&armed!==b){armed=b;b.textContent="Refuser ?";setTimeout(()=>{if(armed===b){armed=null;b.textContent="Refuser"}},3000);return}armed=null;
    const p=G.picks.find(x=>x.id===v),rep=($("#rep-"+CSS.escape(v))||{}).value||"";write("picks/"+v,r=>r.set(Object.assign(strip(p),{status:a==="pk-ok"?"offerte":"refusée",reply:rep.trim(),decidedAt:new Date().toISOString()}))).then(()=>toast(a==="pk-ok"?({plc:"Placement confirmé.",out:"Pièces rendues libres."}[(JARS.parse(p.rewardId)||{}).t]||"Récompense offerte."):"Demande refusée, pièces rendues."));return}
  if(a==="pk-back"){if(armed!==b){armed=b;b.textContent="Rembourser ?";setTimeout(()=>{if(armed===b){armed=null;b.textContent="Rembourser"}},3000);return}armed=null;
    const p=G.picks.find(x=>x.id===v);if(!p||!canBack(p))return;write("picks/"+v,r=>r.set(Object.assign(strip(p),{status:"refusée",refund:true,refundedAt:new Date().toISOString(),reply:""}))).then(()=>toast("Remboursé : ses pièces lui reviennent."));return}
  if(a==="q-ok"){const q=G.quests.find(x=>x.id===v);write("quests/"+v,r=>r.set(Object.assign(strip(q),{doneAt:today}))).then(()=>toast("Objectif validé."));return}
  if(a==="q-no"){const q=G.quests.find(x=>x.id===v);write("quests/"+v,r=>r.set(Object.assign(strip(q),{refusedAt:new Date().toISOString(),claimReset:(q.claimReset||0)+1})));toast("Elle pourra le redemander.");return}
  if(a==="q-del"){if(armed!==b){armed=b;b.textContent="Supprimer ?";setTimeout(()=>{if(armed===b){armed=null;b.textContent="Supprimer"}},3000);return}armed=null;write("quests/"+v,r=>r.delete());return}
  if(a==="bud"){const n=Math.max(0,Math.min(200,+$("#bud").value||0));write("cfg/game",r=>r.set(Object.assign({},G.cfg,{budget:n}))).then(()=>toast("Budget enregistré : "+n+" € par mois."));return}
  if(a==="dev-reset"){if(armed!==b){armed=b;b.textContent="Confirmer ?";setTimeout(()=>{if(armed===b){armed=null;b.textContent="Autoriser un nouveau téléphone"}},3000);return}armed=null;G.db.post({op:"resetDevices"}).then(()=>{toast("C'est prêt : le prochain téléphone qui ouvre son lien deviendra le sien.");G.db.pull()}).catch(()=>toast("Pas de réseau, réessaie."));return}
  if(a==="sandbox"){G.sandbox=!G.sandbox;G.simLvl=0;G.simTok=0;G.simP=[];G.simC=0;if(!G.sandbox)try{localStorage.removeItem(ESSAI)}catch(e){};if(G.sandbox)save();bzRoom=null;if(!G.sandbox&&G.db)G.db.doc("play/state").get().then(s=>{G.play=Object.assign(DEF_PLAY(),s.exists?s.data():{});refresh()});renderTabs();render();return}
});
document.addEventListener("input",e=>{jarInput(e);if(e.target.id==="idM"){const n=$("#idN");if(n)n.textContent=100-e.target.value.length}});
document.addEventListener("submit",e=>{e.preventDefault();const f=e.target;if(f.id==="jarf"){jarSubmit(f);return}
  if(f.id==="pickf"){if(G.owner&&!G.sandbox){toast("Mode Papa : c'est elle qui choisit.");return}const sel=f.querySelector("input[name=rw]:checked");if(!sel){toast("Coche d'abord une récompense.");return}
    const r=G.cfg.rewards.find(x=>x.id===sel.value);if(!r)return;const title=r.title,cost=r.cost;
    if(cost>jarCalc().now){toast(tooMuch(cost));return}
    const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6),doc={rewardId:sel.value,title,cost,note:($("#note").value||"").trim().slice(0,300),at:new Date().toISOString(),status:"demandé"};
    if(G.sandbox){toast("Essai : la demande n'est pas envoyée.");return}
    write("picks/"+id,r=>r.set(doc)).then(s=>{toast(s==="queued"?"Pas de réseau : ta demande partira toute seule dès que la connexion revient.":"Demande envoyée à Papa !");confetti(.5)}).catch(()=>{});return}
  if(f.id==="idf"){if(G.owner&&!G.sandbox){toast("Mode Papa : c'est elle qui propose.");return}const title=($("#idT").value||"").trim().slice(0,80),cv=$("#idC").value,cost=Math.max(0,Math.round(+cv||0)),when=$("#idD").value||"",note=($("#idM").value||"").trim().slice(0,100);
    if(!title||cv===""){toast("Écris ton idée et propose un prix (0 si c'est gratuit).");return}
    if(cost>jarCalc().now){toast(tooMuch(cost));return}
    const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6),doc={rewardId:"idee",idea:true,title,cost,when,note,at:new Date().toISOString(),status:"demandé"};
    if(G.sandbox){toast("Essai : l'idée n'est pas envoyée.");return}
    write("picks/"+id,r=>r.set(doc)).then(s=>{toast(s==="queued"?"Pas de réseau : ton idée partira toute seule dès que la connexion revient.":"Idée envoyée à Papa !");confetti(.5);f.reset()}).catch(()=>{});return}
  if(f.id==="qf"){const t=$("#qt").value.trim();if(!t)return;const id="q"+Date.now().toString(36);write("quests/"+id,r=>r.set({title:t.slice(0,80),xp:+$("#qx").value,due:$("#qd").value||null,createdAt:new Date().toISOString()})).then(()=>{toast("Objectif ajouté.");});return}
});

/* ---------- utilitaires visuels ---------- */
function hearts(el){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;for(let i=0;i<4;i++){const h=document.createElement("i");h.className="hrt";h.textContent="♥";h.style.left=20+Math.random()*60+"%";h.style.animationDelay=i*90+"ms";el.appendChild(h);setTimeout(()=>h.remove(),1300)}}
function toast(t){document.querySelectorAll(".toast").forEach(x=>x.remove());const d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),3200)}
function dialog(html,paint,onClose){const d=$("#dlg");d.innerHTML=html;paintIcons(d);const c=d.querySelector("#dlgc");G.dlgPaint=c&&paint?()=>paint(c):null;if(c&&paint)paint(c);const h=()=>{d.removeEventListener("close",h);onClose&&onClose()};d.addEventListener("close",h);try{d.showModal()}catch(e){d.setAttribute("open","")}}
if(!("closedBy" in HTMLDialogElement.prototype))document.addEventListener("click",e=>{const d=e.target;if(!(d instanceof HTMLDialogElement)||!d.open)return;const r=d.getBoundingClientRect();if(r.top<=e.clientY&&e.clientY<=r.bottom&&r.left<=e.clientX&&e.clientX<=r.right)return;d.close()});
function floatTxt(t,neg){const w=$("#roomw")||$(".hud");if(!w)return;const s=document.createElement("span");s.className="float"+(neg?" neg":"");s.textContent=t;w.appendChild(s);setTimeout(()=>s.remove(),1700)}
function animXp(from,to){const fill=$("#xpfill"),tx=$("#xptxt");if(!fill)return;const r=G.R.rank,pf=v=>r.to?Math.max(0,Math.min(100,(v-r.from)/(r.to-r.from)*100)):100;
  fill.style.transition="none";fill.style.width=pf(Math.max(r.from,from))+"%";void fill.offsetWidth;fill.style.transition="";fill.style.width=pf(to)+"%";
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const t0=performance.now();const st=n=>{const k=Math.min(1,(n-t0)/1200),v=Math.round(from+(to-from)*(1-Math.pow(1-k,3)));tx.textContent=v+" XP"+(r.to?" / "+r.to:"");if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}
function confetti(k){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const c=$("#conf"),x=c.getContext("2d");c.width=innerWidth;c.height=innerHeight;const cols=[K.pink,K.gold,K.mint,K.lav,K.sky,K.rose];
  const P=Array.from({length:Math.round(90*(k||1))},()=>({x:innerWidth/2+(Math.random()-.5)*120,y:innerHeight*.35,vx:(Math.random()-.5)*9,vy:-Math.random()*10-3,s:4+Math.random()*5,c:cols[Math.floor(Math.random()*cols.length)],r:Math.random()*6}));
  let t0=performance.now();const f=t=>{x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=.2;x.fillStyle=p.c;x.fillRect(p.x,p.y,p.s,p.s*(.5+Math.abs(Math.sin(p.r))*.5))});if(t-t0<2200)requestAnimationFrame(f);else x.clearRect(0,0,c.width,c.height)};requestAnimationFrame(f)}

document.addEventListener("visibilitychange",()=>{if(!document.hidden&&G.ready){decay();if(G.tab==="room")updNeeds()}});
setInterval(()=>{if(G.ready&&G.tab==="room"&&!G.gameOn){decay();updNeeds()}},60000);
boot();
})();

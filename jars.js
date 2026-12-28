/* ===== Tanuki Quest V4.4 (28/12) : bocaux d'épargne et placements =====
   `play.jars` = [{id, k: coup|plaisir|projet, n: nom, g: objectif, at, dep: [{a, at}]}], écrit par le jeu ; un dépôt dans un bocal est libre.
   Tout ce qui en sort passe par une demande à Papa (`picks`), reconnue par `rewardId` (40 caractères au plus, le serveur ne change pas) :
     j.buy.<bocal>.<complément>.<compte>   acheter ce que finance le bocal (cost = pièces ; complément payé par son vrai compte)
     j.plc.<compte>.<bocal ou 0>           placer sur un vrai compte (cost = pièces ; Papa fait le virement à la main)
     j.out.<bocal>.<montant>               reprendre de l'argent d'un bocal (cost = 0)
   Règles de Papa : placements et achats comptent dans la limite du mois. Au-delà, seul un projet plein passe, le reste venant de son compte à vue,
   s'il a plus de 150 € (`FLOOR`) : 3 fois par an, jamais deux mois de suite. `cfg/game.accts` = {vue|la|lj: {b: solde, at, exp?}}, relu à la banque par Life OS ou saisi par Papa ; jamais de numéro de compte. */
const JARS=(()=>{
  const KIND={coup:{n:"Coup dur",c:"#bfe3f2"},plaisir:{n:"Plaisir",c:"#f497ae"},projet:{n:"Projet",c:"#8fd6a8"}};
  const ACC={la:"Livret A",lj:"Livret Jeune",vue:"Compte à vue"},MAX=7,YEAR=3,FLOOR=150;
  const parse=r=>{const m=String(r||"").split(".");if(m[0]!=="j")return null;return m[1]==="buy"?{t:"buy",jar:m[2],ext:Math.max(0,+m[3]||0),acc:m[4]||""}:m[1]==="plc"?{t:"plc",acc:m[2],jar:m[3]==="0"?"":m[3]}:m[1]==="out"?{t:"out",jar:m[2],amt:Math.max(0,+m[3]||0)}:null};
  const day=s=>CQ.ymd(new Date(s)),prevM=m=>{const[y,k]=m.split("-").map(Number);return k===1?(y-1)+"-12":y+"-"+String(k-1).padStart(2,"0")};
  function calc(jars,picks,accts,coins,today){
    const L=(picks||[]).filter(p=>p.status!=="refusée").map(p=>({p,j:parse(p.rewardId),ok:p.status==="offerte"})).filter(x=>x.j);
    const list=(jars||[]).map(q=>{const X=L.filter(x=>x.j.jar===q.id),bought=X.find(x=>x.j.t==="buy"&&x.ok),dep=(q.dep||[]).reduce((a,d)=>a+Math.max(0,Math.round(+d.a||0)),0);
      const out=X.reduce((a,x)=>a+(x.j.t==="out"?(x.ok?x.j.amt:0):Math.max(0,+x.p.cost||0)),0),wait=X.filter(x=>!x.ok),bal=bought?0:Math.max(0,dep-out);
      return{id:q.id,k:KIND[q.k]?q.k:"plaisir",n:q.n||KIND[q.k].n,g:Math.max(0,+q.g||0),at:q.at,bal,avail:Math.max(0,bal-wait.reduce((a,x)=>a+(x.j.t==="out"?x.j.amt:0),0)),wait,done:bought?day(bought.p.decidedAt||bought.p.at):"",full:+q.g>0&&bal>=+q.g}});
    const inJars=list.reduce((a,q)=>a+q.bal,0),free=Math.max(0,coins.purse-inJars);
    const acc=Object.keys(ACC).map(id=>{const a=(accts||{})[id],known=!!a&&a.b!=null&&isFinite(+a.b),since=known?a.at||"":"";let b=known?+a.b:0,placed=0;
      L.forEach(x=>{const w=x.p.decidedAt||x.p.at||"";if(x.ok&&x.j.t==="plc"&&x.j.acc===id){placed+=+x.p.cost||0;if(w>since)b+=+x.p.cost||0}if(x.ok&&x.j.t==="buy"&&x.j.acc===id&&w>since)b-=x.j.ext});
      return{id,n:ACC[id],known,at:since,exp:known&&a.exp!=null?+a.exp:null,bal:known?Math.max(0,Math.round(b*100)/100):null,placed,wait:L.filter(x=>!x.ok&&x.j.t==="plc"&&x.j.acc===id).reduce((a,x)=>a+(+x.p.cost||0),0)}});
    const E=L.filter(x=>x.j.t==="buy"&&x.j.ext>0).map(x=>day(x.p.at)),cm=today.slice(0,7),n=E.filter(d=>d.slice(0,4)===today.slice(0,4)).length,
      why=n>=YEAR?"year":E.some(d=>d.slice(0,7)===cm||d.slice(0,7)===prevM(cm))?"month":"";
    return{list,open:list.filter(q=>!q.done),done:list.filter(q=>q.done),inJars,free,acc,ext:{n,max:YEAR,why},now:Math.min(free,coins.room)}}
  /* achat d'un bocal au prix demandé : pièces dans la limite du mois, complément sur un vrai compte seulement pour un projet plein */
  function plan(C,q,price,coins){price=Math.round(+price||0);if(price<1)return{ok:false,why:"price"};
    if(price<=Math.min(q.avail,coins.room))return{ok:true,cost:price,ext:0};
    if(q.avail<price)return{ok:false,why:"short",miss:price-q.avail};
    if(q.k!=="projet"||!q.full)return{ok:false,why:"room"};
    if(C.ext.why)return{ok:false,why:C.ext.why};
    const ext=price-coins.room,v=C.acc.find(a=>a.id==="vue");if(!v.known)return{ok:false,why:"unknown",ext};if(!(v.bal>FLOOR))return{ok:false,why:"floor",ext,bal:v.bal};
    return v.bal>=ext?{ok:true,cost:coins.room,ext,acc:"vue",bal:v.bal}:{ok:false,why:"poor",ext,bal:v.bal}}
  return{KIND,ACC,MAX,FLOOR,parse,calc,plan}})();

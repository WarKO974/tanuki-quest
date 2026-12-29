/* ===== Tanuki Quest · moteur (partagé entre l'espace jeu et Life OS) =====
   Entrée : D = {grades, work, abs, reports} (données Pronote de Life OS, sans nom de professeur)
            P = {visits:[AAAA-MM-JJ], quests:[{id,title,xp,doneAt}], picks:[{id,title,cost,status,at}]}
            C = {start:"AAAA-MM-JJ", budget:40, rate:10, welcome:100}
   Sortie : événements datés (xp, raison, type), XP total, niveau, badges, pièces, lien Marco. */
const CQ=(()=>{
  const RANKS=[[0,"Mame-tanuki"],[150,"Kōhai"],[350,"Apprentie"],[600,"Studieuse"],[900,"Senpai"],[1250,"Kunoichi"],[1650,"Onmyōji"],[2100,"Sensei"],[2600,"Kami-chan"],[3200,"Légende"]];
  const STAGES=[[1,"bébé"],[3,"écolière"],[5,"ninja"],[7,"magicienne"],[9,"légende"]];
  const BAD=[-10,-20,-35,-50];
  const EXAM=/bac blanc|examen blanc|[ée]preuve anticip/i;
  /* V3.2.1 (11/12) : l'échéance (le bac blanc lui-même) se distingue du devoir qui la prépare ;
     « Pour le bac blanc de vendredi : retravailler… » est un devoir à cocher, pas l'épreuve */
  const PREP=/\b(pour|en vue|réviser|revoir|retravailler|travailler|préparer|relire|apporter|apprendre|faire|finir|lire)\b/i;
  const isExam=w=>{const t=String((w&&w.text)||"").trim();return EXAM.test(t)&&!PREP.test(t)&&(/^(le |la |l'|un |une )?(bac blanc|examen blanc|[ée]preuve)/i.test(t)||(w.important&&w.src==="manuel"))};
  const MENTIONS=[[/f[ée]licitations/i,120,"Félicitations"],[/compliments/i,80,"Compliments"],[/tableau d.honneur/i,60,"Tableau d'honneur"],[/encouragements/i,50,"Encouragements"]];
  const POS=/(excellent|tr[eè]s bien|tr[eè]s bon|bon trimestre|bons? r[ée]sultats|s[ée]rieu|investi|volontaire|progress|bravo|f[ée]licit|remarquable|satisfaisant|qualit[ée]|engag[ée]|assidu|active)/gi;
  const NEG=/(insuffisant|manque|bavard|d[ée]cevant|inqui[ée]tant|fragile|difficult[ée]|r[ée]agir|imp[ée]rativement|en.dessous|n[ée]glig|irr[ée]gulier|absent|inattenti|distrait|d[ée]courag)/gi;
  const SUBJ={fr:"Français",hlp:"HLP",ses:"SES",mus:"Musique",ang:"Anglais",esp:"Espagnol",es:"Ens. scientifique",math:"Maths",hg:"Histoire-géo",emc:"EMC",eps:"EPS",cho:"Chorale"};
  const pad=n=>String(n).padStart(2,"0");
  const ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
  const parse=s=>{const[y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
  const addD=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return ymd(d)};
  const monday=s=>{const d=parse(s),w=(d.getDay()+6)%7;d.setDate(d.getDate()-w);return ymd(d)};
  const term=s=>{const m=+s.slice(5,7);return m>=8&&m<=11?"T1":m===12||m<=3?"T2":"T3"};
  const sname=k=>SUBJ[k]||k||"";
  const n20=g=>g.sur?g.val/g.sur*20:g.val;
  const r1=x=>Math.round(x*10)/10;
  const norm=t=>String(t||"").toLowerCase().replace(/https?:\S+/g,"").replace(/[^a-zà-ÿ0-9]+/g," ").trim().slice(0,38);
  function rankOf(xp){let i=0;RANKS.forEach((r,k)=>{if(xp>=r[0])i=k});const nx=RANKS[i+1];return{lvl:i+1,name:RANKS[i][1],from:RANKS[i][0],to:nx?nx[0]:null,stage:STAGES.reduce((a,s)=>i+1>=s[0]?s[1]:a,"bébé")}}
  function run(D,P,C,today){
    C=Object.assign({start:"2026-12-07",budget:60,rate:10,welcome:100},C||{});P=P||{};
    const st=C.start,E=[],ev=(date,xp,why,type,o)=>{E.push(Object.assign({date,xp,why,type},o||{}))};
    ev(st,C.welcome,"Bienvenue dans Tanuki Quest !","bonus");
    /* --- devoirs et contrôles (dédoublonnés) --- */
    const seen=new Set(),work=[];
    (D.work||[]).slice().sort((a,b)=>(a.id<b.id?-1:1)).forEach(w=>{const k=w.date+"|"+w.subj+"|"+norm(w.text);if(seen.has(k))return;seen.add(k);work.push(w)});
    let lateWork=new Set();
    const examDays=new Set();
    work.forEach(w=>{if(w.date&&isExam(w))examDays.add(w.date+"|"+w.subj)});
    /* une épreuve (bac blanc…) n'est pas un devoir à cocher : passée le jour J, elle compte d'office (+30, décision de Papa du 11/12) */
    work.forEach(w=>{if(!w.date||w.date<st||w.date>today||!isExam(w))return;ev(w.date,30,"Bac blanc passé : "+sname(w.subj),"devoir",{subj:w.subj,exam:true})});
    work.forEach(w=>{if(!w.date||w.date<st||w.date>=today||isExam(w))return;const exam=false,imp=w.important||EXAM.test(w.text||"")||/examen|[ée]preuve/i.test(w.text||"");
      if(w.done){ev(w.date,exam?30:imp?10:5,exam?"Révisions du bac blanc : "+sname(w.subj):(w.kind==="controle"?"Révisé : ":"Devoir fait : ")+sname(w.subj),"devoir",{subj:w.subj,exam})}
      else if(w.kind!=="controle"){ev(w.date,-3,"Devoir non fait : "+sname(w.subj),"devoir",{subj:w.subj});lateWork.add(monday(w.date))}});
    /* --- notes --- */
    const grades=(D.grades||[]).filter(g=>g.date&&g.date>=st&&g.val!=null).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);
    let step=0,curT=null,goodRun=0,good16=0,exam12=0,good12=0,above=0,rebound=false;const notesLog=[],recMax={};
    grades.forEach(g=>{const t=g.period||term(g.date);if(t!==curT){curT=t;step=0}
      const n=r1(n20(g)),c=g.cls!=null?r1(g.sur?g.cls/g.sur*20:g.cls):null,lbl=sname(g.subj)+" "+String(n).replace(".",",")+"/20";
      const exam=EXAM.test(g.title||"")||examDays.has(g.date+"|"+g.subj);
      if(exam){ev(g.date,20,"Note du bac blanc reçue : "+sname(g.subj),"note",{subj:g.subj,exam:true});if(n>=12)exam12++}
      if(n<10){const m=BAD[Math.min(step,BAD.length-1)];step++;ev(g.date,m,(step===1?"Mauvaise note (droit à l'erreur) : ":"Mauvaise note répétée : ")+lbl,"note",{subj:g.subj,bad:true,next:BAD[Math.min(step,BAD.length-1)]});goodRun=0}
      else{/* V3.1 (décision de Papa du 11/12) : barème des bonnes notes relevé, au-dessus de 13,9 on dépasse 30 XP */let x=n>=20?150:n>=18?100:n>=17?75:n>=16?60:n>=15?45:n>=14?35:n>=13?20:n>=12?12:n>=11?5:0;if(n>=16)good16++;if(n>=12){good12++;if(step>0)rebound=true}if(exam)x*=2;
        if(x)ev(g.date,x,(exam?"Note de bac blanc (×2) : ":"Bonne note : ")+lbl,"note",{subj:g.subj});else ev(g.date,0,"Note moyenne (10) : "+lbl+" · ni gain ni perte","note",{subj:g.subj});
        if(c!=null){if(n>=c)above++;if(n>=c)ev(g.date,exam?15:10,"Au-dessus de la classe ("+String(c).replace(".",",")+")","note",{subj:g.subj});
          else{let m=-Math.min(8,Math.ceil(c-n));if(n>15)m=Math.ceil(m/2);ev(g.date,m,"Sous la moyenne de la classe ("+String(c).replace(".",",")+")"+(n>15?" · malus réduit, bonne note":""),"note",{subj:g.subj})}}
        if(n<12)goodRun=0;
        if(n>=12){goodRun++;if(goodRun%3===0)ev(g.date,20,"Série de "+goodRun+" bonnes notes d'affilée","note",{subj:g.subj});if(step>0){step--;}}
        const rk=t+"|"+g.subj;if(recMax[rk]!=null&&n>recMax[rk]&&n>=12)ev(g.date,15,"Record du trimestre en "+sname(g.subj)+" ("+String(n).replace(".",",")+")","note",{subj:g.subj})}
      {const rk=t+"|"+g.subj;recMax[rk]=Math.max(recMax[rk]==null?-1:recMax[rk],n)}
      notesLog.push({date:g.date,subj:g.subj,n,c})});
    const nextBad=BAD[Math.min(step,BAD.length-1)];
    /* --- vie scolaire --- */
    const abs=(D.abs||[]).filter(a=>a.date>=st&&a.date<=today);
    const absWeeks=new Set();
    abs.forEach(a=>{if(a.justified===false){ev(a.date,-15,"Absence non justifiée ("+a.start+"-"+a.end+")","vie");absWeeks.add(monday(a.date))}});
    /* --- bulletins --- */
    const reps=(D.reports||[]).slice().sort((a,b)=>(a.createdAt||a.id)<(b.createdAt||b.id)?-1:1);
    let prevRep=null,mentions=[];
    reps.forEach(r=>{const d=(r.createdAt||"").slice(0,10)||today;
      if(d>=st){
        if(r.avg!=null&&r.cls!=null)ev(d,r.avg>=r.cls?20:-10,"Moyenne générale "+String(r.avg).replace(".",",")+(r.avg>=r.cls?" ≥ ":" < ")+"classe","bulletin");
        if(prevRep&&prevRep.avg!=null&&r.avg!=null)ev(d,r.avg>prevRep.avg?30:r.avg<prevRep.avg?-20:0,"Moyenne générale "+(r.avg>prevRep.avg?"en hausse":r.avg<prevRep.avg?"en baisse":"stable")+" vs "+prevRep.period,"bulletin");
        const mt=MENTIONS.find(m=>m[0].test(r.mention||""));if(mt){ev(d,mt[1],"Mention : "+mt[2],"mention");mentions.push(mt[2])}
        if(/avertissement/i.test(r.mention||""))ev(d,-50,"Avertissement au bulletin","mention",{warn:true});
        (r.subjects||[]).forEach(s=>{if(s.avg!=null){if(s.avg<10)ev(d,-15,"Moyenne < 10 en "+s.name,"bulletin");else if(s.cls!=null&&s.avg>=s.cls)ev(d,10,"Moyenne ≥ classe en "+s.name,"bulletin");}
          const txt=(s.appr||"")+" "+(s.advice||"");const p=(txt.match(POS)||[]).length,q=(txt.match(NEG)||[]).length;
          if(p>q)ev(d,10,"Appréciation positive en "+s.name,"appr");else if(q>p)ev(d,-5,"Appréciation à travailler en "+s.name,"appr")});
        if(prevRep&&r.absences&&prevRep.absences){const dl=(r.absences.late||0)-(prevRep.absences.late||0);if(dl>0)ev(d,-5*dl,dl+" retard"+(dl>1?"s":"")+" sur le trimestre","vie")}}
      prevRep=r});
    /* --- semaines propres --- */
    let w=monday(st),streak=0,best=0;const lastMon=monday(today);
    while(w<lastMon){const clean=!absWeeks.has(w)&&!lateWork.has(w);
      if(clean){streak++;best=Math.max(best,streak);ev(addD(w,4),15+Math.min(50,10*(streak-1)),"Semaine propre"+(streak>1?" · série de "+streak:""),"vie",{week:w})}else streak=0;w=addD(w,7)}
    /* --- connexions quotidiennes et quêtes de vie --- */
    const visits=[...new Set(P.visits||[])].filter(v=>v>=st).sort();
    visits.forEach(v=>ev(v,2,"Connexion du jour","visite"));
    (P.quests||[]).forEach(q=>{if(q.doneAt)ev(q.doneAt.slice(0,10),+q.xp||0,"Objectif de vie : "+q.title,"vie")});
    /* --- V3.1 : défi de la semaine (un par semaine, tiré du numéro de la semaine) --- */
    const DEF=[["notes2","Deux bonnes notes","2 notes de 12 ou plus cette semaine",30],["classe","Au-dessus de la classe","1 note au-dessus de la moyenne de la classe",30],["devoirs","Devoirs au carré","Tous les devoirs de la semaine faits (au moins 2)",30],["fidele","Fidèle au poste","Ouvrir Tanuki Quest 5 jours cette semaine",25],["coupdemain","Coup de main","1 objectif de la maison validé par Papa",25]];
    const wIdx=w=>Math.round((Date.UTC(+w.slice(0,4),+w.slice(5,7)-1,+w.slice(8,10))-Date.UTC(2026,0,5))/604800000);
    /* V3.5 (21/12) : pendant les vacances scolaires de La Réunion, pas de note ni de devoir : le défi porte sur le Quiz flash.
       Jours sans cours = du lendemain du départ à la veille de la reprise (académie de La Réunion) ; surchargeable par cfg/game.vac [[début, fin]].
       Semaine de vacances = au moins 3 jours du lundi au vendredi sans cours. Quiz réussi = 4 bonnes réponses sur 5 ou plus (décision de Papa du 21/12). */
    const VAC=C.vac||[["2026-10-11","2026-10-25"],["2026-12-20","2027-01-31"],["2027-03-17","2027-03-29"],["2027-05-06","2027-05-18"],["2027-07-04","2027-08-16"],["2027-10-10","2027-10-24"],["2027-12-19","2028-01-31"],["2028-03-16","2028-03-26"],["2028-05-07","2028-05-16"],["2028-07-09","2028-08-15"]];
    const offDay=d=>VAC.some(v=>d>=v[0]&&d<=v[1]),vacWeek=w=>[0,1,2,3,4].filter(i=>offDay(addD(w,i))).length>=3;
    const QL=P.quizLog||{},QOK=4;
    const DEFV=[["quiz4","Révisions de vacances","4 jours avec un Quiz flash à 4/5 ou plus",30],["sansfaute","Sans-faute","2 jours avec un Quiz flash à 5/5",30]];
    function defi(w){const we=addD(w,6),inW=d=>d>=w&&d<=we&&d<=today;
      if(vacWeek(w)){const[id,title,desc,xp]=DEFV[((wIdx(w)%2)+2)%2],days=Object.keys(QL).filter(inW).sort(),n=id==="quiz4"?4:2,ok=days.filter(d=>+QL[d]>=(id==="quiz4"?QOK:5));
        return{id,title,desc,xp,prog:Math.min(n,ok.length),goal:n,done:ok.length>=n,doneDate:ok.length>=n?ok[n-1]:null,week:w,vac:true}}
      const due=work.filter(x=>x.date>=w&&x.date<=addD(w,4)&&!isExam(x)&&x.kind!=="controle");
      let k=((wIdx(w)%DEF.length)+DEF.length)%DEF.length;if(DEF[k][0]==="devoirs"&&due.length<2)k=(k+1)%DEF.length;
      const[id,title,desc,xp]=DEF[k];let prog=0,goal=1,doneDate=null;const hit=(arr,n)=>{goal=n;prog=Math.min(n,arr.length);if(arr.length>=n)doneDate=arr[n-1]};
      if(id==="notes2")hit(notesLog.filter(x=>inW(x.date)&&x.n>=12).map(x=>x.date).sort(),2);
      if(id==="classe")hit(notesLog.filter(x=>inW(x.date)&&x.c!=null&&x.n>=x.c).map(x=>x.date).sort(),1);
      if(id==="fidele")hit(visits.filter(inW),5);
      if(id==="coupdemain")hit((P.quests||[]).filter(q=>q.doneAt&&inW(q.doneAt.slice(0,10))).map(q=>q.doneAt.slice(0,10)).sort(),1);
      if(id==="devoirs"){goal=due.length;prog=due.filter(x=>x.done).length;const last=due.map(x=>x.date).sort().pop();if(prog===goal&&last<today)doneDate=last}
      return{id,title,desc,xp,prog,goal,done:!!doneDate,doneDate,week:w}}
    for(let w=monday(st);w<=monday(today);w=addD(w,7)){const d=defi(w);if(d.done&&d.doneDate>=st)ev(d.doneDate,d.xp,"Défi de la semaine réussi : "+d.title,"defi")}
    const challenge=defi(monday(today));
    /* --- V3.1 : compagnons rares débloqués par un exploit --- */
    let vRun=0,vBest=0,vPrev=null;visits.forEach(v=>{vRun=vPrev&&addD(vPrev,1)===v?vRun+1:1;vBest=Math.max(vBest,vRun);vPrev=v});
    E.sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);
    /* --- totaux, niveaux --- */
    let xp=0;E.forEach(e=>{xp+=e.xp;e.tot=Math.max(0,xp)});xp=Math.max(0,xp);
    const rank=rankOf(xp),wk=monday(today);
    const unlock={chouette:(D.reports||[]).some(r=>MENTIONS.some(m=>m[0].test(r.mention||""))&&!/avertissement/i.test(r.mention||"")),dragon:rank.stage==="légende",phoque:vBest>=30};
    const weekXp=E.filter(e=>e.date>=wk&&e.date<=today).reduce((a,e)=>a+e.xp,0);
    /* --- pièces : 1 pièce = 1 € = rate XP nets du mois, plafond budget/mois --- */
    const months={};E.forEach(e=>{const m=e.date.slice(0,7);months[m]=(months[m]||0)+e.xp});
    let earned=0;const coinMonths={};Object.keys(months).sort().forEach(m=>{const c=Math.min(C.budget,Math.trunc(months[m]/C.rate));coinMonths[m]=c;earned+=c});
    const spent=(P.picks||[]).filter(p=>p.status!=="refusée").reduce((a,p)=>a+Math.max(0,+p.cost||0),0);
    /* V3.6 (21/12, décision de Papa) : la moitié des pièces du mois en cours est dépensable tout de suite, l'autre moitié se débloque le 1er du mois suivant
       (elle absorbe les malus de fin de mois). Les mois passés sont acquis en entier. Rien n'est repris : ce qui a déjà été dépensé reste acquis
       et le solde ne descend jamais sous zéro. Un mois en cours négatif ne compte qu'à sa clôture. Rétroactivité : la règle part de janvier 2027 (`cfg/game.lockFrom`), décembre 2026 reste entièrement disponible.
       V3.7 (22/12, décision de Papa) : un malus se prend d'abord dans le coffre. La part dépensable est la moitié du plus haut atteint dans le mois (relevé en fin de journée) ;
       elle ne baisse que si le coffre est vide. */
    const curM=today.slice(0,7),curC=coinMonths[curM]||0,LOCK_FROM=C.lockFrom||"2027-01",lockOn=curM>=LOCK_FROM,peakC=(()=>{const D={};E.forEach(e=>{if(e.date.slice(0,7)===curM)D[e.date]=(D[e.date]||0)+e.xp});let s=0,mx=0;Object.keys(D).sort().forEach(d=>{s+=D[d];mx=Math.max(mx,s)});return Math.min(C.budget,Math.trunc(mx/C.rate))})(),free=curC>0?(lockOn?Math.min(curC,Math.floor(peakC/2)):curC):0,earnedNow=earned-curC+free;
    const nm=+curM.slice(5,7)%12+1,unlockAt=(nm===1?+curM.slice(0,4)+1:+curM.slice(0,4))+"-"+String(nm).padStart(2,"0")+"-01";
    /* --- badges --- */
    const devDone=E.filter(e=>e.type==="devoir"&&e.xp>0).length,wDone=Object.values(E.filter(e=>e.type==="devoir").reduce((a,e)=>{const m=e.date.slice(0,7);a[m]=a[m]||{d:0,n:0};a[m].n++;if(e.xp>0)a[m].d++;return a},{}));
    const lateWeeks=E.filter(e=>e.type==="vie"&&/Semaine propre/.test(e.why)).length;
    const repUp=E.some(e=>/en hausse/.test(e.why)),subjUp=E.some(e=>/Moyenne ≥ classe/.test(e.why));
    const music=(P.quests||[]).some(q=>q.doneAt&&/musi|chorale|piano|chant/i.test(q.title));
    const termClean=(()=>{const t=term(today);return!abs.some(a=>a.justified===false&&term(a.date)===t)&&E.some(e=>e.date>=st)})();
    const qDone=(P.quests||[]).filter(q=>q.doneAt).length,nVis=visits.length;
    const BA=P.badgesAt||{};
    /* V2.2 (décision de Papa du 11/12) : badges « premiers pas », faciles, pour motiver dès les premières semaines */
    const MINI=[
      ["bento","Bento du lundi","Une première semaine propre",best>=1],
      ["senbei","Senbei croustillant","Une note de 12 ou plus",good12>=1],
      ["matcha","Matcha fidèle","5 jours de connexion",nVis>=5],
      ["taiyaki","Taiyaki appliquée","5 devoirs faits à temps",devDone>=5],
      ["fuji","Mont Fuji","Une note au-dessus de la classe",above>=1],
      ["daruma","Daruma serviable","Un objectif de la maison validé par Papa",qDone>=1],
      ["mochi","Trio de mochis","3 notes de 12 ou plus",good12>=3],
      ["phoenix","Phénix","Une note de 12 ou plus après une note sous 10",rebound],
      ["koi","Koi en duo","2 semaines propres d'affilée",best>=2],
      ["ramune","Ramune pétillante","10 devoirs faits à temps",devDone>=10],
      ["maneki","Maneki-neko","3 objectifs de la maison validés",qDone>=3],
      ["hanabi","Hanabi","15 jours de connexion",nVis>=15]
    ].map(b=>({id:b[0],name:b[1],how:b[2],got:!!b[3],at:BA[b[0]]||null,mini:true}));
    const B=MINI.concat([
      ["onigiri","Onigiri Ponctuel","4 semaines propres d'affilée",best>=4],
      ["neko","Neko Studieuse","20 devoirs faits à temps",devDone>=20],
      ["sakura","Sakura en fleur","Moyenne générale en hausse au bulletin",repUp],
      ["kitsune","Kitsune Rusée","3 notes à 16 ou plus",good16>=3],
      ["dango","Dango Régulière","8 semaines propres d'affilée",best>=8],
      ["encourage","Encouragements","Mention au bulletin",mentions.includes("Encouragements")],
      ["star","Compliments","Mention au bulletin",mentions.includes("Compliments")],
      ["crown","Félicitations","Mention au bulletin",mentions.includes("Félicitations")],
      ["book","Otaku du Savoir","Une moyenne de matière au niveau de la classe",subjUp],
      ["note","Idol Chorale","Objectif musique ou chorale tenu",music],
      ["lantern","Lanterne","Trimestre sans absence non justifiée",termClean&&monday(today)>addD(st,56)],
      ["samurai","Samouraï du Bac","12 ou plus à un bac blanc",exam12>0],
      ["moon","Tsuki","100 % des devoirs d'un mois faits",wDone.some(m=>m.n>=6&&m.d===m.n)]
    ].map(b=>({id:b[0],name:b[1],how:b[2],got:!!b[3],at:BA[b[0]]||null})));
    /* --- lien avec le score de Marco (plafond ±60 / mois) --- */
    const M=[];B.filter(b=>b.got&&b.at).forEach(b=>M.push({date:b.at,pts:b.mini?5:20,why:"Badge Tanuki Quest : "+b.name}));
    E.forEach(e=>{if(e.type==="mention"&&e.xp>0)M.push({date:e.date,pts:e.xp>=120?50:e.xp>=80?30:20,why:e.why});
      if(e.warn)M.push({date:e.date,pts:-30,why:"Avertissement au bulletin"});
      if(e.type==="vie"&&/Absence non justifiée/.test(e.why))M.push({date:e.date,pts:-10,why:"Lycée : "+e.why});
      if(e.bad)M.push({date:e.date,pts:-5,why:"Lycée : "+e.why})});
    const MM={};M.forEach(m=>{const k=m.date.slice(0,7);MM[k]=MM[k]||{p:0,n:0};if(m.pts>0){const r=Math.max(0,60-MM[k].p);m.pts=Math.min(m.pts,r);MM[k].p+=m.pts}else{const r=Math.max(0,60-MM[k].n);m.pts=-Math.min(-m.pts,r);MM[k].n+=-m.pts}});
    return{vacToday:offDay(today),challenge,unlock,visitBest:vBest,events:E,xp,rank,weekXp,nextBad,badStep:step,streak,best,badges:B,coins:(()=>{/* V3.8 (22/12, décision de Papa) : au plus C.budget pièces dépensées par mois (mois de la demande, refus exclus).
       Ce qui reste des mois passés est dans la tirelire (`jar`) ; on dépense d'abord les pièces du mois (`pocket`), puis la tirelire.
       `purse` = pièces disponibles en tout, `room` = marge sous la limite du mois, `balance` = ce qui est dépensable maintenant. */
      const purse=Math.max(0,earnedNow-spent),tot=Math.max(0,earned-spent),mOf=p=>p.at?ymd(new Date(p.at)).slice(0,7):curM;
      const spentM=(P.picks||[]).filter(p=>p.status!=="refusée"&&mOf(p)===curM).reduce((a,p)=>a+Math.max(0,+p.cost||0),0);
      const jar=Math.min(purse,Math.max(0,Math.max(0,earned-curC-(spent-spentM))-Math.max(0,spentM-free))),room=Math.max(0,C.budget-spentM);
      return{earned,spent,balance:Math.min(purse,room),purse,jar,pocket:purse-jar,spentM,room,over:spentM>C.budget,total:tot,month:curC,free,locked:Math.max(0,tot-purse),unlockAt,lockOn,lockFrom:LOCK_FROM,cap:C.budget}})(),marco:M.filter(m=>m.pts),visits,start:st}}
  return{run,isExam,RANKS,rankOf,SUBJ,BAD,sname,ymd,addD,monday}})();
if(typeof module!=="undefined")module.exports=CQ;

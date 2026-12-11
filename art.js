/* ===== Tanuki Quest · pixel art (dessiné au pixel près sur des canvas basse résolution, agrandis sans lissage) ===== */
const ART=(()=>{
  const K={ink:"#3d2f5b",fur:"#b9825a",fur2:"#8f5f3e",mask:"#5a3f2e",cream:"#fbe8c8",white:"#fffdf6",pink:"#f48fb1",blush:"#ff9fb8",rose:"#e0527d",lav:"#b7a4e6",lav2:"#e4dcfa",mint:"#9edfc0",gold:"#f6c445",sky:"#bfe6ff",leaf:"#6cc287",leaf2:"#3f9a63",wood:"#d9a066",wood2:"#a86f3f",red:"#e85d75",navy:"#3d4b8f",cloud:"#ffffff",yellow:"#fff4c8"};
  let X=null;
  const R=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
  const D=(cx,cy,rx,ry,c)=>{X.fillStyle=c;for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/(ry*ry+.01))));X.fillRect(Math.round(cx-w),Math.round(cy+y),w*2+1,1)}};
  const O=(cx,cy,rx,ry,c,fill)=>{D(cx,cy,rx+1,ry+1,K.ink);D(cx,cy,rx,ry,fill||c)};
  const use=x=>{X=x;x.imageSmoothingEnabled=false};
  /* ---------- tanuki ---------- */
  function tanuki(x,y,o){o=o||{};const st=o.stage||"bébé",mood=o.mood||"happy",blink=o.blink,sleep=o.sleep,s=st==="bébé"?0:1,t=o.t||0;
    const by=y+(o.bob?1:0);
    /* queue rayée */
    const sw=Math.round(Math.sin(t/300)*1.5);
    O(x+11+sw,by+19,4,3,0,K.fur);R(x+9+sw,by+18,2,3,K.mask);R(x+13+sw,by+18,1,3,K.mask);
    /* corps */
    O(x,by+18,7+s,6,0,K.fur);D(x,by+19,4+s,4,K.cream);
    /* pattes */
    R(x-6-s,by+23,4,2,K.mask);R(x+3+s,by+23,4,2,K.mask);
    /* bras */
    if(mood==="cheer"){R(x-10-s,by+11,3,5,K.fur2);R(x+8+s,by+11,3,5,K.fur2)}else{R(x-8-s,by+16,3,4,K.fur2);R(x+6+s,by+16,3,4,K.fur2)}
    /* tenue selon le stade */
    if(st==="écolière"||st==="ninja"||st==="magicienne"||st==="légende"){R(x-4,by+13,9,2,K.navy);R(x-1,by+15,3,2,K.red)}
    /* tête */
    const hx=x,hy=by+5,hr=st==="bébé"?10:9;
    /* oreilles */
    O(hx-7,hy-7,3,3,0,K.fur2);O(hx+7,hy-7,3,3,0,K.fur2);D(hx-7,hy-7,1,1,K.pink);D(hx+7,hy-7,1,1,K.pink);
    O(hx,hy,hr,hr-2,0,K.fur);
    /* masque de tanuki */
    D(hx-4,hy+1,4,3,K.mask);D(hx+4,hy+1,4,3,K.mask);D(hx,hy+4,4,3,K.cream);R(hx-2,hy-6,5,3,K.cream);
    /* yeux */
    if(sleep||blink){R(hx-6,hy+1,3,1,K.white);R(hx+3,hy+1,3,1,K.white)}
    else if(mood==="happy"||mood==="cheer"){R(hx-6,hy+1,1,1,K.white);R(hx-5,hy,1,1,K.white);R(hx-4,hy+1,1,1,K.white);R(hx+3,hy+1,1,1,K.white);R(hx+4,hy,1,1,K.white);R(hx+5,hy+1,1,1,K.white)}
    else{R(hx-6,hy,3,3,K.white);R(hx+3,hy,3,3,K.white);R(hx-5,hy+1,2,2,K.ink);R(hx+4,hy+1,2,2,K.ink);R(hx-5,hy,1,1,K.white);R(hx+4,hy,1,1,K.white)}
    /* nez, bouche, joues */
    R(hx-1,hy+3,3,2,K.ink);
    if(mood==="sad"){R(hx-2,hy+6,1,1,K.ink);R(hx-1,hy+5,3,1,K.ink);R(hx+2,hy+6,1,1,K.ink)}
    else{R(hx-2,hy+5,1,1,K.ink);R(hx-1,hy+6,3,1,K.ink);R(hx+2,hy+5,1,1,K.ink)}
    R(hx-9,hy+4,2,1,K.blush);R(hx+8,hy+4,2,1,K.blush);
    /* accessoires de stade */
    if(st==="écolière"){R(hx+4,hy-9,2,2,K.rose);R(hx+2,hy-10,2,2,K.red);R(hx+6,hy-10,2,2,K.red)}
    if(st==="ninja"){R(hx-9,hy-4,19,2,K.red);R(hx+10,hy-4+(Math.sin(t/200)>0?0:1),4,1,K.red);R(hx+11,hy-2,3,1,K.red)}
    if(st==="magicienne"||st==="légende"){R(hx-1,hy-11,3,3,K.leaf);R(hx,hy-13,1,2,K.leaf2);R(hx+2,hy-12,2,1,K.leaf2)}
    if(st==="légende"){R(hx-5,hy-10,11,2,K.gold);R(hx-5,hy-12,1,2,K.gold);R(hx,hy-13,1,3,K.gold);R(hx+5,hy-12,1,2,K.gold)}
    /* accessoire du bazar */
    const a=o.acc;
    if(a==="lunettes"){R(hx-7,hy,5,1,K.ink);R(hx+2,hy,5,1,K.ink);R(hx-7,hy+3,5,1,K.ink);R(hx+2,hy+3,5,1,K.ink);R(hx-7,hy,1,4,K.ink);R(hx-3,hy,1,4,K.ink);R(hx+2,hy,1,4,K.ink);R(hx+6,hy,1,4,K.ink);R(hx-2,hy+1,4,1,K.ink)}
    if(a==="echarpe"){R(x-6,by+11,13,3,K.pink);R(x+3,by+13,3,5,K.pink);R(x+3,by+17,3,1,K.rose)}
    if(a==="casque"){R(hx-10,hy-2,2,6,K.lav);R(hx+9,hy-2,2,6,K.lav);R(hx-8,hy-9,17,2,K.ink)}
    if(a==="sorciere"){R(hx-9,hy-8,19,2,K.navy);R(hx-5,hy-11,11,3,K.navy);R(hx-3,hy-14,7,3,K.navy);R(hx-1,hy-17,4,3,K.navy);R(hx-5,hy-10,11,1,K.gold)}
    if(a==="fleur"){R(hx-8,hy-8,3,3,K.pink);R(hx-7,hy-7,1,1,K.gold)}
    if(a==="couronne_fleurs"){for(let i=-8;i<=8;i+=4){R(hx+i,hy-9,3,3,[K.pink,K.white,K.lav,K.gold,K.pink][(i+8)/4]);}}
    if(sleep){const z=Math.floor(t/500)%3;X.fillStyle=K.lav;["Z","z","z"].forEach((c,i)=>{if(i<=z)R(hx+11+i*4,hy-8-i*4,3,1,K.lav),R(hx+13+i*4,hy-7-i*4,1,1,K.lav),R(hx+11+i*4,hy-6-i*4,3,1,K.lav)})}
    if(mood==="cheer"||o.sparkle){const k=Math.floor(t/150)%4;[[-14,-6],[13,-9],[-12,8],[15,6]].forEach((p,i)=>{if((i+k)%2===0){R(hx+p[0],hy+p[1]-1,1,3,K.gold);R(hx+p[0]-1,hy+p[1],3,1,K.gold)}})}
  }
  /* ---------- compagnons ---------- */
  const PETS={
    neko:{name:"Neko",c:"#c9b6f0",d:(x,y,t)=>{O(x,y+4,5,4,0,"#c9b6f0");O(x,y-2,5,4,0,"#c9b6f0");R(x-5,y-7,2,3,"#c9b6f0");R(x+4,y-7,2,3,"#c9b6f0");R(x-3,y-2,1,1,K.ink);R(x+2,y-2,1,1,K.ink);R(x,y,1,1,K.pink);R(x+5+(Math.sin(t/250)>0?1:0),y+2,2,5,"#c9b6f0")}},
    usagi:{name:"Usagi",c:"#fff",d:(x,y)=>{O(x,y+4,5,4,0,K.white);O(x,y-2,5,4,0,K.white);R(x-3,y-11,2,6,K.white);R(x+2,y-11,2,6,K.white);R(x-3,y-10,1,4,K.pink);R(x+3,y-10,1,4,K.pink);R(x-3,y-2,1,1,K.ink);R(x+2,y-2,1,1,K.ink);R(x-5,y,2,1,K.blush);R(x+4,y,2,1,K.blush)}},
    kitsune:{name:"Kitsune",c:"#f39a4a",d:(x,y,t)=>{O(x+6,y+4,4,2,0,"#f39a4a");R(x+9,y+3,2,2,K.white);O(x,y+4,5,4,0,"#f39a4a");O(x,y-2,5,4,0,"#f39a4a");R(x-5,y-8,2,4,"#f39a4a");R(x+4,y-8,2,4,"#f39a4a");D(x,y,3,2,K.white);R(x-3,y-2,2,1,K.ink);R(x+2,y-2,2,1,K.ink);R(x,y,1,1,K.ink)}},
    panda:{name:"Panda roux",c:"#d4572e",d:(x,y)=>{O(x,y+4,5,4,0,"#c4502b");O(x,y-2,6,4,0,"#d4572e");R(x-6,y-6,3,3,K.white);R(x+4,y-6,3,3,K.white);D(x,y,3,2,K.white);R(x-3,y-2,1,1,K.ink);R(x+3,y-2,1,1,K.ink);R(x,y,1,1,K.ink)}},
    axolotl:{name:"Axolotl",c:"#ffb6d0",d:(x,y,t)=>{O(x,y+3,6,3,0,"#ffb6d0");O(x,y-2,5,4,0,"#ffb6d0");[-7,-6,5,6].forEach((dx,i)=>R(x+dx,y-5+i%2*3,2,1,K.rose));R(x-3,y-2,1,1,K.ink);R(x+2,y-2,1,1,K.ink);R(x-1,y,3,1,K.ink)}},
    shiba:{name:"Shiba",c:"#e8a25c",d:(x,y)=>{O(x,y+4,5,4,0,"#e8a25c");O(x,y-2,5,4,0,"#e8a25c");R(x-5,y-7,2,3,"#e8a25c");R(x+4,y-7,2,3,"#e8a25c");D(x,y+1,3,2,K.cream);R(x-3,y-2,1,1,K.ink);R(x+2,y-2,1,1,K.ink);R(x,y,1,1,K.ink);O(x+6,y+1,2,2,0,"#e8a25c")}},
    pingu:{name:"Pingouin",c:"#3d4b8f",d:(x,y)=>{O(x,y+2,5,6,0,K.navy);D(x,y+3,3,4,K.white);R(x-3,y-2,1,1,K.white);R(x+2,y-2,1,1,K.white);R(x-1,y,3,1,K.gold);R(x-4,y+8,3,1,K.gold);R(x+2,y+8,3,1,K.gold)}}
  };
  /* ---------- objets de décor ---------- */
  const ITEMS={
    /* emplacement : wallL, sill, shelf, floorL, floorR, rug, ceil, theme */
    poster_manga:{slot:"wallL",name:"Poster shōjo",cost:20,d:()=>{R(14,18,18,24,K.ink);R(15,19,16,22,K.pink);D(23,27,4,4,K.white);R(19,35,8,2,K.white);R(17,39,12,1,K.rose)}},
    poster_etoile:{slot:"wallL",name:"Poster étoiles",cost:20,d:()=>{R(14,18,18,24,K.ink);R(15,19,16,22,K.navy);[[18,23],[26,26],[21,32],[28,36],[18,38]].forEach(p=>{R(p[0],p[1]-1,1,3,K.gold);R(p[0]-1,p[1],3,1,K.gold)})}},
    poster_effort:{slot:"wallL",name:"Calligraphie « Effort »",cost:30,d:()=>{R(16,16,14,28,K.ink);R(17,17,12,26,K.white);R(19,20,8,1,K.ink);R(22,20,1,8,K.ink);R(19,24,8,1,K.ink);R(20,30,6,1,K.ink);R(22,30,1,8,K.ink);R(19,36,8,1,K.ink);R(21,41,4,1,K.red)}},
    cactus:{slot:"sill",name:"Mini cactus",cost:10,d:()=>{R(72,40,6,4,K.wood2);R(74,33,3,7,K.leaf2);R(72,35,2,3,K.leaf2);R(77,34,2,3,K.leaf2);R(75,32,1,1,K.pink)}},
    bonsai:{slot:"sill",name:"Bonsaï",cost:35,d:()=>{R(70,41,9,3,K.wood2);R(74,36,1,5,K.wood2);D(74,34,5,2,K.leaf2);D(71,36,2,1,K.leaf)}},
    sakura_pot:{slot:"sill",name:"Branche de sakura",cost:25,d:()=>{R(72,38,5,6,K.lav);R(74,30,1,8,K.wood2);[[72,30],[77,32],[73,34],[76,28]].forEach(p=>R(p[0],p[1],2,2,K.pink))}},
    mangas:{slot:"shelf",name:"Étagère de mangas",cost:30,d:()=>{R(126,40,26,30,K.wood2);R(127,41,24,28,K.wood);R(127,54,24,2,K.wood2);["#f48fb1","#b7a4e6","#9edfc0","#f6c445","#e85d75","#7fb3ff","#f48fb1","#9edfc0"].forEach((c,i)=>{R(128+i*3,44,2,9,c);R(128+i*3,57,2,10,["#f6c445","#e85d75","#7fb3ff","#f48fb1"][i%4])})}},
    plante:{slot:"floorL",name:"Plante verte",cost:0,d:()=>{R(10,82,10,10,K.wood2);R(11,83,8,8,K.wood);D(15,74,6,6,K.leaf);D(12,70,3,4,K.leaf2);D(18,71,3,4,K.leaf2)}},
    lampe_lave:{slot:"floorL",name:"Lampe à lave",cost:40,d:(t)=>{R(11,86,8,6,K.navy);R(12,70,6,16,K.lav2);const k=Math.floor(t/400)%3;D(15,76+k*2,2,2,K.pink);D(14,82-k,1,1,K.pink);R(11,68,8,2,K.navy)}},
    guitare:{slot:"floorL",name:"Guitare",cost:60,d:()=>{D(15,84,6,6,K.wood);D(15,76,4,4,K.wood);R(14,60,2,16,K.wood2);R(13,58,4,3,K.ink);D(15,82,2,2,K.wood2)}},
    kotatsu:{slot:"floorR",name:"Kotatsu",cost:80,d:()=>{R(110,78,34,4,K.wood2);R(108,82,38,10,K.pink);R(108,88,38,2,K.rose);D(126,76,4,2,"#f39a4a")}},
    zabuton:{slot:"floorR",name:"Coussin zabuton",cost:25,d:()=>{R(116,86,22,6,K.lav);R(117,87,20,4,K.lav2);R(126,88,2,2,K.gold)}},
    aquarium:{slot:"floorR",name:"Aquarium",cost:70,d:(t)=>{R(112,70,28,20,K.ink);R(113,71,26,18,"#9fd8ff");const f=Math.floor(t/200)%20;R(115+f,78,4,2,"#f39a4a");R(119+f,78,1,1,K.ink);R(130-f/2,83,3,2,K.gold);R(113,86,26,3,"#f2d79a");R(110,90,32,2,K.wood2)}},
    tapis_rose:{slot:"rug",name:"Tapis rose",cost:0,d:()=>{D(80,94,30,4,K.pink);D(80,94,26,3,K.pink.replace("f48fb1","ffc2d6"))}},
    tapis_nuage:{slot:"rug",name:"Tapis nuage",cost:30,d:()=>{D(70,94,14,4,K.white);D(88,93,16,5,K.white);D(80,96,24,3,K.white)}},
    tapis_damier:{slot:"rug",name:"Tapis damier",cost:30,d:()=>{for(let i=0;i<10;i++)for(let j=0;j<3;j++)R(56+i*5,91+j*3,5,3,(i+j)%2?K.lav:K.white)}},
    lanterne:{slot:"ceil",name:"Lanterne en papier",cost:25,d:(t)=>{const s=Math.round(Math.sin(t/600));R(80+s,0,1,8,K.ink);D(80+s,13,5,6,K.red);R(76+s,8,9,1,K.ink);R(76+s,18,9,1,K.ink);R(79+s,12,3,3,K.gold)}},
    guirlande:{slot:"ceil",name:"Guirlande lumineuse",cost:30,d:(t)=>{for(let i=0;i<16;i++){const x=6+i*10,y=4+Math.round(Math.sin(i)*2);R(x,y,1,1,K.ink);R(x,y+1,2,2,[K.gold,K.pink,K.mint,K.lav][(i+Math.floor(t/500))%4])}}},
    mobile_etoiles:{slot:"ceil",name:"Mobile étoiles",cost:35,d:(t)=>{[[60,10],[80,16],[100,12]].forEach((p,i)=>{const s=Math.round(Math.sin(t/500+i));R(p[0],0,1,p[1],K.ink);R(p[0]+s,p[1]-1,1,3,K.gold);R(p[0]-1+s,p[1],3,1,K.gold)})}},
    theme_creme:{slot:"theme",name:"Murs crème",cost:0,wall:"#fff1c1",wall2:"#ffe59a",floor:"#f6d7ee",floor2:"#e9c4e4"},
    theme_lavande:{slot:"theme",name:"Murs lavande",cost:40,wall:"#e8e0ff",wall2:"#d3c7fb",floor:"#fff1c1",floor2:"#f3e1a6"},
    theme_menthe:{slot:"theme",name:"Murs menthe",cost:40,wall:"#dcf5e8",wall2:"#c2ecd6",floor:"#ffe0ea",floor2:"#ffc9da"},
    theme_nuit:{slot:"theme",name:"Nuit étoilée",cost:60,wall:"#46407a",wall2:"#3a3468",floor:"#6b5fa8",floor2:"#5c5196",night:true}
  };
  const ACC={lunettes:{name:"Lunettes rondes",cost:40},echarpe:{name:"Écharpe rose",cost:40},casque:{name:"Casque audio",cost:60},fleur:{name:"Fleur dans les cheveux",cost:30},couronne_fleurs:{name:"Couronne de fleurs",cost:70},sorciere:{name:"Chapeau de sorcière",cost:90}};
  const PET_COST={neko:60,usagi:60,shiba:80,kitsune:100,panda:120,axolotl:120,pingu:90};
  /* ---------- la chambre ---------- */
  function room(cv,S){use(cv.getContext("2d"));const W=cv.width,H=cv.height,t=S.t||0,th=ITEMS[S.placed.theme]||ITEMS.theme_creme,pl=S.placed;
    R(0,0,W,H,th.wall);for(let x=0;x<W;x+=8)R(x,0,4,62,th.wall2);
    R(0,62,W,2,K.ink);R(0,64,W,H-64,th.floor);for(let i=0;i<W;i+=10)for(let j=64;j<H;j+=10)if(((i+j)/10)%2)R(i,j,10,10,th.floor2);
    /* fenêtre */
    R(52,12,48,32,K.ink);const night=th.night||S.night;R(54,14,44,28,night?"#2d2a5a":K.sky);
    if(night){[[60,18],[70,26],[88,20],[93,32],[64,34]].forEach(p=>R(p[0],p[1],1,1,K.gold));D(86,24,3,3,K.yellow)}
    else{const c=Math.floor(t/200)%60;D(58+c%40,22,5,2,K.cloud);D(62+c%40,20,3,2,K.cloud);D(80,32,4,2,K.cloud)}
    R(75,14,2,28,K.ink);R(54,27,44,2,K.ink);R(48,10,4,36,K.pink);R(100,10,4,36,K.pink);R(50,44,52,2,K.wood2);
    /* cadre cœur */
    R(108,18,14,12,K.ink);R(109,19,12,10,K.white);R(112,22,2,2,K.pink);R(116,22,2,2,K.pink);R(112,23,6,2,K.pink);R(113,25,4,1,K.pink);R(114,26,2,1,K.pink);
    [pl.wallL,pl.sill,pl.shelf].forEach(k=>{if(ITEMS[k])ITEMS[k].d(t)});
    if(!ITEMS[pl.shelf]){R(126,40,26,30,K.wood2);R(127,41,24,28,K.wood);R(127,54,24,2,K.wood2);[["#7fb3ff",128],["#f48fb1",131],["#9edfc0",134]].forEach(b=>R(b[1],44,2,9,b[0]));R(140,60,8,8,K.pink);R(143,62,2,2,K.white)}
    [pl.rug,pl.floorL,pl.floorR,pl.ceil].forEach(k=>{if(ITEMS[k])ITEMS[k].d(t)});
    if(!S.hide&&S.pet&&PETS[S.pet])PETS[S.pet].d(108+(pl.floorR?-10:0),84,t);
    if(!S.hide)tanuki(80,62,{stage:S.stage,mood:S.mood,blink:S.blink,sleep:S.sleep,bob:S.bob,t,acc:S.acc,sparkle:S.sparkle});
    if(S.hearts){S.hearts.forEach(h=>{const y=Math.round(h.y);R(h.x,y,2,1,K.pink);R(h.x+3,y,2,1,K.pink);R(h.x,y+1,5,1,K.pink);R(h.x+1,y+2,3,1,K.pink);R(h.x+2,y+3,1,1,K.pink)})}
    if(S.bubbles){S.bubbles.forEach(b=>{D(b.x,Math.round(b.y),2,2,K.white);R(b.x-1,Math.round(b.y)-1,1,1,K.sky)})}
    if(S.food){D(96,82,4,3,K.white);R(93,83,7,2,K.ink)}
  }
  /* ---------- icônes de badge (32 × 32) ---------- */
  const BADGE={
    /* V2.2 : badges « premiers pas » */
    bento:(on)=>{R(4,9,24,17,K.ink);R(5,10,22,15,on?"#e85d75":"#ccc");R(7,12,9,11,on?K.white:"#eee");R(17,12,8,5,on?K.leaf:"#bbb");R(17,18,8,5,on?K.gold:"#ddd");R(10,15,3,3,on?K.red:"#aaa")},
    senbei:(on)=>{O(16,16,11,11,0,on?"#d9a066":"#ccc");D(16,16,8,8,on?"#c98a4e":"#bbb");R(9,14,14,4,on?K.ink:"#999");R(12,10,2,2,on?"#a86f3f":"#aaa");R(19,21,2,2,on?"#a86f3f":"#aaa")},
    matcha:(on)=>{R(7,12,18,13,K.ink);R(8,13,16,11,on?K.white:"#eee");R(8,13,16,3,on?K.leaf2:"#bbb");R(24,15,4,6,K.ink);R(25,16,2,4,on?K.white:"#eee");R(12,5,2,5,on?"#cfe9d8":"#ddd");R(17,4,2,6,on?"#cfe9d8":"#ddd")},
    taiyaki:(on)=>{const c=on?"#e0a24e":"#ccc";O(14,16,9,6,0,c);R(22,11,3,11,K.ink);R(23,12,4,9,c);R(8,14,2,2,K.ink);R(12,18,6,1,on?"#a86f3f":"#aaa");R(12,14,6,1,on?"#a86f3f":"#aaa")},
    fuji:(on)=>{R(2,26,28,2,K.ink);for(let i=0;i<15;i++)R(15-i,11+i,2*i+3,1,K.ink);for(let i=0;i<14;i++)R(16-i,12+i,2*i+1,1,on?"#6f86c9":"#bbb");for(let i=0;i<5;i++)R(16-i,12+i,2*i+1,1,on?"#e8eeff":"#eee");D(25,7,3,3,on?K.red:"#ccc")},
    daruma:(on)=>{O(16,17,10,11,0,on?K.red:"#ccc");D(16,15,6,5,on?K.white:"#eee");R(12,14,2,2,K.ink);R(18,14,2,2,K.ink);R(14,19,4,1,K.ink);R(10,24,12,2,on?K.gold:"#bbb")},
    mochi:(on)=>{R(15,3,2,26,on?K.wood2:"#aaa");O(16,9,5,4,0,on?K.white:"#eee");O(16,17,5,4,0,on?K.pink:"#ddd");O(16,25,5,4,0,on?K.lav:"#ccc");R(14,9,1,1,K.ink);R(17,9,1,1,K.ink)},
    phoenix:(on)=>{const c=on?"#f39a4a":"#ccc",d=on?K.red:"#bbb";R(14,6,4,4,c);R(12,10,8,10,c);R(4,10,8,3,d);R(20,10,8,3,d);R(6,13,6,3,c);R(20,13,6,3,c);R(13,20,2,8,d);R(17,20,2,8,d);R(15,7,1,1,K.ink);R(18,8,2,1,on?K.gold:"#aaa")},
    koi:(on)=>{O(11,12,6,4,0,on?K.white:"#eee");R(8,11,3,2,on?K.red:"#bbb");R(17,11,4,3,on?K.white:"#eee");O(21,21,6,4,0,on?"#f39a4a":"#ccc");R(11,21,4,3,on?"#f39a4a":"#ccc");R(7,11,1,1,K.ink);R(25,20,1,1,K.ink)},
    ramune:(on)=>{R(11,4,10,24,K.ink);R(12,5,8,22,on?K.sky:"#ddd");R(12,12,8,4,on?"#6f86c9":"#bbb");D(16,9,2,2,on?K.mint:"#eee");R(14,20,1,1,K.white);R(17,23,1,1,K.white);R(15,17,1,1,K.white)},
    maneki:(on)=>{const c=on?K.white:"#eee";O(16,19,9,8,0,c);O(16,10,7,6,0,c);R(9,3,3,5,c);R(20,3,3,5,c);R(23,8,4,7,c);R(13,9,2,2,K.ink);R(18,9,2,2,K.ink);R(10,16,12,2,on?K.red:"#bbb");D(16,19,2,2,on?K.gold:"#ccc")},
    hanabi:(on)=>{const c=on?K.gold:"#ccc",p=on?K.pink:"#ddd";[[0,-10],[7,-7],[10,0],[7,7],[0,10],[-7,7],[-10,0],[-7,-7]].forEach((v,i)=>{R(16+v[0]-1,16+v[1]-1,3,3,i%2?p:c);R(16+v[0]/2,16+v[1]/2,1,1,i%2?p:c)});D(16,16,2,2,on?K.white:"#eee")},
    onigiri:(on)=>{O(16,17,10,9,0,on?K.white:"#ddd");R(11,22,11,6,on?K.ink:"#999");R(13,15,2,2,K.ink);R(18,15,2,2,K.ink);R(15,18,3,1,on?K.rose:"#999")},
    neko:(on)=>{const c=on?"#c9b6f0":"#ccc";O(16,18,10,8,0,c);R(7,6,4,6,c);R(21,6,4,6,c);R(11,16,2,2,K.ink);R(19,16,2,2,K.ink);R(15,19,3,1,on?K.pink:"#999");R(8,20,3,1,on?K.blush:"#bbb");R(21,20,3,1,on?K.blush:"#bbb")},
    sakura:(on)=>{const c=on?K.pink:"#ccc";[[16,8],[24,14],[21,23],[11,23],[8,14]].forEach(p=>O(p[0],p[1],4,4,0,c));D(16,16,3,3,on?K.gold:"#aaa")},
    kitsune:(on)=>{const c=on?"#f39a4a":"#ccc";O(16,18,10,8,0,c);R(6,4,4,9,c);R(22,4,4,9,c);D(16,22,5,3,K.white);R(10,16,3,1,K.ink);R(19,16,3,1,K.ink);R(15,20,2,2,K.ink)},
    dango:(on)=>{R(15,2,2,28,on?K.wood2:"#aaa");O(16,8,5,4,0,on?K.pink:"#ddd");O(16,16,5,4,0,on?K.white:"#eee");O(16,24,5,4,0,on?K.mint:"#ccc")},
    encourage:(on)=>{R(8,4,2,26,K.ink);R(10,5,16,12,on?K.red:"#ccc");D(17,11,3,3,on?K.white:"#eee")},
    star:(on)=>{const c=on?K.gold:"#ccc";R(14,4,4,6,c);R(4,12,24,5,c);R(8,17,16,4,c);R(7,21,7,6,c);R(18,21,7,6,c);R(13,13,2,2,K.ink);R(18,13,2,2,K.ink)},
    crown:(on)=>{const c=on?K.gold:"#ccc";R(5,12,22,14,c);R(5,6,4,6,c);R(14,4,4,8,c);R(23,6,4,6,c);R(9,18,4,4,on?K.red:"#aaa");R(19,18,4,4,on?K.mint:"#aaa");R(5,24,22,2,K.ink)},
    book:(on)=>{R(4,8,12,18,on?K.lav:"#ccc");R(16,8,12,18,on?K.lav2:"#ddd");R(15,8,2,18,K.ink);R(6,12,8,1,K.ink);R(6,16,8,1,K.ink);R(18,12,8,1,K.ink);R(18,16,6,1,K.ink)},
    note:(on)=>{const c=on?K.rose:"#bbb";R(12,6,3,18,c);R(12,6,12,3,c);R(21,6,3,14,c);D(10,24,4,3,c);D(19,20,4,3,c)},
    lantern:(on)=>{R(15,2,2,4,K.ink);O(16,16,9,10,0,on?K.red:"#ccc");R(8,6,16,2,K.ink);R(8,26,16,2,K.ink);R(13,12,6,8,on?K.gold:"#eee")},
    samurai:(on)=>{const c=on?"#dfe7f2":"#ddd";R(6,24,4,4,on?K.wood2:"#aaa");R(9,21,3,3,on?K.gold:"#bbb");for(let i=0;i<14;i++)R(11+i,20-i,3,2,c);R(25,6,2,2,c);R(4,4,24,3,on?K.red:"#ccc");R(24,7,3,4,on?K.red:"#ccc")},
    moon:(on)=>{O(16,16,11,11,0,on?K.gold:"#ccc");D(21,12,8,9,on?"#fff7d6":"#eee");R(11,15,2,2,K.ink);R(10,20,4,1,on?K.blush:"#bbb")}
  };
  function badge(cv,id,on){use(cv.getContext("2d"));X.clearRect(0,0,32,32);(BADGE[id]||BADGE.star)(on)}
  /* ---------- mini-jeu : objets ---------- */
  function drop(cv,kind,x,y){if(kind==="onigiri"){O(x,y,4,3,0,K.white);R(x-2,y+1,5,2,K.ink)}else if(kind==="star"){R(x,y-3,1,7,K.gold);R(x-3,y,7,1,K.gold);R(x-1,y-1,3,3,K.gold)}else if(kind==="sakura"){D(x,y,2,2,K.pink);R(x,y,1,1,K.gold)}else if(kind==="storm"){D(x,y,5,3,"#8a8fb5");R(x-1,y+3,2,3,K.gold);R(x,y+5,2,2,K.gold)}}
  return{K,use,R,D,tanuki,room,badge,PETS,ITEMS,ACC,PET_COST,drop,setX:x=>use(x)}})();

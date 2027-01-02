// Gemeinsame Rätsellogik und Zeichnung für Spielerseite (index.html) und Spielleiterbuch (index_sl.html).
const Raetsel=(()=>{
const N=6,RAND=120,FELD=100,SEITE_PX=2*RAND+N*FELD; // Raster 6 x 6, Bild 840 x 840
const DX=[1,0,-1,0],DY=[0,1,0,-1]; // Richtungen: rechts, unten, links, oben
// Stellung 0 ist ╱, Stellung 1 ist ╲: neue Richtung je nach ankommender Richtung
const KNICK=[[3,2,1,0],[1,0,3,2]],ZEICHEN=['╱','╲'];
const key=(x,y)=>y*N+x,name=k=>'ABCDEF'[k%N]+(Math.floor(k/N)+1);
const drin=(x,y)=>x>=0&&y>=0&&x<N&&y<N;
// Verfolgt das Mondlicht. stellung(feld) liefert 0 oder 1 für einen Spiegel.
const strahl=(q,stellung)=>{let{x,y,d}=q.mond;const punkte=[[x,y]],felder=new Set(),spiegel=[];let aus=null;
 for(let i=0;i<4*N*N;i++){x+=DX[d];y+=DY[d];punkte.push([x,y]);
  if(!drin(x,y)){aus=[x,y];break}
  const k=key(x,y);if(q.saeulen.includes(k))break;
  felder.add(k);
  if(q.spiegel.includes(k)){const s=stellung(k);spiegel.push([k,s]);d=KNICK[s][d]}}
 const runen=q.runen.filter(r=>felder.has(r));
 const amAuge=!!aus&&aus[0]===q.auge[0]&&aus[1]===q.auge[1];
 return{punkte,felder,spiegel,aus,runen,amAuge,geloest:amAuge&&runen.length===q.runen.length}};
// Zählt die verschiedenen gültigen Strahlwege (bis zu zwei). Ein Spiegel wird erst festgelegt, wenn das Licht ihn trifft.
const wege=q=>{const fest=new Map(),gefunden=new Set();
 const such=()=>{if(gefunden.size>1)return;let offen=null;
  const s=strahl(q,k=>{if(fest.has(k))return fest.get(k);offen??=k;return 0});
  if(offen===null){if(s.geloest)gefunden.add(s.punkte.join(';'));return}
  for(const v of[0,1]){fest.set(offen,v);such();fest.delete(offen)}};
 such();return gefunden.size};
const wuerfel=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const misch=(a,r)=>{a=[...a];for(let i=a.length;i>1;){const j=Math.floor(r()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const WORT=['DURGRIM','BALDRIN','THORGAR','KAZRUND','GRIMBAR','HALDOR','BORGRIM','DWALGAR','ORMGRIM','FARGRIM','STORDIN','BRUNDAR','KELDRIM','NORGRIM','RUNGAR','TORBRAN','ULFGAR','GARDUN','HARBRON','MORDAN'];
const tag=d=>{const[y,m,t]=d.split('-').map(Number);return Date.UTC(y,m-1,t)/864e5};
// Alle Plätze am Rand: Mondfenster bzw. Auge sitzen ausserhalb des Rasters, d zeigt nach innen
const RANDPLAETZE=[...Array(N).keys()].flatMap(i=>[{x:-1,y:i,d:0},{x:i,y:-1,d:1},{x:N,y:i,d:2},{x:i,y:N,d:3}]);
// Alle Wege des Lichts vom Mondfenster an den Rand, mit den dafür nötigen Spiegelstellungen
const alleWege=q=>{const fest=new Map(),liste=[];
 const such=()=>{let offen=null;
  const s=strahl(q,k=>{if(fest.has(k))return fest.get(k);offen??=k;return 0});
  if(offen===null){if(s.aus)liste.push({aus:s.aus+'',felder:s.felder,punkte:s.punkte,spiegel:s.spiegel});return}
  for(const v of[0,1]){fest.set(offen,v);such();fest.delete(offen)}};
 such();return liste};
const baue=r=>{
 const felder=misch([...Array(N*N).keys()],r),mond=RANDPLAETZE[Math.floor(r()*RANDPLAETZE.length)];
 const q={mond,saeulen:felder.slice(0,2),spiegel:felder.slice(2,22).sort((a,b)=>a-b),runen:[],auge:[-9,-9]};
 const ausgaenge=new Map();for(const w of alleWege(q))if(w.aus!==[mond.x,mond.y]+'')ausgaenge.set(w.aus,[...ausgaenge.get(w.aus)||[],w]);
 // Das Auge sitzt dort, wohin viele Wege führen. Der gesuchte Weg trifft 10 bis 13 Spiegel.
 for(const[aus,liste]of misch([...ausgaenge],r)){
  if(liste.length<4)continue;
  for(const w of misch(liste,r)){
   const weg=[...new Set(w.spiegel.map(x=>x[0]))];if(weg.length<10||weg.length>13)continue;
   const frei=misch([...w.felder].filter(k=>!q.spiegel.includes(k)),r),andere=liste.filter(o=>o!==w);
   const nah=(a,b)=>Math.abs(a%N-b%N)+Math.abs(Math.floor(a/N)-Math.floor(b/N))<2;
   const alle=(o,rs)=>rs.every(k=>o.felder.has(k));
   for(let a=0;a<frei.length;a++)for(let b=a+1;b<frei.length;b++)for(let c=b+1;c<frei.length;c++){
    const rs=[frei[a],frei[b],frei[c]];
    if(nah(rs[0],rs[1])||nah(rs[0],rs[2])||nah(rs[1],rs[2]))continue;
    // Nur der gesuchte Weg trifft alle drei, und ohne eine beliebige Rune gäbe es mehrere
    if(andere.some(o=>alle(o,rs))||!rs.every(k=>andere.some(o=>alle(o,rs.filter(x=>x!==k)))))continue;
    const ziel={};for(const k of q.spiegel)ziel[k]=r()<.5?0:1;
    for(const[k,s]of w.spiegel)ziel[k]=s;
    // Startstellung: mindestens die Hälfte der Spiegel auf dem Lösungsweg steht falsch
    const start={};for(const k of q.spiegel)start[k]=r()<.5?0:1;
    misch(weg,r).slice(0,Math.max(3,weg.length>>1)).forEach(k=>start[k]=1-ziel[k]);
    const fertig={...q,auge:w.punkte.at(-1),runen:rs,ziel,start,weg};
    if(!strahl(fertig,k=>start[k]).geloest)return fertig}}}};
const merk={};
const erzeuge=datum=>{
 if(merk[datum])return merk[datum];
 const r=wuerfel(tag(datum)*97+5);let q;
 while(!q)q=baue(r);
 const code=WORT[Math.floor(r()*WORT.length)]+'-'+(100+Math.floor(r()*900));
 const stand=k=>`${name(k)} ${ZEICHEN[q.ziel[k]]}`,h=Math.ceil(q.weg.length/2);
 const tipps=[`Das Licht trifft zuerst den Spiegel ${name(q.weg[0])}. Er muss so stehen: ${ZEICHEN[q.ziel[q.weg[0]]]}`,
  `So beginnt der Weg des Lichts: ${q.weg.slice(0,h).map(stand).join(', ')}.`,
  `Fast der ganze Weg: ${q.weg.slice(0,-2).map(stand).join(', ')}.`];
 return merk[datum]={...q,datum,code,tipps}};

// ---------- Zeichnung ----------
const m=v=>RAND+FELD*v+FELD/2;
const xy=k=>[m(k%N),m(Math.floor(k/N))];
// Wendet eine Randfigur so, dass ihre Oberseite nach aussen zeigt
const dreh=(x,y)=>x<0?-90:x>=N?90:y<0?0:180;
const boden=()=>{let s=`<defs><radialGradient id="g-boden" cx="50%" cy="45%" r="65%"><stop offset="0" stop-color="#2c333a"/><stop offset="1" stop-color="#14181c"/></radialGradient>
<radialGradient id="g-saeule" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#787f85"/><stop offset="1" stop-color="#2a2f34"/></radialGradient>
<linearGradient id="g-silber" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4fbff"/><stop offset=".5" stop-color="#8ea3b0"/><stop offset="1" stop-color="#d5e6ee"/></linearGradient></defs>
<rect width="${SEITE_PX}" height="${SEITE_PX}" fill="#0a0c0f"/>
<rect x="14" y="14" width="${SEITE_PX-28}" height="${SEITE_PX-28}" rx="70" fill="#1c1f22" stroke="#3b3a36" stroke-width="6"/>
<rect x="${RAND-8}" y="${RAND-8}" width="${N*FELD+16}" height="${N*FELD+16}" rx="10" fill="#0b0d10" stroke="#5a5348" stroke-width="4"/>`;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const a=RAND+x*FELD+3,b=RAND+y*FELD+3,h=(x*7+y*13)%5;
  s+=`<rect x="${a}" y="${b}" width="94" height="94" rx="7" fill="url(#g-boden)" opacity="${.82+h*.045}"/><path d="M${a+10+h*9} ${b+8+h*5}l${12-h*3} ${14+h*2}l${h*4} ${8+h}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="2"/>`}
 for(let i=0;i<N;i++)s+=`<text x="${m(i)}" y="${SEITE_PX-34}" class="marke">${'ABCDEF'[i]}</text><text x="42" y="${m(i)+9}" class="marke">${i+1}</text>`;
 return s};
const mondfenster=({x,y})=>`<g transform="translate(${m(x)} ${m(y)})"><circle r="44" fill="#9fc4ff" opacity=".14"/><circle r="36" fill="#17233a" stroke="#6d675f" stroke-width="7"/>
<path d="M6 -24A25 25 0 1 0 22 14A20 20 0 1 1 6 -24Z" fill="#e8f3ff"/></g>`;
const statue=([x,y],wach)=>`<g transform="translate(${m(x)} ${m(y)}) rotate(${dreh(x,y)})"><g class="statue${wach?' wach':''}">
<path d="M-44 40C-48 -8 -30 -46 0 -46C30 -46 48 -8 44 40C26 30 18 46 0 46C-18 46 -26 30 -44 40Z" fill="#555c61" stroke="#0b0d10" stroke-width="4"/>
<path d="M-28 30C-32 -6 -18 -26 0 -26C18 -26 32 -6 28 30C14 38 -14 38 -28 30Z" fill="#23282c"/>
<path class="auge" d="M-22 12Q0 -10 22 12Q0 34 -22 12Z" fill="#0b0d10" stroke="#dca05c" stroke-width="4"/><circle class="iris" cy="12" r="8" fill="#6a4a2a"/></g></g>`;
const saeule=k=>{const[x,y]=xy(k);return`<g transform="translate(${x} ${y})"><ellipse cx="8" cy="12" rx="40" ry="36" fill="#000" opacity=".5"/><circle r="38" fill="url(#g-saeule)" stroke="#0b0d10" stroke-width="4"/><circle r="24" fill="none" stroke="#1d2226" stroke-width="4"/><path d="M-9 -22L3 -4L-6 8L6 22" fill="none" stroke="#15191c" stroke-width="3"/></g>`};
const rune=(k,an)=>{const[x,y]=xy(k);return`<g class="rune${an?' an':''}" data-k="${k}" transform="translate(${x} ${y})"><circle class="hof" r="40"/><circle class="ring" r="29"/><path d="M6 -17A18 18 0 1 0 16 10A14 14 0 1 1 6 -17ZM14 -14l3 7l7 3l-7 3l-3 7l-3 -7l-7 -3l7 -3Z"/></g>`};
// winkel in Grad: -45 ergibt ╱, +45 ergibt ╲
const spiegel=(k,winkel)=>{const[x,y]=xy(k);return`<g transform="translate(${x} ${y})"><circle cy="4" r="30" fill="#000" opacity=".35"/><circle r="27" fill="#3a2c1d" stroke="#8a6a44" stroke-width="3"/>
<g class="blatt" style="rotate:${winkel}deg"><rect x="-47" y="-8" width="94" height="16" rx="7" fill="#b3814a" stroke="#170f08" stroke-width="3"/><rect x="-39" y="-3.5" width="78" height="7" rx="3" fill="url(#g-silber)"/><circle cx="-45" r="6" fill="#dca05c"/><circle cx="45" r="6" fill="#dca05c"/></g></g>`};
// Mehrere halbtransparente Striche statt eines Filters: so leuchten auch gerade Linien
const licht=(q,punkte)=>{const ende=punkte.length-1;
 const p=punkte.map(([x,y],i)=>{let a=m(x),b=m(y);
  if(i===ende&&i){const[vx,vy]=punkte[i-1];if(q.saeulen.includes(y*N+x)&&drin(x,y)){a-=(x-vx)*38;b-=(y-vy)*38}}
  return a+','+b}).join(' ');
 return[[22,.13],[11,.3],[4,.95]].map(([w,o])=>`<polyline points="${p}" fill="none" stroke="${w>4?'#8fc8ff':'#f2faff'}" stroke-width="${w}" stroke-opacity="${o}" stroke-linejoin="round" stroke-linecap="round"/>`).join('')};
const STIL=`.marke{fill:#8d857a;font:600 26px Grenze,Georgia,serif;text-anchor:middle}
.rune path{fill:#5d6a78;fill-rule:evenodd}.rune .ring{fill:none;stroke:#5d6a78;stroke-width:3;stroke-dasharray:6 5}.rune .hof{fill:#9bd0ff;opacity:0}
.rune.an path{fill:#eaf6ff}.rune.an .ring{stroke:#9bf7e8;stroke-dasharray:none}.rune.an .hof{opacity:.28}
.statue.wach .auge{fill:#123;stroke:#9bf7e8}.statue.wach .iris{fill:#eaffff;stroke:#9bf7e8;stroke-width:6}`;
const heute=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Zurich',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return`${p.year}-${p.month}-${p.day}`};
const plus=(d,n)=>new Date((tag(d)+n)*864e5).toISOString().slice(0,10);
const gueltig=d=>/^\d{4}-\d\d-\d\d$/.test(d)&&!isNaN(tag(d))&&plus(d,0)===d;
const lang=d=>new Date(tag(d)*864e5).toLocaleDateString('de-CH',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long',year:'numeric'});
return{N,SEITE_PX,ZEICHEN,STIL,name,xy,strahl,wege,erzeuge,boden,mondfenster,statue,saeule,rune,spiegel,licht,heute,plus,gueltig,lang}})();

// Gemeinsame Rätsellogik für Spielerseite (index.html) und Spielleiterbuch (index_sl.html).
const Raetsel=(()=>{
// Die vier gemalten Gläser: Kurzname, Beschreibung, Fläche in herzen.jpg (x, y, Breite, Höhe; Bild 1024 x 1024)
const J=[
 ['Berg','Glas links oben, mit dem Berg',138,396,143,236],
 ['Blitz','Glas links unten, mit den Blitzen',325,647,110,147],
 ['Tod','Glas rechts unten, mit den bleichen Knochen',604,661,120,178],
 ['Blume','Glas rechts oben, mit der goldenen Blüte',762,395,143,238]];
const AUSSCHNITT=[62,48,900]; // sichtbarer Teil des Bildes: x, y, Seitenlänge
const MARKE=['I','II','III','IV'];
// Rhythmen, gleiche Reihenfolge wie J. Dauer eines Durchlaufs in Sekunden, Schläge als [Zeitpunkt, Stärke]
// und Abstand zwischen den beiden Herztönen eines Schlags
const RHYTHMUS=[
 {name:'langsam',dauer:2.8,dub:.38,schlaege:[[0,1]]},
 {name:'schnell',dauer:.42,dub:.14,schlaege:[[0,1]]},
 {name:'gar nicht',dauer:1,dub:0,schlaege:[]},
 {name:'unregelmässig',dauer:7.9,dub:.27,schlaege:[[0,1],[.7,.5],[2.6,.85],[3.15,.4],[5.7,.95]]}];
// Zeichen auf den Gläsern, gleiche Reihenfolge wie J: Berg, Blitz, Schädel für den Tod, welkende Blume
const ZEICHEN=[
 '<path d="M8 78L38 28L52 50L64 36L92 78ZM28 45L36 50L42 43L49 46"/>',
 '<path d="M58 8L24 56H46L38 92L76 40H53Z"/>',
 '<path d="M50 12C28 12 16 28 16 46C16 58 22 65 31 69V84H69V69C78 65 84 58 84 46C84 28 72 12 50 12ZM43 84V75M57 84V75M44 63L50 54L56 63Z"/><circle cx="35" cy="46" r="8"/><circle cx="65" cy="46" r="8"/>',
 '<path d="M44 92C46 70 44 48 54 30C60 19 74 18 76 32M45 72C32 72 24 64 22 54C35 54 43 60 45 72ZM76 32C64 34 58 44 60 56L68 50L76 58L82 48L92 52C92 40 86 32 76 32ZM30 84C26 88 22 88 18 86C20 81 25 80 30 84Z"/>'];
const zeichen=j=>`<svg class="zeichen" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#0d1013" fill-opacity=".72"/><g transform="translate(50 50) scale(.76) translate(-50 -50)" fill="none" stroke="#f1ebe2" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${ZEICHEN[j]}</g></svg>`;
// Herz im Gefäss
const gefaess=i=>`<svg viewBox="0 0 100 130" aria-hidden="true">
<path class="glas" d="M30 22H70V32C88 40 92 54 92 72V104Q92 122 74 122H26Q8 122 8 104V72C8 54 12 40 30 32Z" fill="#9bf7e8" fill-opacity=".16" stroke="#9bf7e8" stroke-opacity=".75" stroke-width="3"/>
<rect class="glas" x="27" y="6" width="46" height="18" rx="4" fill="#8a5a34" stroke="#3a2415" stroke-width="3"/>
<g><path d="M50 100C26 84 17 72 19 60C21 46 40 43 50 58C60 43 79 46 81 60C83 72 74 84 50 100Z" fill="#b3262b" stroke="#ff8d7a" stroke-width="3"/><path d="M47 52C44 40 37 40 35 45M54 53C55 38 63 36 66 42" fill="none" stroke="#b3262b" stroke-width="6" stroke-linecap="round"/></g>
<text x="50" y="117" text-anchor="middle" font-family="Georgia,serif" font-size="17" font-weight="700" fill="#f1ebe2" stroke="#0d1013" stroke-width="4" paint-order="stroke">${MARKE[i]}</text></svg>`;
// Anzahl Schläge eines Rhythmus bis zum Zeitpunkt t in Sekunden, und die Stärke des letzten
const schlagBis=(r,t)=>{const{dauer,schlaege}=RHYTHMUS[r],n=Math.floor(t/dauer)*schlaege.length+schlaege.filter(([s])=>s<=t%dauer).length;return[n,n?schlaege[(n-1)%schlaege.length][1]:0]};
// Alle 24 Verteilungen: p[Glas] = Nummer des Gefässes, das dort hingehört
const perms=(()=>{const f=a=>a.length?a.flatMap(x=>f(a.filter(y=>y!==x)).map(r=>[x,...r])):[[]];return f([0,1,2,3])})();
const wuerfel=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const WORT=['DURGRIM','BALDRIN','THORGAR','KAZRUND','GRIMBAR','HALDOR','BORGRIM','DWALGAR','ORMGRIM','FARGRIM','STORDIN','BRUNDAR','KELDRIM','NORGRIM','RUNGAR','TORBRAN','ULFGAR','GARDUN','HARBRON','MORDAN'];
const tag=d=>{const[y,m,t]=d.split('-').map(Number);return Date.UTC(y,m-1,t)/864e5};
const erzeuge=datum=>{
 // Der Faktor 7 ist teilerfremd zu 24: in 24 Tagen kommt jede Verteilung genau einmal vor
 const n=tag(datum),nr=((n*7+3)%24+24)%24,loesung=perms[nr],r=wuerfel(n*53+11);
 const rhythmus=[0,1,2,3].map(h=>loesung.indexOf(h)); // Rhythmus jedes Gefässes = Nummer des Glases, in das es gehört
 const code=WORT[Math.floor(r()*WORT.length)]+'-'+(100+Math.floor(r()*900));
 const[berg,blitz,tod]=loesung;
 const tipps=['Jedes Glas am Tor trägt ein Zeichen: Berg, Blitz, Schädel und welkende Blume. Überlegt, wie ein Berg, ein Blitz, der Tod und eine verwelkende Blume schlagen würden.',
  `Das stumme Herz ${MARKE[tod]} gehört zum Tod, ins Glas mit dem Schädel.`,
  `Das langsame Herz ${MARKE[berg]} gehört zum Berg, das rasende Herz ${MARKE[blitz]} zum Blitz.`];
 return{datum,nr,loesung,rhythmus,code,tipps}};
const heute=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Zurich',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return`${p.year}-${p.month}-${p.day}`};
const plus=(d,n)=>new Date((tag(d)+n)*864e5).toISOString().slice(0,10);
const gueltig=d=>/^\d{4}-\d\d-\d\d$/.test(d)&&!isNaN(tag(d))&&plus(d,0)===d;
const lang=d=>new Date(tag(d)*864e5).toLocaleDateString('de-CH',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long',year:'numeric'});
return{J,AUSSCHNITT,MARKE,RHYTHMUS,zeichen,gefaess,schlagBis,erzeuge,heute,plus,gueltig,lang,perms}})();

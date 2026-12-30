// Gemeinsame Rätsellogik für Spielerseite (index.html) und Spielleiterbuch (index_sl.html).
const Raetsel=(()=>{
// Die fünf Getränke (alle männlich, das hält die Verse einfach) und die Zeichen auf den Fässern von links nach rechts
const N=['Met','Most','Schnaps','Pilzwein','Wurzelsud'];
const Z=['Axt','Krone','Amboss','Stern','Schlüssel'];
const DAT=['der Axt','der Krone','dem Amboss','dem Stern','dem Schlüssel'];
const ZWERGE=['Bruni','Dolgar','Hilda','Orik','Thrain','Vala'];
// Linien der Zeichen, Mittelpunkt 0/0, etwa 70 x 70
const ZEICHEN=[
 'M-6 -34H6V36H-6ZM6 -30C24 -36 34 -24 34 -10C34 4 24 14 6 8ZM-6 -24L-20 -18V-4L-6 2Z',
 'M-32 22L-36 -22L-16 -4L0 -32L16 -4L36 -22L32 22ZM-32 27H32V36H-32Z',
 'M-36 -22H30V-8C18 -6 12 0 12 10L22 30H-22L-12 10C-12 -2 -24 -8 -36 -22Z',
 'M0 -36L9 -11L35 -11L14 5L22 31L0 15L-22 31L-14 5L-35 -11L-9 -11Z',
 'M-18 -16a18 18 0 1 0 36 0a18 18 0 1 0 -36 0ZM-7 -16a7 7 0 1 0 14 0a7 7 0 1 0 -14 0ZM-6 0H6V36H-6ZM6 16H20V24H6ZM6 28H16V36H6Z'];
const X=[104,308,512,716,920]; // Mitte der Fässer (Bildkoordinaten 1024 x 1024)
const fass=(x,i)=>`<g transform="translate(${x} 610)"><ellipse cy="166" rx="104" ry="18" fill="#000" opacity=".5"/>
<path class="f" d="M-72 -160H72C104 -80 104 80 72 160H-72C-104 80 -104 -80 -72 -160Z" fill="url(#holz)" stroke="#1c0f08" stroke-width="4"/>
<path d="M-36 -158C-52 -60 -52 60 -36 158M0 -158V158M36 -158C52 -60 52 60 36 158" fill="none" stroke="#24120a" stroke-width="3" opacity=".7"/>
<path d="M-83 -122Q0 -108 83 -122M-93 -74Q0 -58 93 -74M-93 80Q0 96 93 80M-83 126Q0 140 83 126" fill="none" stroke="#565350" stroke-width="15"/>
<circle r="52" cy="2" fill="#20140d" stroke="#8a6a44" stroke-width="5"/><path class="g" transform="translate(0 2)" d="${ZEICHEN[i]}" fill="#dca05c" fill-rule="evenodd"/></g>`;
const bild=()=>`<defs><linearGradient id="holz" x1="0" x2="1"><stop stop-color="#3a1e0f"/><stop offset=".45" stop-color="#8c5229"/><stop offset="1" stop-color="#2e180c"/></linearGradient>
<radialGradient id="licht" cx=".5" cy=".55" r=".65"><stop stop-color="#5a3a22"/><stop offset="1" stop-color="#0d1013"/></radialGradient></defs>
<rect width="1024" height="1024" fill="url(#licht)"/>
<path d="M0 150H1024M0 260H1024M0 370H1024M170 40V150M520 40V150M860 40V150M80 150V260M340 150V260M700 150V260M950 150V260M200 260V370M560 260V370M820 260V370" stroke="#000" stroke-width="5" opacity=".35" fill="none"/>
<path d="M0 786H1024V1024H0Z" fill="#171210"/><path d="M0 786H1024" stroke="#6b4a2e" stroke-width="12"/>`;
// Alle 120 Verteilungen: p[Getränk] = Platz des Fasses (0 = ganz links)
const perms=(()=>{const f=a=>a.length?a.flatMap(x=>f(a.filter(y=>y!==x)).map(r=>[x,...r])):[[]];return f([0,1,2,3,4])})();
const rand=p=>p===0||p===4;
// Aussagearten: Höchstzahl, Parameter (a, b), Bedingung, Vers
const T={
 steht:[1,(a,b)=>true,(p,a,b)=>p[a]===b,(a,b)=>[`Den ${N[a]} hab ich selbst gerollt mit der Hand`,`ins Fass mit ${DAT[b]}, so wahr ich hier stand.`]],
 nicht:[2,(a,b)=>true,(p,a,b)=>p[a]!==b,(a,b)=>[`Der ${N[a]}, ihr Freunde, das sag ich euch frei,`,`ruht nicht bei ${DAT[b]}, da bleib ich dabei.`]],
 vor:[2,(a,b)=>a!==b,(p,a,b)=>p[a]<p[b],(a,b)=>[`Schreitet von links an den Fässern vorbei:`,`Der ${N[a]} kommt früher, der ${N[b]} erst dabei.`]],
 neben:[2,(a,b)=>a<b,(p,a,b)=>Math.abs(p[a]-p[b])===1,(a,b)=>[`Der ${N[a]} und der ${N[b]}, vertraut seit je,`,'stehn Fass an Fass, so wahr ich hier steh.']],
 getrennt:[1,(a,b)=>a<b,(p,a,b)=>Math.abs(p[a]-p[b])!==1,(a,b)=>[`Der ${N[a]} und der ${N[b]} vertragen sich nicht,`,'kein Fass trennt sie nie, das verbietet die Pflicht.']],
 aussen:[1,(a,b)=>b===0,(p,a)=>rand(p[a]),a=>[`Der ${N[a]} liegt aussen, am Ende der Reih,`,'ob links oder rechts, das ist einerlei.']],
 innen:[1,(a,b)=>b===0,(p,a)=>!rand(p[a]),a=>[`Der ${N[a]} hat Nachbarn zur Linken und Rechten,`,'so lagert ein Trunk, um den Zwerge gern fechten.']]};
T.getrennt[3]=(a,b)=>[`Der ${N[a]} und der ${N[b]} vertragen sich schlecht,`,'sie stehn nie beisammen, und das ist auch recht.'];
const ALLE=Object.keys(T).flatMap(t=>[0,1,2,3,4].flatMap(a=>[0,1,2,3,4].filter(b=>T[t][1](a,b)).map(b=>({t,a,b,ok:perms.map(p=>T[t][2](p,a,b))}))));
const wuerfel=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const misch=(a,r)=>{a=[...a];for(let i=a.length;i>1;){const j=Math.floor(r()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const falsch=(h,i)=>h.reduce((n,c)=>n+!c.ok[i],0);
// Verteilungen, bei denen genau eine Aussage falsch ist
const passt=h=>perms.map((_,i)=>i).filter(i=>falsch(h,i)===1);
// Überflüssig ist eine Aussage, wenn die übrigen (höchstens eine Lüge) schon nur eine Verteilung zulassen
const knapp=h=>h.every(c=>{const o=h.filter(x=>x!==c);let n=0;return perms.some((_,i)=>falsch(o,i)<=1&&++n>1)});
const WORT=['DURGRIM','BALDRIN','THORGAR','KAZRUND','GRIMBAR','HALDOR','BORGRIM','DWALGAR','ORMGRIM','FARGRIM','STORDIN','BRUNDAR','KELDRIM','NORGRIM','RUNGAR','TORBRAN','ULFGAR','GARDUN','HARBRON','MORDAN'];
const tag=d=>{const[y,m,t]=d.split('-').map(Number);return Date.UTC(y,m-1,t)/864e5};
const erzeuge=datum=>{
 const n=tag(datum),nr=((n*47+13)%120+120)%120,loesung=perms[nr],r=wuerfel(n*31+7);
 const wahr=ALLE.filter(c=>c.ok[nr]),luegen=ALLE.filter(c=>!c.ok[nr]);let h,luege;
 // Eine Lüge und fünf Wahrheiten ziehen, bis genau eine Verteilung passt und keine Aussage überflüssig ist
 for(let v=0;v<200000;v++){
  luege=luegen[Math.floor(r()*luegen.length)];
  const k=[luege],zahl={[luege.t]:1};
  for(const c of misch(wahr,r)){if((zahl[c.t]|0)>=T[c.t][0]||k.some(x=>x.a===c.a&&x.b===c.b))continue;k.push(c);zahl[c.t]=(zahl[c.t]|0)+1;if(k.length===6)break}
  if(k.length===6&&passt(k).length===1&&knapp(k)){h=k;break}
 }
 h=misch(h,r);
 const luegner=h.indexOf(luege);
 const lied=h.map((c,i)=>[ZWERGE[i],...T[c.t][3](c.a,c.b)]);
 const code=WORT[Math.floor(r()*WORT.length)]+'-'+(100+Math.floor(r()*900));
 const ehrlich=ZWERGE[(luegner+1)%6],g=Math.floor(r()*5);
 const tipps=[`Nehmt reihum an, ein Zwerg sei der Lügner, und prüft, ob die fünf anderen zusammenpassen. ${ehrlich} spricht die Wahrheit.`,
  `${ZWERGE[luegner]} lügt.`,`Der ${N[g]} liegt im Fass mit ${DAT[loesung[g]]}.`];
 return{datum,nr,loesung,hinweise:h,luegner,lied,code,tipps}};
const heute=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Zurich',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return`${p.year}-${p.month}-${p.day}`};
const plus=(d,n)=>new Date((tag(d)+n)*864e5).toISOString().slice(0,10);
const gueltig=d=>/^\d{4}-\d\d-\d\d$/.test(d)&&!isNaN(tag(d))&&plus(d,0)===d;
const lang=d=>new Date(tag(d)*864e5).toLocaleDateString('de-CH',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long',year:'numeric'});
return{N,Z,DAT,ZWERGE,X,fass,bild,erzeuge,heute,plus,gueltig,lang,perms,passt,knapp}})();

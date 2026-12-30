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
const X=[172,472,772,1068,1368]; // Mitte der Fassböden in faesser.jpg (Bildkoordinaten 1536 x 1024)
const fass=(x,i)=>`<g transform="translate(${x} 531)"><circle class="f" r="150" fill="transparent"/>
<circle cy="-52" r="58" fill="#20140d" fill-opacity=".88" stroke="#8a6a44" stroke-width="6"/><path class="g" transform="translate(0 -52) scale(1.1)" d="${ZEICHEN[i]}" fill="#dca05c" fill-rule="evenodd"/></g>`;
const bild=()=>'<image href="faesser.jpg" width="1536" height="1024"/>';
// Alle 120 Verteilungen: p[Getränk] = Platz des Fasses (0 = ganz links)
const perms=(()=>{const f=a=>a.length?a.flatMap(x=>f(a.filter(y=>y!==x)).map(r=>[x,...r])):[[]];return f([0,1,2,3,4])})();
const rand=p=>p===0||p===4;
// Aussagearten: Höchstzahl, Parameter (a, b), Bedingung, Vers
const T={
 steht:[1,(a,b)=>true,(p,a,b)=>p[a]===b,(a,b)=>[`Den ${N[a]} hab ich selbst gerollt mit der Hand`,`ins Fass mit ${DAT[b]}, so wahr ich hier stand.`]],
 nicht:[2,(a,b)=>true,(p,a,b)=>p[a]!==b,(a,b)=>[`Der ${N[a]}, ihr Freunde, das sag ich euch frei,`,`ruht nicht bei ${DAT[b]}, da bleib ich dabei.`]],
 vor:[2,(a,b)=>a!==b,(p,a,b)=>p[a]<p[b],(a,b)=>[`Schreitet von links an den Fässern vorbei:`,`Der ${N[a]} kommt früher, der ${N[b]} erst dabei.`]],
 neben:[2,(a,b)=>a<b,(p,a,b)=>Math.abs(p[a]-p[b])===1,(a,b)=>[`Der ${N[a]} und der ${N[b]}, vertraut seit je,`,'stehn Fass an Fass, so wahr ich hier steh.']],
 getrennt:[1,(a,b)=>a<b,(p,a,b)=>Math.abs(p[a]-p[b])!==1,(a,b)=>[`Der ${N[a]} und der ${N[b]} vertragen sich schlecht,`,'sie stehn nie beisammen, und das ist auch recht.']],
 aussen:[1,(a,b)=>b===0,(p,a)=>rand(p[a]),a=>[`Der ${N[a]} liegt aussen, am Ende der Reih,`,'ob links oder rechts, das ist einerlei.']],
 innen:[1,(a,b)=>b===0,(p,a)=>!rand(p[a]),a=>[`Der ${N[a]} hat Nachbarn zur Linken und Rechten,`,'so lagert ein Trunk, um den Zwerge gern fechten.']]};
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

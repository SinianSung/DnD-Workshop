// Gemeinsame Rätsellogik für Spielerseite und Spielleiterseite. Beide Seiten müssen dieselbe Fassung dieser Datei haben.
const Raetsel=(()=>{
const R=[ // Name, Tonhöhe, Feld auf dem Schild, Ausschnitt fürs Symbol, Linien des Symbols (Bildkoordinaten 1024 x 1024)
 ['Berg',147,'328 112 694 112 512 440','383 70 260 260','M513 137L595 238L552 203L540 206L544 196L529 176L522 172L513 161L507 170L503 179L496 173L483 191L478 207L470 203L434 237ZM450 166L473 190L467 197L456 186L449 195L444 185L433 192L419 205L386 220ZM577 166L604 195L640 220L606 207L594 194L583 188L577 196L572 186L560 192ZM417 255L453 235L474 229L481 235L486 235L514 204L543 235L567 233L610 255L579 246L541 245L514 217L490 244L453 247ZM514 230L539 254L532 260L514 241L497 260L487 253Z'],
 ['Bund',440,'720 128 880 300 880 448 530 448','645 224 200 200','M703 282L748 241L790 280L781 291L748 257L721 283L740 301L732 311ZM732 293L748 274L791 317L747 362L717 333L725 323L747 345L771 318L748 295L740 301ZM650 335L695 290L725 319L700 343L746 387L787 346L796 357L745 407L670 336L680 327L689 337L707 319L694 307L658 340ZM787 301L799 290L839 329L808 357L781 331L790 322L808 340L820 330L799 307L792 316Z'],
 ['Halle',392,'530 474 880 474 880 655 748 806','675 490 172 172','M684 552L760 505L830 554L832 616L817 606L815 562L760 523L699 560L698 599L680 607ZM713 568L760 539L803 568L803 612L820 613L844 646L819 630L789 630L788 577L760 559L728 577L728 629L695 630L677 642L697 616L712 613ZM738 590L760 575L779 590L781 629L772 628L771 600L759 590L746 600L746 629L737 629Z'],
 ['Hammer',196,'512 480 728 808 660 884 350 884 298 806','412 642 188 188','M414 716L431 688L472 655L494 680L484 682L433 730L427 718ZM524 680L548 655L590 690L599 718L585 730L536 682ZM477 692L580 792L560 793L467 701ZM542 692L522 711L532 721L552 701ZM493 740L435 793L460 793L511 747ZM511 768L533 791L511 817L489 791ZM511 779L502 791L511 803L519 791Z'],
 ['Kristall',330,'494 474 278 794 148 655 148 474','178 495 180 180','M274 501L301 536L275 550L249 533ZM248 541L272 554L272 640L262 630L248 575ZM278 554L299 542L299 575L292 610L278 624ZM219 559L242 577L227 596L203 585ZM205 591L225 600L236 632L219 632ZM231 599L242 583L254 628L242 632ZM330 560L342 589L320 591L306 575ZM306 581L317 594L302 630L294 615ZM322 595L340 593L322 632L307 632ZM192 636L242 636L259 656L276 657L295 636L346 636L334 651L295 650L281 668L256 668L240 649L200 649Z'],
 ['Strom',262,'306 128 494 448 146 448 146 298','188 215 196 196','M281 279L286 274L306 273L315 254L337 253L338 239L343 239L343 253L369 256L324 259L316 279ZM197 364L237 313L283 312L295 290L329 289L336 263L381 262L367 268L347 268L342 297L303 298L292 324L243 325L218 363ZM191 380L243 368L260 337L317 335L326 311L354 311L360 280L366 284L367 320L334 320L326 347L279 348L267 378L242 378Z']];
const N=R.map(r=>r[0]);
const NOM=N.map(n=>(n==='Halle'?'die ':'der ')+n),AKK=N.map(n=>(n==='Halle'?'die ':'den ')+n);
const gross=t=>t[0].toUpperCase()+t.slice(1);
// Alle 720 Reihenfolgen als Listen von Runennummern
const perms=(a=>{const f=a=>a.length?a.flatMap(x=>f(a.filter(y=>y!==x)).map(r=>[x,...r])):[[]];return f(a)})([0,1,2,3,4,5]);
const POS=perms.map(p=>p.reduce((o,x,i)=>(o[x]=i,o),[]));
// Strophen «a kommt irgendwann vor b», zwei Reimpaare; Reihenfolge wie in R
const VOR=[[['Lang ragte der Berg schon am Felsenhang','Lang hielt schon der Bund, der die Sippen umschlang','Lang stand schon die Halle mit Säule und Gang','Lang schlug schon der Hammer mit hellem Klang','Lang glomm der Kristall schon im finsteren Gang','Lang rauschte der Strom schon die Klüfte entlang'],
 ['ehe der Berg aus der Tiefe sich rang','ehe der Bund seinen Treueschwur sang','ehe die Halle von Stimmen erklang','ehe der Hammer den Amboss bezwang','ehe Kristall alle Schatten durchdrang','ehe der Strom aus dem Felsen sprang']],
 [['Der Berg hielt schon früh überm Tale die Wacht','Der Bund ward schon früh bei den Feuern gemacht','Die Halle stand früh schon in steinerner Pracht','Der Hammer schlug früh schon mit zorniger Macht','Kristall schien schon früh durch die ewige Nacht','Der Strom brach schon früh aus dem finsteren Schacht'],
 ['später erst ist der Berg erwacht','später erst wurde der Bund erdacht','später erst ward die Halle vollbracht','später erst hat der Hammer gekracht','später erst ward der Kristall entfacht','später erst hat sich der Strom aufgemacht']]];
// Hinweisarten: Höchstzahl pro Lied, geordnet?, Bedingung, Strophe
const T={
 vor:[2,1,(a,b)=>a<b,(a,b,v)=>[VOR[v][0][a]+',',VOR[v][1][b]+'.']],
 luecke:[1,1,(a,b)=>b===a+2,(a,b)=>[`Erst ruft man ${AKK[a]}, dann ${AKK[b]} herbei,`,'genau eine Rune liegt zwischen den zwei.']],
 gleich:[1,1,(a,b)=>b===a+1,(a,b)=>[`Sobald ihr ${AKK[a]} aus dem Schlummer befreit,`,`ist gleich als Nächstes ${NOM[b]} bereit.`]],
 neben:[1,0,(a,b)=>Math.abs(a-b)===1,(a,b)=>[`${gross(NOM[a])} und ${NOM[b]}, vertraut seit der ältesten Zeit,`,'stehen im Liede stets Seite an Seit’.']],
 getrennt:[1,0,(a,b)=>Math.abs(a-b)!==1,(a,b)=>[`${gross(NOM[a])} und ${NOM[b]} sind seit jeher entzweit,`,'drum stehen sie niemals Seite an Seit’.']],
 zwei:[1,0,(a,b)=>Math.abs(a-b)===3,(a,b)=>[`Zwischen ${N[a]} und ${N[b]}, so steht es geschrieben,`,'sind genau zwei andere Runen geblieben.']],
 anfang:[1,0,(a,b)=>a&&b,(a,b)=>[`Nicht ${N[a]} und nicht ${N[b]}, so raunt es der Stein,`,'durfte der Anfang des Liedes sein.']],
 ende:[1,0,(a,b)=>a<5&&b<5,(a,b)=>[`Nicht ${N[a]} und nicht ${N[b]}, so lautet die Kunde,`,'sang man als Letztes in dieser Runde.']]};
const ALLE=Object.keys(T).flatMap(t=>[0,1,2,3,4,5].flatMap(a=>[0,1,2,3,4,5].filter(b=>T[t][1]?a!==b:a<b).map(b=>({t,a,b,ok:POS.map(p=>T[t][2](p[a],p[b]))}))));
const wuerfel=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const misch=(a,r)=>{a=[...a];for(let i=a.length;i>1;){const j=Math.floor(r()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const passt=h=>perms.map((_,i)=>i).filter(i=>h.every(c=>c.ok[i]));
const WORT=['DURGRIM','BALDRIN','THORGAR','KAZRUND','GRIMBAR','HALDOR','BORGRIM','DWALGAR','ORMGRIM','FARGRIM','STORDIN','BRUNDAR','KELDRIM','NORGRIM','RUNGAR','TORBRAN','ULFGAR','GARDUN','HARBRON','MORDAN'];
// Datum als JJJJ-MM-TT. Das Datum läuft modulo 720 über alle Reihenfolgen; der Faktor 277 sorgt dafür,
// dass aufeinanderfolgende Tage ganz verschieden aussehen und sich erst nach 720 Tagen etwas wiederholt.
const tag=d=>{const[y,m,t]=d.split('-').map(Number);return Date.UTC(y,m-1,t)/864e5};
const erzeuge=datum=>{
 const n=tag(datum),nr=((n*277+101)%720+720)%720,loesung=perms[nr],r=wuerfel(n);
 const wahr=ALLE.filter(c=>c.ok[nr]);let h;
 // Hinweise ziehen, bis nur eine Reihenfolge bleibt; Überflüssiges streichen; genau sechs Strophen behalten
 do{h=[];const zahl={};let rest=perms.map((_,i)=>i);
  for(const c of misch(wahr,r)){if((zahl[c.t]|0)>=T[c.t][0])continue;const neu=rest.filter(i=>c.ok[i]);if(neu.length===rest.length)continue;h.push(c);zahl[c.t]=(zahl[c.t]|0)+1;rest=neu;if(rest.length===1)break}
  if(rest.length>1){h=[];continue}
  for(const c of[...h]){const o=h.filter(x=>x!==c);if(passt(o).length===1)h=o}
 }while(h.length!==6);
 h=misch(h,r);let v=0;
 const lied=h.map(c=>T[c.t][3](c.a,c.b,c.t==='vor'?v++:0));
 const code=WORT[Math.floor(r()*WORT.length)]+'-'+(100+Math.floor(r()*900));
 const stark=['gleich','luecke','zwei','neben'].map(t=>h.find(c=>c.t===t)).find(Boolean);
 const tipps=['Zeichnet sechs Plätze auf und schiebt die Runen darauf hin und her.'+(stark?` Beginnt mit der Strophe über ${N[stark.a]} und ${N[stark.b]}.`:''),
  `Am Ende des Liedes steht ${NOM[loesung[5]]}.`,`${gross(NOM[loesung[0]])} eröffnet das Lied.`];
 return{datum,nr,loesung,hinweise:h,lied,code,tipps}};
// Für alle gilt das Datum in der Schweiz, egal wie das Gerät eingestellt ist
const heute=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Zurich',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return`${p.year}-${p.month}-${p.day}`};
const plus=(d,n)=>new Date((tag(d)+n)*864e5).toISOString().slice(0,10);
const gueltig=d=>/^\d{4}-\d\d-\d\d$/.test(d)&&!isNaN(tag(d))&&plus(d,0)===d;
const lang=d=>new Date(tag(d)*864e5).toLocaleDateString('de-CH',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long',year:'numeric'});
return{R,N,erzeuge,heute,plus,gueltig,lang,perms,passt}})();

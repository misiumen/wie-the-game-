"use strict";
const captions=['Sołtys Józwa','Babka Rozalia','Hanka z kuźni','Proboszcz Leon','Pod ziemią','Mały Franek','Bolek Bimbrownik','Kapitan Wrona','Antoni Lis','Jadwiga Kłos','Stach Biel','Jądro mecha','Rozstaje','Izba tkaczek','Żelazny kroczak','Wilcze Doły','Helena Wyrzykowa','Jan Wyrzyk','Człowiek w kapturze','List','Kolejka','Na Bielu','Wilcze Doły','Stacja nasłuchu'];
const portraits={priest:8,milk:9,tramp:10};
const bios={
 priest:'W seminarium chwalili go za kazania. Tuż po święceniach trafił do Wilczych Dołów, gdzie już w pierwszą niedzielę pół wsi chce wiedzieć, po czyjej stanie stronie.',
 milk:'Nim woźnica skończy narzekać, że znowu mu za ciężko, Jadwiga zdąży sama załadować obie bańki. Od lat wozi do miasta mleko od kilku gospodyń.',
 tramp:'Z tego, co inni zostawią we wraku, Stach jeszcze wyciągnie dość miedzi na pół kwarty. Jak się trafi padła bestia, za same kły może przeżyć tydzień.'
};
const shortBio={
 priest:'Nowy w parafii. Włada słowem i łaciną.',
 milk:'Dźwiga dwie bańki naraz. Mówi, co myśli.',
 tramp:'Żyje ze złomu i trofeów. Pije na kredyt.'
};
const chapterNames=['Prolog','I · Nowe miedze','II · Listy Janka','III · Siódemka','IV · Poszukiwania','V · Zaduszki','Epilog'];
const dates=['15–16 października','16–20 października','23–24 października','25–26 października','27–31 października','1–2 listopada','Zima'];
const routeNames={army:'Tajemnica wojskowa',smug:'Na zeszyt',folk:'Odczynianie',keep:'Kołysanka',break:'Pod młotem'};
const route=s=>Object.keys(routeNames).find(r=>s.flags[r]);
const owns=(s,item)=>s.items.includes(item);
const scenes=Object.create(null), chaptersById=Object.create(null);
const chapter=id=>chaptersById[id];
function S(id,n,face,title,text,last){
 if(scenes[id])throw Error('Powtórzona scena '+id);
 chaptersById[id]=n;
 scenes[id]=s=>{
  const continuation=typeof last==='function'?last(s):last;
  const read=typeof continuation==='string';
  return {face,title,text:typeof text==='function'?text(s):text,
   choices:read?[]:continuation.filter(Boolean),next:read?continuation:null};
 };
}
function C(label,next,text,effects={},test=null,fail,failEffects={},failNext=next){
 return {label,test,ok:{...effects,next,text},fail:{...failEffects,next:failNext,text:fail}};
}
function recapFor(s){
 const n=chapter(s.node),events=s.log.filter(e=>chapter(e.node)===n);
 const village=events.map(e=>e.village).filter(Boolean),self=events.map(e=>e.self).filter(Boolean);
 const prev=s.chapters.at(-1),h=RPG.heroes.find(h=>h.id===s.hero);
 const theme=[
 {priest:'Z Nowogrodu trafiasz na pierwszą parafię w sam środek sporu o drogę do rzeki.',milk:'Szukając przyczyny, dla której piekarz zwraca mleko, trafiasz z Heleną na pastwisko przy wraku.',tramp:'Dług u Bolka zmusza cię do wyprawy po złom nad Narew.'}[s.hero],
 'Pod dawnymi miedzami ludzie znajdują wojskowe przewody. W czwartek wieczorem Janek przepada w drodze na targ w Łomży.',
 'Do domu wraca sama kasztanka. Potem Helena dostaje trzy listy od męża, choć Janek od zawsze podpisywał się krzyżykiem. '+{priest:'Trop spod przepustu prowadzi do wraku na Bielu.',milk:'Szlak przez pastwisko kończy się przy siódemce na Bielu.',tramp:'Ślady po wozie prowadzą pod siódemkę na Bielu.'}[s.hero],
 'W kabinie siódemki spod wałka wysuwa się kolejny list do Heleny. Janek prosi o zapałki. Poznasz go po stukaniu kamieniem. Raz, a po chwili jeszcze dwa razy. Człowiek, który nosił listy, chce przemycić miedzianą nić do krosna Rozalii.',
 'Wejście do komory jest w starej studni na Bielu. Telegrafista wciąż czeka na syna, kaprala Wiktora, który służył tu przed siedmiu laty.',
 s.flags.saved?'Z zalanej komory udało się wydobyć żywego Janka.':'Po nocy spędzonej przy starej studni ludzie wracają do wsi bez Janka.'
 ][n];
 if(n===0&&s.flags.prPromise)self.unshift('Franek ma kogoś starszego do nauki czytania. Ma twoje słowo, że zostanie to między wami.');
 if(n===1&&s.flags.survey)self.push('Zachowujesz odpis mapy nowych gruntów.');
 if(n===2&&s.flags.postCart)self.push('Helena będzie czekać z furmanką pod lasem.');
 if(n===2&&s.flags.postCall)self.push('Znasz już rodzinny sygnał Wyrzyków.');
 if(n===3&&s.flags.hurtEar)self.unshift('Nie pamiętasz wejścia do domu, w którym upłynęło twoje dzieciństwo.');
 if(n===3&&s.flags.tap)self.push('Masz przewód do rozmowy z Jankiem.');
 if(n===4&&s.flags.cut)self.push('Wiesz, jak rozłączyć obwód przy studni.');
 if(n===4&&s.flags.crew)village.push('Pod studnią będzie komu pracować na zmiany.');
 if(n===5&&s.flags.leak)village.push('Rodziny opiekują się tymi, którzy stracili pamięć jeszcze przed Zaduszkami.');
 return {n,theme,village,self,items:[...s.items],relations:{...s.relations},
   hp:s.hp,san:s.san,dh:s.hp-(prev?.hp??h.maxHp),ds:s.san-(prev?.san??h.maxSan)};
}

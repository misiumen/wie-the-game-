"use strict";

const RPG = (() => {
  const stats = ["Charyzma", "Inteligencja", "Siła", "Zręczność", "Percepcja"];
  const periods = ["Ranek", "Popołudnie", "Wieczór", "Noc"];
  const boundaries=[6,12,18,23,30],hours=periods.map((_,i)=>boundaries[i+1]-boundaries[i]);
  const at = (day,hour,minute=0) => day*1440+hour*60+minute;
  const limit = at(21,6);
  const date = time => ["Piątek","Sobota","Niedziela","Poniedziałek","Wtorek","Środa","Czwartek"][Math.floor(time/1440)%7]+", "+Math.floor(time/1440)+" X";
  const clock = time => [Math.floor(time/60)%24,time%60].map(n=>String(n).padStart(2,"0")).join(":");
  function setTime(s,time) {
    s.time=time;
    s.day=Math.floor((time-360)/1440);
    s.period=periods.findIndex((_,i)=>at(s.day,boundaries[i+1])>time);
    s.left=at(s.day,boundaries[s.period+1])-time;
    for(const [id,t] of innSchedule){
      // Rozmowa mogła zatrzymać gościa do końca odpowiedzi.
      if(id==="sewerynOut"&&s.world.events[id]>t&&s.world.events[id]<=time)continue;
      if(t<=time)s.world.events[id]=t;
      else delete s.world.events[id];
    }
  }
  function advanceTime(s,minutes,sleep=false) {
    if(!Number.isInteger(minutes)||minutes<0)throw new RangeError("Niepoprawny czas działania");
    const until=Math.min(limit,s.time+minutes);
    while(s.time<until){
      const dawn=at(s.day+1,6), end=Math.min(dawn,until);
      if(sleep)s.sleep+=Math.max(0,end-Math.max(s.time,at(s.day,23)));
      if(end===dawn){
        s.tired=s.sleep<240;
        s.sleep=0;
      }
      setTime(s,end);
    }
  }
  const actor = s => s.flags.impostor?"impostor":s.hero;
  const knows = (s,who,fact) => Object.hasOwn(s.world.knowledge[who]||{},fact);
  function remember(s,{who,fact,source}) {
    for(const person of who){
      const known=s.world.knowledge[person]??={};
      known[fact]??=source;
    }
  }
  const mod = value => Math.floor((value - 10) / 2);
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  function character(id, name, role, values) {
    return {
      id, name, role, stats: values,
      maxHp: 12 + mod(values[2]),
      maxSan: 12 + mod(values[1])
    };
  }

  const heroes = [
    character("priest", "Antoni Lis", "Wikary",    [16, 15,  8, 10, 11]),
    character("milk", "Jadwiga Kłos", "Mleczarka", [10,  9, 17, 11, 13]),
    character("tramp", "Stach Biel", "Włóczęga",   [ 9, 12, 11, 14, 14])
  ];
  const equipment = { priest: "Brewiarz", milk: "Kanka mleka", tramp: "Klucz francuski" };

  function heroById(id) {
    const hero = heroes.find(h => h.id === id);
    if (!hero) throw new RangeError("Nieznana postać: " + id);
    return hero;
  }

  function start(id) {
    const hero = heroById(id);
    const s = {
      hero: id, node: id, hp: hero.maxHp, san: hero.maxSan, items: [equipment[id]],
      flags: {}, relations: {}, chapters: [], log: [], phase: "choice", ending: null,
      stats: [...hero.stats], money: {priest:850,milk:320,tramp:35}[id],
      debts:{bolek:id==="tramp"?80:0,kulesza:id==="priest"?120:0},
      version:5, tired:false, sleep:0, hidden:{},visited:{},world:{events:{},knowledge:{}}
    };
    if(id==="priest")startLetter(s);
    if(id==="milk"){
      s.node="jdHome";
      s.flags.jdNew=true;
      s.sleep=345; // Piątek przed pierwszym świtem. Jadwiga spała od 23.00.
    }
    if(id==="tramp"){
      s.node="sbBox";
      s.items.push("Czapka z podszewką");
      s.world.events.hangover=at(14,11);
    }
    setTime(s,sceneTime[s.node]);
    visit(s,s.node);
    return s;
  }

  function visit(s,id){
    const key=visitKey(id);
    if(key)s.visited[key]=true;
  }
  function visitStatus(s,c){
    const key=visitTarget(s,c);
    if(key)return s.visited[key]===true;
  }

  function startLetter(s){
    s.letter={held:0,place:"table",draft:"start"};
    s.stake=0;
    s.cardNet=0;
  }
  // Najpierw odkładamy wygraną. Rezerwa sprzed rozdania nie pomniejsza zysku.
  function availablePrize(s){
    if(!(s.cardNet>0)||s.flags.impostor)return 0;
    const hand=s.log.findIndex(l=>l.node==="prCards");
    if(hand<0)return 0;
    const later=s.log.slice(hand+1);
    let net=s.cardNet-later.reduce((sum,l)=>l.round?sum+l.money:sum,0);
    let remaining=Math.max(0,net),reserved=0;
    const refunded=s.log.findIndex(l=>l.topic==="prCancel");
    for(const entry of later){
      if(refunded>hand&&entry.account==="Walek"&&entry.node==="prWalek")continue;
      if(entry.remitted){remaining-=reserved;reserved=0}
      else if(entry.round){
        net+=entry.money;
        remaining=Math.max(reserved,Math.min(net,remaining+entry.money));
      }
      else if(entry.held)reserved=clamp(reserved+entry.held,0,remaining);
      else if(entry.money<0)remaining=Math.max(reserved,remaining+entry.money);
    }
    return clamp(remaining-reserved,0,Math.min(s.cardNet,s.money));
  }
  function upgradeEconomy(s){
    s.version=4;
    if(s.hero!=="priest")return;
    startLetter(s);
    const last=s.log.at(-1), hand=s.log.find(l=>l.node==="prCards");
    if(hand){
      s.flags.prPlayed=true;
      s.cardNet=hand.money||0;
      if(s.phase==="result"&&last===hand&&hand.next==="prInn")hand.next="prAfterCards";
    }else if((s.phase==="choice"&&s.node==="prCards")||(s.phase==="result"&&last.next==="prCards")){
      // Dawniej złotówka schodziła z salda dopiero przy rozliczeniu rozdania.
      s.money-=100;
      s.stake=100;
      if(last){last.money=-100;last.stake=100}
    }
    if(s.flags.prHome||s.flags.prPlain||s.node==="prInn"||s.log.some(l=>l.node==="prInn"))s.letter.place="legacy";
    else if(s.flags.prSurety||s.flags.impostor||chapter(s.node)===1)s.letter.place="pocket";
  }

  function migrate(s) {
    const oldHours=[5,5,4,3];
    if(s.day<16||s.day>20||!Number.isInteger(s.day)||!Number.isInteger(s.period)||
       !oldHours[s.period]||!Number.isInteger(s.left)||s.left<0||s.left>oldHours[s.period])return null;
    const finished=s.pending==="end:demo"||s.ending==="demo"||s.log.at(-1)?.next==="end:demo";
    const legacy={prKitchen:at(15,12),prConfession:at(15,19),prTruth:at(16,7),prSunday:at(16,11,55)};
    const time=finished?limit:s.pending==="plac"?at(16,12):chapter(s.node)===0?(legacy[s.node]??sceneTime[s.node]):
      at(s.day,boundaries[s.period]+oldHours[s.period]-s.left);
    if(!Number.isInteger(time))return null;
    s.version=3;
    s.world={events:{},knowledge:{}};
    s.sleep=0;
    setTime(s,time);
    for(const entry of s.log){
      entry.cost*=60;
      entry.added??=[];
      entry.removed??=[];
      entry.relations??={};
    }
    const flags=Object.keys(s.flags).filter(k=>s.flags[k]);
    actionFacts(s,flags,null,"legacy").forEach(f=>remember(s,f));
    if(s.hidden.prSignal)remember(s,cardSignal);
    return s;
  }
  const record=obj=>obj&&typeof obj==="object"&&!Array.isArray(obj);
  function validEntry(l){
    return record(l)&&Object.hasOwn(scenes,l.node)&&Number.isInteger(l.cost)&&l.cost>=0&&
      [l.added,l.removed,l.voices,l.reply].every(a=>a==null||Array.isArray(a))&&
      (!l.voices?.length||typeof l.text==="string")&&(!l.reply?.length||typeof l.result==="string");
  }
  function restore(s) {
    if(!record(s)||!heroes.some(h=>h.id===s.hero)||!Object.hasOwn(scenes,s.node)||
       (s.node==="mapa"&&!Object.hasOwn(places,s.origin))||
       !["choice","result","recap","end"].includes(s.phase)||
       ![s.flags,s.relations,s.hidden].every(record)||
       ![s.log,s.items,s.stats,s.chapters].every(Array.isArray)||
       s.stats.length!==stats.length||!s.stats.every(Number.isInteger)||
       ![s.money,s.hp,s.san].every(n=>Number.isSafeInteger(n)&&n>=0)||
       !s.log.every(validEntry)||!s.chapters.every(r=>record(r)&&record(r.relations)&&
          [r.village,r.self,r.items].every(Array.isArray))||
       (s.phase==="end"&&!Object.hasOwn(endings,s.ending)))return null;
    const next=s.phase==="result"?s.log.at(-1)?.next:s.pending;
    if((s.phase==="recap"&&!s.chapters.length)||
       (["result","recap"].includes(s.phase)&&next!=="end:demo"&&!Object.hasOwn(scenes,next)))return null;
    if(s.version===undefined||s.version===2){
      if(s.time!==undefined||!migrate(s))return null;
    }
    if(![3,4,5].includes(s.version)||!Number.isInteger(s.time)||s.time<(s.hero==="milk"&&s.flags.jdNew?sceneTime.jdHome:at(14,6))||s.time>limit||
       (s.time===limit&&s.phase==="choice")||
       (chapter(s.node)===1&&s.time<at(16,12))||
       !s.log.every(l=>Array.isArray(l.added)&&Array.isArray(l.removed)&&record(l.relations))||
       !Number.isInteger(s.sleep)||s.sleep<0||s.sleep>420||
       !record(s.world?.events)||!record(s.world.knowledge)||
       !Object.values(s.world.knowledge).every(record))return null;
    if(s.version===3)upgradeEconomy(s);
    if(s.version===4){
      // Przed wprowadzeniem rachunku w Łomży jedynym wierzycielem był Bolek.
      for(const state of [s,...s.chapters]){
        state.debts={bolek:state!==s&&state.debt===undefined?0:state.debt,kulesza:0};
        delete state.debt;
      }
      s.version=5;
    }
    if(![s,...s.chapters].every(({debts})=>record(debts)&&
       [debts.bolek,debts.kulesza,debts.walek??0].every(n=>Number.isSafeInteger(n)&&n>=0)))return null;
    if(s.hero==="priest"){
      const active=s.phase==="result"?s.log.at(-1).next:s.node;
      const r=s.ride;
      if(r!==undefined&&(!record(r)||![100,150].includes(r.price)||![0,50,r.price].includes(r.paid)||
         !["booked","cancelled","riding","missed","done"].includes(r.status)||
         (r.status==="cancelled"&&r.paid!==0)))return null;
      if(active==="prSettle"&&r?.status!=="riding")return null;
      if(!record(s.letter)||!validLetter(s.letter)||
         !Number.isSafeInteger(s.letter.held)||s.letter.held<0||s.money<0||
         !Number.isSafeInteger(s.money+s.letter.held)||!Number.isSafeInteger(s.cardNet)||
         s.stake!==(active==="prCards"?100:0)||
         (s.letter.place==="legacy"&&s.letter.held)||
         (active==="prLetter"&&(!["priest","prRoom","prInn"].includes(s.letterFrom)||!["table","pocket"].includes(s.letter.place)||
           (s.letterFrom!=="priest"&&s.letter.place!=="pocket"))))return null;
    }
    if(s.node==="intro_tramp"&&!s.log.length&&s.time===sceneTime.tramp)return {...start("tramp"),node:s.node};
    if(s.node==="intro_milk"&&!s.log.length&&!s.flags.jdNew)return {...start("milk"),node:s.node};
    if(s.visited===undefined){
      s.visited={};
      for(const l of s.log){
        visit(s,l.node);
        visit(s,l.visit??l.topic);
        if(l!==s.log.at(-1)||s.phase==="choice")visit(s,l.next);
      }
      if(s.node==="mapa")visit(s,s.origin);
      visit(s,s.node);
    }
    if(!record(s.visited)||!Object.values(s.visited).every(v=>v===true))return null;
    // Starsze demo uznawało rozmowę z Leonem za spotkanie z Walentym.
    if(s.flags.leonAid&&s.flags.wal&&!s.flags.spied&&!s.log.some(l=>l.topic==="wal"))delete s.flags.wal;
    setTime(s,s.time);
    return s;
  }

  // Podgląd i właściwy rzut uwzględniają ten sam ekwipunek sprzed decyzji.
  function parameters(s, [stat, dc, item]) {
    const value = s.stats[stat];
    if (value === undefined || !Number.isInteger(dc)) throw new RangeError("Niepoprawny test cechy");
    const bonus = item && s.items.includes(item) ? 3 : 0;
    const state=s.hero==="tramp"?sobriety(s):"";
    const penalty=state==="pijany"?(stat===2?0:3):state==="kac"&&[1,3,4].includes(stat)?1:0;
    return { stat, dc, mod: mod(value) + bonus - (s.tired ? 2 : 0) - penalty };
  }

  function chance(s, test) {
    if (!test || s.forceSuccess) return 100;
    const { dc, mod } = parameters(s, test);
    // Naturalna 1 zawsze przegrywa, naturalna 20 zawsze wygrywa.
    return clamp(21 + mod - dc, 1, 19) * 5;
  }

  function checkRoll(s, test, roll) {
    if (s.forceSuccess) roll = 20;
    else if (roll === undefined) roll = 1 + Math.floor(Math.random() * 20);
    if (!Number.isInteger(roll) || roll < 1 || roll > 20) throw new RangeError("Rzut spoza zakresu k20");
    const { stat, dc, mod } = parameters(s, test);
    const success = roll === 20 || (roll !== 1 && roll + mod >= dc);
    return { stat, dc, roll, mod, success, ...(s.forceSuccess ? {forced:true} : {}) };
  }

  function choose(s, scene, index, roll, amount) {
    if (s.phase !== "choice") return;
    const choice = scene.choices[index];
    if (!choice || choice.used || choice.locked) return;
    if(choice.latest!==undefined&&s.time>choice.latest)return;
    if(s.flags.jdNew&&choice.topic&&s.flags[choice.topic])return;
    if(s.hero==="tramp"&&/^(sb|st)[A-Z]/.test(choice.topic)&&s.flags[choice.topic])return;
    if(choice.topic&&choice.used===false&&s.flags[choice.topic]&&["prRound","prMichalina","prCounter"].includes(s.node))return;
    if(choice.ok?.round&&(s.node!=="prRound"||s.world.events.cardsOver||choice.roundTime!==s.time))return;
    if(choice.ok?.ride&&(s.flags[choice.topic]||choice.beforeRide!==s.ride||choice.rideTime!==s.time))return;
    if(choice.mailTime!==undefined&&(choice.mailTime!==s.time||choice.ok.next!==s.node||s.flags.impostor))return;
    if (choice.to) {
      if(s.node==="priest")s.innVisited=true;
      if(choice.to==="prCounter")s.counterStart=s.log.length;
      if (choice.to==="mapa") s.origin=s.node;
      if (choice.to==="prLetter")s.letterFrom=["prRoom","prInn"].includes(s.node)?s.node:"priest";
      s.node = choice.to;
      visit(s,s.node);
      return;
    }
    let held=0;
    if(choice.transfer){
      if(!s.letter||s.flags.impostor||s.letter.place==="legacy"||!Number.isSafeInteger(amount)||amount<=0)return;
      if(s.node!=="prLetter"&&!(choice.transfer==="out"&&choice.ok.next===s.node))return;
      held=choice.transfer==="in"?amount:-amount;
      if(held>s.money||s.letter.held+held<0)return;
    }
    const check = choice.test ? checkRoll(s, choice.test, roll) : null;
    const out = check && !check.success ? choice.fail : choice.ok;
    if (!out || !out.next) throw new Error("Brak wyniku lub dalszej sceny dla decyzji: " + choice.label);

    const hero = heroById(s.hero);
    const cost=out.cost??(check&&!check.success?choice.failCost:undefined)??choice.cost;
    const money=(out.money??0)-held;
    if(out.remitted){
      if(out.remitted!==s.letter.held||s.letter.place!=="pocket"||!s.letter.sealed)return;
      held=-out.remitted;
    }
    if(out.stake&&((out.stake>0&&(s.stake||s.flags.prPlayed||s.world.events.cardsOver))||
       (out.stake<0&&s.stake!==-out.stake)))return;
    const creditor=out.creditor??"bolek",balance=(s.debts[creditor]??0)+(out.debt??0);
    if (s.time+cost>limit || !Number.isSafeInteger(s.money+money)||s.money+money<0 ||
        !Number.isSafeInteger(balance)||balance<0) return;
    const {day,period,time}=s;
    advanceTime(s,cost,out.sleep);
    if(out.delayDeparture)s.world.events.sewerynOut=s.time;
    const when=date(time)+" · "+clock(time)+" – "+(s.time%1440<time%1440?date(s.time)+" · ":"")+clock(s.time);
    const next=s.time===limit?"end:demo":out.next;
    const facts=out.facts??actionFacts(s,out.flags||[],choice.topic);
    facts.forEach(f=>remember(s,f));
    const hp = clamp(s.hp + (out.hp ?? 0), 0, hero.maxHp);
    const san = clamp(s.san + (out.san ?? 0), 0, hero.maxSan);
    const items = new Set(s.items);
    for (const item of out.remove || []) items.delete(item);
    for (const item of out.add || []) items.add(item);
    const relations = { ...out.relations };

    // Zapamiętujemy faktyczne zmiany, m.in. leczenie ograniczone maksimum postaci.
    s.log.push({
      node: s.node, face:out.face??scene.face, title: scene.title, text: scene.text, choice: choice.label,
      cost, when, money, held, remitted:out.remitted, round:out.round, stake:out.stake||0, debt:out.debt||0, stats:out.stats||{},
      account:out.remitted?"Bronisława":held?"Dom":out.stake||out.round?"Furmani":out.debt?({bolek:"Bolek",kulesza:"Kulesza",walek:"Walek"})[creditor]:out.account,
      voices: scene.voices, reply: out.voices, speaker: s.flags.impostor?36:portraits[s.hero],
      day, period, time, until:s.time, facts, topic: choice.topic,visit:out.visit,
      village: out.village, self: out.self, result: out.text, next, hp: hp - s.hp, san: san - s.san,
      added: [...items].filter(item => !s.items.includes(item)),
      removed: s.items.filter(item => !items.has(item)), relations, check
    });
    s.hp = hp;
    s.san = san;
    s.items = [...items];
    s.money+=money;
    if(out.ride)s.ride={...out.ride};
    if(held)s.letter.held+=held;
    if(out.remitted)s.letter.remitted=out.remitted;
    if(out.round)s.cardNet+=money;
    if(out.draft)s.letter.draft=out.draft;
    if(out.place)s.letter.place=out.place;
    if(out.stake){
      s.stake+=out.stake;
      if(out.stake<0){
        s.flags.prPlayed=true;
        s.cardNet=money+out.stake;
      }
    }
    if(out.debt)s.debts[creditor]=balance;
    for (const [i,n] of Object.entries(out.stats||{})) s.stats[i]+=n;
    if (choice.topic) s.flags[choice.topic] = true;
    for (const flag of out.flags || []) s.flags[flag] = true;
    for (const [name, delta] of Object.entries(relations)) {
      s.relations[name] = (s.relations[name] ?? 0) + delta;
    }
    if(out.effect)out.effect(s);
    if (hp === 0) s.ending = "hp";
    else if (san === 0) s.ending = "san";
    s.phase = "result";
    visit(s,out.visit??choice.topic);
    if(out.travel && next!=="end:demo" && !s.ending){s.node=next;visit(s,next);s.phase="choice"}
  }

  function advance(s) {
    if (s.phase === "end") return;
    if (s.phase === "recap") {
      if(s.pending==="end:demo"){s.ending="demo";s.phase="end"}
      else {s.node = s.pending;visit(s,s.node);s.phase="choice"}
      delete s.pending;
      return;
    }
    const next = s.phase === "result" ? s.log.at(-1).next : scenes[s.node](s).next;
    if (!next) return;
    if (s.ending) {
      s.phase = "end";
      return;
    }
    if(chapter(s.node)===0&&sceneTime[next]>s.time){
      const rest=overnight(s,next);
      advanceTime(s,sceneTime[next]-s.time,rest);
    }
    if (chapter(next) !== chapter(s.node)) {
      s.chapters.push(recapFor(s));
      s.pending = next;
      s.phase = "recap";
    } else {
      s.node = next;
      visit(s,next);
      s.phase = "choice";
    }
  }

  return { stats, heroes, start, mod, chance, checkRoll, choose, advance, periods, hours, visitStatus,
    at, limit, date, clock, setTime, advanceTime, actor, knows, remember, restore, availablePrize };
})();

// List Antoniego. W dawnym zapisie draft zawierał pojedynczy dopisek.
const mailLines={
 start:'Mamo kochana, dostałem posadę w Wilczych Dołach.',
 father:'Czy Tata jeszcze się podpiera laską? Mama mi napisze, jak jest naprawdę, bo on mi już na Wielkanoc pisał, że go noga całkiem przestała boleć.',
 post:'Niech Mama pisze już na plebanię w Wilczych Dołach. Tylko proszę na kopercie dopisać moje imię i nazwisko, żeby ksiądz proboszcz przez omyłkę nie otworzył.',
 parish:'Mama pamięta, jak się Tata śmiał, że mi jeszcze przyjdzie na wsi kury od ołtarza odganiać? Jak przyjadę, to mu napiszę, czy miał rację.',
 visit:'Tak bym chciał wpaść do Was choć na jeden dzień. Mama tylko niech zaraz nie piecze, bo jeszcze nie wiem, kiedy mnie proboszcz puści.',
 bill:'Czy doktor przyjechał jeszcze po tym chłopaku z maścią? Bo na rachunku za tamten dzień policzył sobie za wizytę, a Mama mi pisała, żeście się go nie doczekali.',
 plain:'Z pieniędzmi muszę Mamę prosić o cierpliwość. Jeszcze nawet nie wiem, którego u nas płacą.',
 ask:'Głupio mi Mamę o to prosić, ale gdyby się dało pożyczyć ze dwa złote do pierwszego, bardzo by mi się przydały.',
 refuse:'Nie dam rady zapłacić za doktora. Proszę, niech Mama na mnie z tym nie czeka.',
 promise:'Jak tylko dostanę pierwszą pensję, zaraz Wam poślę, ile będę mógł.',
 pledge:amount=>'Zaraz po pierwszej wypłacie poślę Mamie '+zl(amount)+'. Tyle na pewno będę mógł dać.'
};
const moneyLines=['plain','ask','refuse','promise','pledge'];
function validLetter(l){
 const paragraphs=l.paragraphs??[];
 return ['table','pocket','legacy','given','sent'].includes(l.place)&&
  ['start','father','post','plain'].includes(l.draft)&&
  Array.isArray(paragraphs)&&new Set(paragraphs).size===paragraphs.length&&
  paragraphs.every(k=>typeof k==='string'&&Object.hasOwn(mailLines,k)&&k!=='start'&&k!==l.draft)&&
  [l.draft,...paragraphs].filter(k=>moneyLines.includes(k)).length<=1&&
  (paragraphs.includes('pledge')?Number.isSafeInteger(l.promised)&&l.promised>0:l.promised===undefined)&&
  [l.sealed,l.opened,l.destroyed].every(v=>v===undefined||typeof v==='boolean')&&
  (!l.destroyed||(!l.sealed&&l.draft==='start'&&!paragraphs.length))&&
  (!['given','sent'].includes(l.place)||l.sealed===true)&&
  (l.remitted===undefined||(l.place==='given'&&Number.isSafeInteger(l.remitted)&&l.remitted>0&&l.held===0));
}
function letterText(s){
 const l=s.letter;
 if(l.place==='sent')return 'List do matki wrzuciłeś do skrzynki na dworcu.';
 if(l.place==='given')return 'Zaklejony list do matki został u Bronisławy. Obiecała go nadać.';
 if(l.destroyed)return 'Swoją odpowiedź podarłeś. '+(l.place==='table'?'List od matki został pod kałamarzem.':'List od matki masz przy sobie.');
 if(l.sealed)return 'Na zaklejonej kopercie nad adresem matki widnieje znaczek.'+
  (l.opened?' Spod paska papieru wystaje postrzępiony brzeg.':'');
 const head=mailLines.start+(l.draft==='start'?'':' '+mailLines[l.draft]);
 return '„'+[head,...(l.paragraphs||[]).map(k=>k==='pledge'?mailLines.pledge(l.promised):mailLines[k])].join('\n\n')+'”';
}
function letterBalance(s){
 const l=s.letter;
 if(l.remitted)return 'Bronisława ma nadać rodzicom przekaz na '+zl(l.remitted)+'.';
 return l.held?'W portmonetce, osobno, trzymasz dla rodziców '+zl(l.held)+'.':'Jeszcze nic nie odłożyłeś dla rodziców.';
}
function mailSummary(s){
 const l=s.letter;
 const state=l.destroyed||['given','sent'].includes(l.place)?letterText(s):
  l.place==='table'?'List od matki i odpowiedź zostały w łomżyńskiej gospodzie.':
  l.sealed?'Zaklejony list do matki masz nadal przy sobie.':'Odpowiedź do matki masz nadal przy sobie.';
 return state+(l.promised?' W liście obiecałeś matce '+zl(l.promised)+' po wypłacie.':'')+
  (l.held||l.remitted?' '+letterBalance(s):'');
}

function letterPage(s){
 const l=s.letter;
 return D(letterText(s),
  l.opened&&!l.sealed&&!l.destroyed?'Przy otwieraniu naderwałeś brzeg koperty. Na razie przytrzymujesz go kciukiem.':
  !l.destroyed&&!l.sealed&&l.draft==='start'&&!l.paragraphs?.length?'Pod nazwą wsi rozlał ci się kleks. Na resztę listu została prawie cała strona.':null,
  letterBalance(s),
  s.letterFrom==='priest'&&s.world.events.innClosed?'Od drzwi dochodzi szczęk rygla. Kulesza czeka, aż zbierzesz rzeczy.':
  s.letterFrom==='prRoom'&&s.time>=sceneTime.prInn?'Od ściany dobiega stukanie. Za oknem zaczyna się już rozwidniać.':
  s.letterFrom==='prInn'&&s.time>=RPG.at(15,5,45)?'Do odjazdu kolejki został kwadrans. Z sieni woła cię Bronisława.':null);
}
function mailChoice(s,topic,label,text,cost,extra={}){
 return {...C(label,s.node,text,{cost,...extra}),topic,mailTime:s.time};
}
function letterChoices(s){
 const l=s.letter,back=s.letterFrom;
 const deadline=back==='priest'?RPG.at(14,23):back==='prRoom'?sceneTime.prInn:RPG.at(15,5,45);
 if(s.time>=deadline)return [go(back==='priest'?'Zbiorę się do wyjścia.':'Skończę na tym.',back==='priest'?'prExit':'prInn')];
 const options=[
  go(back==='prInn'?'Wrócę do pakowania.':'Odłożę pióro.',back),
  back==='priest'&&billLink(s),
  s.money>0&&transferChoice('in','Odłożę pieniądze dla rodziców.',l.held?'Dokładasz pieniądze do pozostałych i starannie zaginasz brzegi papieru.':'Zawijasz pieniądze w skrawek papieru. Na wierzchu piszesz ołówkiem „Dom” i chowasz pakiecik w osobnej przegródce portmonetki.'),
  l.held>0&&transferChoice('out','Wyjmę pieniądze z odłożonej sumy.','Rozwijasz papier i przekładasz potrzebną kwotę do portmonetki.')
 ];
 function action(topic,label,text,cost,patch){
  options.push(mailChoice(s,topic,label,text,cost,{effect:state=>{
   Object.assign(state.letter,patch);
   if(patch.paragraphs&&!patch.paragraphs.includes('pledge'))delete state.letter.promised;
  }}));
 }
 if(l.destroyed){
  action('prRewrite','Zacznę na nowej kartce.','Zanim wymyślisz, jak się usprawiedliwić przed matką, piszesz jej chociaż, dokąd cię posyłają.',10,{destroyed:false});
 }else if(l.sealed){
  action('prReopen','Otworzę kopertę. Zostanie ślad.','Ostrożnie wsuwasz paznokieć pod klapkę. Klej puścił tylko w jednym rogu. Reszta odchodzi razem z wierzchnią warstwą papieru.',2,{sealed:false,opened:true});
 }else{
  const more=l.paragraphs||[];
  const edit=(draft,label)=>{
   if(l.draft===draft||more.includes(draft))return;
   options.push(mailChoice(s,'edit'+draft,label,'„'+mailLines[draft]+'”',l.draft==='start'?10:5,{draft}));
  };
  edit('father',l.draft==='start'?'Zapytam o nogę ojca.':'Zamiast pierwszego dopisku zapytam o nogę ojca.');
  if(!more.some(k=>moneyLines.includes(k)))edit('plain',l.draft==='start'?'Napiszę, że z pieniędzmi muszą poczekać.':'Zamiast pierwszego dopisku poproszę, żeby poczekali na pieniądze.');
  edit('post',l.draft==='start'?'Napiszę, dokąd mają przysyłać listy.':'Zamiast pierwszego dopisku podam adres do korespondencji.');
  const append=(key,label)=>{
   if(l.draft===key||more.includes(key)||(moneyLines.includes(key)&&[l.draft,...more].some(k=>moneyLines.includes(k))))return;
   const next={paragraphs:[...more,key]};
   if(key==='pledge')next.promised=l.held;
   const text=key==='pledge'?mailLines.pledge(l.held):mailLines[key];
   action('append'+key[0].toUpperCase()+key.slice(1),label,'„'+text+'”',10,next);
  };
  if(l.draft!=='start'){
   append('father','Dopiszę jeszcze pytanie o nogę ojca.');
   append('post','Dopiszę też, gdzie do mnie pisać.');
  }
  append('parish','Przypomnę ojcu jego żart o parafii.');
  append('visit','Napiszę, że chciałbym ich odwiedzić.');
  if(s.flags.prPrevious&&s.hidden.prLetterBill)append('bill','Zapytam matkę o drugą wizytę na rachunku doktora.');
  append('ask','Poproszę rodziców o pożyczkę.');
  append('refuse','Napiszę, że nie pomogę zapłacić doktorowi.');
  append('promise','Obiecam pieniądze po pierwszej wypłacie.');
  if(l.held)append('pledge','Obiecam, że po wypłacie przyślę im '+zl(l.held)+'.');
  if(more.length)action('prUndoParagraph','Skreślę ostatni akapit.','Prowadzisz dwie proste kreski przez ostatnie zdania.',2,{paragraphs:more.slice(0,-1)});
  if(l.draft!=='start'||more.length)action('prClearLetter','Zostawię tylko pierwsze zdanie.','Przepisujesz na czysto wiadomość o posadzie. Przy drugim zdaniu odkładasz pióro.',5,{draft:'start',paragraphs:[]});
  action('prSealLetter','Podpiszę list i zakleję kopertę.',l.opened?'Składasz kartkę wzdłuż zagięć i naklejasz pasek papieru na rozdarty brzeg koperty.':'Po podpisie wycierasz stalówkę. Z listu matki przepisujesz adres na kopertę ze znaczkiem i starannie zaklejasz brzeg.',2,{sealed:true});
  action('prTear','Podrę odpowiedź. List matki zachowam.','Drzesz odpowiedź na wąskie paski. Przez papier listu od matki wciąż widać odciśnięte pierwsze słowa.',1,{destroyed:true,draft:'start',paragraphs:[]});
 }
 if(back==='priest'){
  const sheets=l.destroyed?'list od matki':l.sealed?'list od matki i kopertę':'obie kartki';
  options.push(l.place==='table'?C('Schowam list do kieszeni.','priest','Wsuwasz '+sheets+' do kieszeni na brewiarz.',{place:'pocket',cost:1}):
   C('Zostawię '+sheets+' na stole.','priest','Kładziesz '+sheets+' pod kałamarzem.',{place:'table',cost:1}));
 }
 return options.filter(c=>c&&(c.to||s.time+c.ok.cost<=deadline));
}

function giveMail(s,deadline=RPG.at(15,5,45)){
 const l=s.letter;
 if(s.flags.impostor||l.place!=='pocket'||!l.sealed||s.time+2>deadline)return [];
 const give=(amount)=>mailChoice(s,amount?'prGiveMoney':'prGiveLetter',
  amount?'Powierzę Bronisławie list i '+zl(amount)+' na przekaz.':'Poproszę Bronisławę o nadanie samego listu.',
  D(amount?'Kładziesz na stole kopertę, a obok rozwijasz zawiniątko z napisem „Dom”.':'Podajesz gospodyni zaadresowaną kopertę.',
   amount?['ja','Poszłaby pani z tym na pocztę? Chciałbym, żeby przekaz doszedł do matki przed Wszystkimi Świętymi.']:['ja','Mogłaby pani wrzucić po drodze?'],
   amount?[43,'Pójdę, jak tylko otworzą. Za przekaz sama zapłacę, niech już matka dostanie wszystko.']:[43,'U mnie nie zginie.'],
   amount?'Bronisława przelicza pieniądze i na osobnej kartce zapisuje kwotę obok adresu matki.':'Bronisława wkłada list do koszyka, między dwa złożone ręczniki.'),
  2,{place:'given',remitted:amount||undefined,facts:(amount?['letterEntrusted','moneyEntrusted']:['letterEntrusted'])
    .map(fact=>({fact,source:s.node,who:['priest','Bronisława']}))});
 return l.held?[give(l.held),give(0)]:[give(0)];
}
function dropMail(s){
 const l=s.letter;
 if(s.flags.impostor||l.place!=='pocket'||!l.sealed)return [];
 return [mailChoice(s,'prDropMail','Wrzucę list do skrzynki na dworcu.'+(l.held?' Pieniądze zostawię przy sobie.':''),
  'Koperta zaczepia się rogiem o klapkę. Popychasz ją palcem, aż słyszysz, jak spada na dno skrzynki.',1,
  {place:'sent',facts:[{fact:'letterPosted',source:s.node,who:['priest']}]})];
}

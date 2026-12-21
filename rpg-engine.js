"use strict";

const RPG = (() => {
  const stats = ["Charyzma", "Inteligencja", "Siła", "Zręczność", "Percepcja"];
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
    return {
      hero: id, node: id, hp: hero.maxHp, san: hero.maxSan, items: [equipment[id]],
      flags: {}, relations: {}, chapters: [], log: [], phase: "choice", ending: null
    };
  }

  // Podgląd i właściwy rzut uwzględniają ten sam ekwipunek sprzed decyzji.
  function parameters(s, [stat, dc, item]) {
    const value = heroById(s.hero).stats[stat];
    if (value === undefined || !Number.isInteger(dc)) throw new RangeError("Niepoprawny test cechy");
    const bonus = item && s.items.includes(item) ? 3 : 0;
    return { stat, dc, mod: mod(value) + bonus };
  }

  function chance(s, test) {
    if (!test) return 100;
    const { dc, mod } = parameters(s, test);
    // Naturalna 1 zawsze przegrywa, naturalna 20 zawsze wygrywa.
    return clamp(21 + mod - dc, 1, 19) * 5;
  }

  function checkRoll(s, test, roll = 1 + Math.floor(Math.random() * 20)) {
    if (!Number.isInteger(roll) || roll < 1 || roll > 20) throw new RangeError("Rzut spoza zakresu k20");
    const { stat, dc, mod } = parameters(s, test);
    const success = roll === 20 || (roll !== 1 && roll + mod >= dc);
    return { stat, dc, roll, mod, success };
  }

  function choose(s, scene, index, roll) {
    if (s.phase !== "choice") return;
    const choice = scene.choices[index];
    if (!choice) return;
    const check = choice.test ? checkRoll(s, choice.test, roll) : null;
    const out = check && !check.success ? choice.fail : choice.ok;
    if (!out || !out.next) throw new Error("Brak wyniku lub dalszej sceny dla decyzji: " + choice.label);

    const hero = heroById(s.hero);
    const hp = clamp(s.hp + (out.hp ?? 0), 0, hero.maxHp);
    const san = clamp(s.san + (out.san ?? 0), 0, hero.maxSan);
    const items = new Set(s.items);
    for (const item of out.remove || []) items.delete(item);
    for (const item of out.add || []) items.add(item);
    const relations = { ...out.relations };

    // Zapamiętujemy faktyczne zmiany, m.in. leczenie ograniczone maksimum postaci.
    s.log.push({
      node: s.node, title: scene.title, text: scene.text, choice: choice.label,
      village: out.village, self: out.self, result: out.text, next: out.next, hp: hp - s.hp, san: san - s.san,
      added: [...items].filter(item => !s.items.includes(item)),
      removed: s.items.filter(item => !items.has(item)), relations, check
    });
    s.hp = hp;
    s.san = san;
    s.items = [...items];
    for (const flag of out.flags || []) s.flags[flag] = true;
    for (const [name, delta] of Object.entries(relations)) {
      s.relations[name] = (s.relations[name] ?? 0) + delta;
    }
    if (hp === 0) s.ending = "hp";
    else if (san === 0) s.ending = "san";
    s.phase = "result";
  }

  function advance(s) {
    if (s.phase === "end") return;
    if (s.phase === "recap") {
      s.node = s.pending;
      delete s.pending;
      s.phase = "choice";
      return;
    }
    const next = s.phase === "result" ? s.log.at(-1).next : scenes[s.node](s).next;
    if (!next) return;
    if (!s.ending && next.startsWith("end:")) s.ending = next.slice(4);
    if (s.ending) {
      s.phase = "end";
    } else if (chapter(next) !== chapter(s.node)) {
      s.chapters.push(recapFor(s));
      s.pending = next;
      s.phase = "recap";
    } else {
      s.node = next;
      s.phase = "choice";
    }
  }

  return { stats, heroes, start, mod, chance, choose, advance };
})();

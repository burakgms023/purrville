import assert from 'node:assert/strict';
import { LEVELS, makeDeck, memoryLevel, rushBoard, memoryStars, pizzaLevel, endlessOrder, makeOrder, samePizza, pizzaStars, unlocked } from '../src/logic.js';
import { PICTURES } from '../src/art.js';

const pics = Object.keys(PICTURES);
const fitsGrid = (cfg, tag) => {
  const deck = makeDeck(pics, cfg.pairs);
  assert.equal(deck.length, cfg.pairs * 2, tag);
  assert.ok(pics.length >= cfg.pairs, `${tag}: enough pictures`);
  const counts = {};
  deck.forEach(p => counts[p] = (counts[p] || 0) + 1);
  assert.ok(Object.values(counts).every(c => c === 2), `${tag}: every picture twice`);
  assert.equal(deck.length % cfg.cols, 0, `${tag}: grid fills evenly`);
};
for (let n = 1; n <= LEVELS; n++) fitsGrid(memoryLevel(n), `memory ${n}`);
for (let b = 0; b < 20; b++) fitsGrid(rushBoard(b), `rush ${b}`);
assert.equal(memoryStars(6, 6), 3);
assert.equal(memoryStars(20, 6), 1);

const checkOrders = (cfg, tag) => {
  for (let i = 0; i < 30; i++) {
    const o = makeOrder(cfg);
    const [min, max] = cfg.toppings;
    assert.ok(o.toppings.length >= min && o.toppings.length <= max, tag);
    assert.ok(samePizza(o, { ...o, toppings: [...o.toppings].reverse() }), 'order-independent');
    assert.ok(!samePizza(o, { ...o, cheese: !o.cheese }));
    assert.ok(!samePizza(o, { ...o, toppings: o.toppings.slice(1) }));
  }
};
for (let n = 1; n <= LEVELS; n++) checkOrders(pizzaLevel(n), `pizza ${n}`);
for (let i = 0; i < 40; i++) { checkOrders(endlessOrder(i), `endless ${i}`); assert.ok(endlessOrder(i).time >= 10); }

assert.equal(pizzaStars(5, 5), 3);
assert.equal(pizzaStars(2, 5), 0);
assert.ok(unlocked([], 1) && !unlocked([], 2) && unlocked([1], 2) && !unlocked([0], 2));
console.log('logic ok');

import { simonLevel, extendSeq, simonStars, dailyMissions, trackMission, seeded } from '../src/logic.js';
for (let n = 1; n <= LEVELS; n++) {
  const l = simonLevel(n);
  assert.ok([4, 6, 9].includes(l.pads) && l.length >= 3 && l.length <= 13 && l.speed >= 330, `simon ${n}`);
}
let seq = [];
for (let i = 0; i < 50; i++) seq = extendSeq(seq, 4);
assert.ok(seq.length === 50 && seq.every(p => p >= 0 && p < 4));
assert.deepEqual([0, 1, 2, 3].map(simonStars), [3, 2, 1, 0]);

const a = dailyMissions('2026-12-10'), b = dailyMissions('2026-12-10');
assert.deepEqual(a, b, 'same day, same missions');
let prevTypes = null;
for (let d = 0; d < 400; d++) {
  const dt = new Date(Date.UTC(2026, 11, 1 + d));
  const ms = dailyMissions(`${dt.getUTCFullYear()}-${dt.getUTCMonth() + 1}-${dt.getUTCDate()}`);
  const types = ms.map(m => m.type);
  assert.equal(ms.length, 5);
  assert.equal(new Set(types).size, 5, 'five different missions');
  assert.ok(types.some(t => ['level:paint', 'colors', 'pastel', 'run:paint'].includes(t)), 'a Renk Sihirbazı mission every day');
  if (prevTypes) assert.ok(types.every(t => !prevTypes.includes(t)), `day ${d} repeats yesterday`);
  ms.forEach(m => assert.ok(m.goal > 0 && m.text.includes(String(m.goal)) || m.goal === 1));
  prevTypes = types;
}
assert.ok(seeded('x')() !== seeded('y')());
const ms = [{ type: 'three', goal: 2, kind: 'count' }, { type: 'run:pizza', goal: 5, kind: 'best' }];
const st = { progress: [] };
assert.equal(trackMission(st, ms, 'three').length, 0);
assert.equal(trackMission(st, ms, 'three').length, 1, 'completes on goal');
assert.equal(trackMission(st, ms, 'three').length, 0, 'does not complete twice');
trackMission(st, ms, 'run:pizza', 3); trackMission(st, ms, 'run:pizza', 2);
assert.equal(st.progress[1], 3, 'best keeps the best run');
assert.equal(trackMission(st, ms, 'run:pizza', 9).length, 1);
assert.equal(st.progress[1], 5, 'capped at goal');
console.log('simon + daily ok');

import { mixColor, sameRecipe, paintLevel, colorName, PAINT_RUSH, closeness } from '../src/logic.js';
assert.equal(mixColor({}), null);
assert.equal(mixColor({ r: 1 }), '#ff0000');
const [gr, gg, gb] = mixColor({ y: 1, b: 1 }).match(/\w\w/g).map(h => parseInt(h, 16));
assert.ok(gg > gr && gg > gb, 'yellow + blue is green');
const [or, og, ob] = mixColor({ r: 1, y: 1 }).match(/\w\w/g).map(h => parseInt(h, 16));
assert.ok(or > og && og > ob, 'red + yellow is orange');
assert.ok(sameRecipe({ r: 2, y: 2 }, { r: 1, y: 1 }) && !sameRecipe({ r: 2, y: 1 }, { r: 1, y: 1 }) && !sameRecipe({ r: 1 }, { r: 1, w: 1 }));
for (let n = 1; n <= LEVELS; n++) {
  const l = paintLevel(n);
  assert.ok(l.targets >= 3 && l.targets <= 6 && ['full', 'colors'].includes(l.hint));
  l.pool.forEach(t => assert.ok(Object.keys(t).length <= 3, 'at most three paints'));
  l.pool.forEach(t => {
    assert.ok(Object.values(t).reduce((a, v) => a + v, 0) <= l.maxDrops, 'reachable within the drop limit');
    assert.notEqual(colorName(t), 'Gizemli renk', `named ${JSON.stringify(t)}`);
  });
}
PAINT_RUSH.pool.forEach(t => assert.ok(mixColor(t)));
assert.equal(closeness({ r: 1, y: 1 }, { r: 2, y: 2 }), 1, 'same proportions are a full match');
assert.ok(closeness({ r: 1, y: 1 }, { r: 2, y: 1 }) > closeness({ r: 1, y: 1 }, { b: 1 }), 'nearer mix scores higher');
assert.equal(closeness({ r: 1 }, {}), 0);
console.log('paint ok');

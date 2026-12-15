// Run with node --test tests/seating.test.cjs from the project root.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Exercise the embedded allocator without a browser or any build step.
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
function room(elements = {}) {
  const context = vm.createContext({
    document: { addEventListener() {}, getElementById: id => elements[id] }
  });
  vm.runInContext(script, context);
  return vm.runInContext(`
    saveState = renderAll = showToast = () => {};
    ({ state, pods: PODS, seats: SEATS, shuffle: randomizeSeats, click: handleSeatClick,
       renderBoard, renderFloorPlan, renderClassicIndex, rankCard })
  `, context);
}

function roster(n) {
  return Array.from({length: n}, (_, i) => ({id: 'student-' + i}));
}

test('Playing cards pair each printed rank with its own illustration or exact pip count', () => {
  const {rankCard} = room();
  for (const [rank, name, xy] of [
    ['A', 'Ace', '0 0'], ['K', 'King', '256 0'], ['Q', 'Queen', '0 256'], ['J', 'Jack', '256 256']
  ]) {
    const card = rankCard(rank);
    assert.ok(card.includes('Pod ' + name));
    assert.ok(card.includes('viewBox="' + xy + ' 256 256"'));
    assert.ok(card.includes('>' + rank + '</text>'));
    assert.match(card, /#court-art/);
  }
  for (const rank of ['3', '5', '7', '8', '10']) {
    const card = rankCard(rank);
    assert.equal((card.match(/#spade-pip/g) || []).length, Number(rank));
    assert.ok(card.includes('>' + rank + '</text>'));
  }
});

test('Classic View maps abbreviated names to pods in alphabetical order and keeps seats fixed', () => {
  const map = {}, left = {}, right = {}, count = {};
  const {state, renderFloorPlan, renderClassicIndex} = room({
    'pods-layer': map, 'index-left': left, 'index-right': right, 'board-count': count
  });
  state.roster = [
    {id: 'z', displayName: 'Zoe P.', fullName: 'Zoe Private'},
    {id: 'a', displayName: 'Ana P.', fullName: 'Ana Private'}
  ];
  state.assignments = {'A-1': 'z', '10-2': 'a'};
  state.lockedSeats.add('10-2');
  state.view = 'classic';
  renderFloorPlan();
  renderClassicIndex();
  assert.match(left.innerHTML, /Pod 10[\s\S]*<span>Ana P\./);
  assert.match(right.innerHTML, /Pod Ace[\s\S]*<span>Zoe P\./);
  assert.doesNotMatch(map.innerHTML + left.innerHTML + right.innerHTML, /Private/);
  assert.equal((map.innerHTML.match(/data-seat-id=/g) || []).length, 29);
  assert.equal((map.innerHTML.match(/class="rank-card"/g) || []).length, 9);
  assert.deepEqual(state.assignments, {'A-1': 'z', '10-2': 'a'});
  assert.ok(state.lockedSeats.has('10-2'));
});

test('Projector shows each desk once, in room order, using only display names', () => {
  const board = {
    clientWidth: 1920, clientHeight: 1006,
    setAttribute() {}, contains: () => false, querySelectorAll: () => []
  };
  const count = {};
  const {state, seats, shuffle, renderBoard} = room({'board-chart': board, 'board-count': count});
  state.podSize = '2';
  state.roster = roster(20).map((student, i) => ({
    ...student, displayName: 'Test' + i + ' P.', fullName: 'Test' + i + ' Private'
  }));
  shuffle();
  const before = JSON.stringify(state.assignments);
  renderBoard();
  const ids = Array.from(board.innerHTML.matchAll(/data-seat-id="([^"]+)"/g), m => m[1]);
  assert.deepEqual(ids, Array.from(seats, s => s.id));
  assert.equal((board.innerHTML.match(/class="rank-card"/g) || []).length, 9);
  assert.equal((board.innerHTML.match(/>Test\d+ P\.<\/text>/g) || []).length, 18);
  assert.doesNotMatch(board.innerHTML, /Private|<title>/);
  assert.match(count.innerHTML, /2 unassigned/);
  assert.equal(JSON.stringify(state.assignments), before);
});

for (const [size, rowLimits] of [['all', [11, 9, 9]], ['3', [9, 9, 9]], ['2', [6, 6, 6]]]) {
  test('Seat smaller classes from the front, mode ' + size, () => {
    const {state, pods, seats, shuffle} = room();
    assert.equal(state.fillOrder, 'front');
    assert.equal(state.podSize, 'all');
    state.podSize = size;
    const limit = size === 'all' ? Infinity : Number(size);
    for (let count = 0; count <= 32; count++) {
      state.roster = roster(count);
      shuffle();
      const taken = seats.filter(s => state.assignments[s.id]);
      assert.equal(new Set(taken.map(s => state.assignments[s.id])).size, taken.length);
      let remaining = count;
      for (const [i, capacity] of rowLimits.entries()) {
        assert.equal(taken.filter(s => s.row === i + 1).length, Math.min(capacity, remaining));
        remaining = Math.max(0, remaining - capacity);
      }
      const sizes = pods.map(p => p.seats.filter(s => state.assignments[s.id]).length);
      assert.ok(sizes.every(n => n <= limit));
      if (size !== 'all') assert.ok(sizes.filter(n => n > 0 && n < limit).length <= 1);
    }
  });
}

test('Anywhere keeps partners together and preserves locks on nonstandard desks', () => {
  const {state, pods, shuffle} = room();
  state.fillOrder = 'anywhere';
  state.podSize = '2';
  state.roster = roster(12);
  state.assignments['Q-4'] = state.roster[0].id;
  state.lockedSeats.add('Q-4');
  state.lockedSeats.add('A-1');
  for (let i = 0; i < 25; i++) {
    shuffle();
    assert.equal(state.assignments['Q-4'], state.roster[0].id);
    assert.ok(!state.assignments['A-1']);
    const ids = Object.values(state.assignments).filter(Boolean);
    assert.equal(ids.length, 12);
    assert.equal(new Set(ids).size, 12);
    for (const pod of pods) {
      const n = pod.seats.filter(s => state.assignments[s.id]).length;
      assert.ok(n === 0 || n === 2);
    }
  }
});

test('Complete a locked back pair and use the front for the other pairs', () => {
  const {state, seats, shuffle} = room();
  state.podSize = '2';
  state.roster = roster(6);
  state.assignments['J-3'] = state.roster[0].id;
  state.lockedSeats.add('J-3');
  shuffle();
  const seated = seats.filter(s => state.assignments[s.id]);
  assert.equal(seated.filter(s => s.podId === 'J').length, 2);
  assert.equal(seated.filter(s => s.row === 1).length, 4);
});

test('Manual swaps respect the pod limit in either click order', () => {
  const {state, click} = room();
  state.podSize = '2';
  state.assignments = {'A-1': 'one', 'A-2': 'two', 'K-1': 'three'};
  click('K-1'); click('A-3');
  click('A-3'); click('K-1');
  assert.equal(state.assignments['K-1'], 'three');
  assert.ok(!state.assignments['A-3']);
  click('A-1'); click('A-3');
  assert.equal(state.assignments['A-3'], 'one');
  click('A-3'); click('K-1');
  assert.equal(state.assignments['K-1'], 'one');
  assert.equal(state.assignments['A-3'], 'three');
});

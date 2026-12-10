// Запуск: node tests/economy.test.js (без бібліотек).
import assert from 'node:assert/strict';
// import * as eco from '../js/economy.js';

let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }

// Тести додаються разом з функціями в js/economy.js.
test('harness працює', () => assert.equal(1 + 1, 2));

console.log(`\nПройшло: ${passed}`);

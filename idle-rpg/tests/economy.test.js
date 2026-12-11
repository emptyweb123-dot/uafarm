// Запуск: node idle-rpg/tests/economy.test.js (без бібліотек).
import assert from 'node:assert/strict';

let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }

// Тести додаються разом з розрахунками в js/.
test('harness працює', () => assert.equal(1 + 1, 2));

console.log(`\nПройшло: ${passed}`);

const test = require('node:test');
const assert = require('node:assert');
const sum = require('../src/sum.js');

test('sum adds two positive numbers', () => {
  assert.strictEqual(sum(1, 2), 3);
});

test('sum adds two negative numbers', () => {
  assert.strictEqual(sum(-1, -2), -3);
});

test('sum adds positive and negative numbers', () => {
  assert.strictEqual(sum(5, -3), 2);
});

test('sum adds zero', () => {
  assert.strictEqual(sum(0, 5), 5);
  assert.strictEqual(sum(5, 0), 5);
});

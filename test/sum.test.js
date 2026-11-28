'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { sum } = require('../src/sum.js');

test('sum(2, 3) returns 5', () => {
  assert.equal(sum(2, 3), 5);
});

test('sum(-1, 1) returns 0', () => {
  assert.equal(sum(-1, 1), 0);
});

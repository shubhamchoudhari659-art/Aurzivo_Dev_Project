import assert from 'node:assert/strict';
import {test} from 'node:test';
import {digitalCategories, digitalServiceIcons} from '../src/data/services.js';

test('every digital service has a distinct Lucide icon', () => {
  const serviceNames = digitalCategories.flatMap((category) => category.services.map(([name]) => name));
  const icons = serviceNames.map((name) => digitalServiceIcons[name]);

  assert.ok(icons.every(Boolean), 'every service should have an assigned icon');
  assert.equal(new Set(icons).size, serviceNames.length, 'each service should use a unique icon');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { mathematicsModules, mathematicsTopicCount, mathematicsTopics } from '../src/data/mathematics.js';
import { lessons } from '../src/data/index.js';
const exercismLibrary = JSON.parse(await readFile(new URL('../src/data/exercism-library.json', import.meta.url), 'utf8'));

test('mathematics curriculum covers twelve CS-focused modules and sixty-four topics', () => {
  assert.equal(mathematicsModules.length, 12);
  assert.equal(mathematicsTopicCount, 64);
  assert.equal(mathematicsTopics.length, 64);
  assert.equal(new Set(mathematicsTopics.map(topic => topic.id)).size, 64);
  for (const id of ['foundations', 'linear-algebra', 'calculus', 'optimization', 'probability', 'statistics', 'discrete-math', 'algorithms', 'numerical-methods', 'graphics-math', 'security-math', 'machine-learning-math']) {
    assert.ok(mathematicsModules.some(module => module.id === id), `${id} module is missing`);
  }
  for (const id of ['vectors', 'eigenvectors', 'gradients', 'gradient-descent', 'conditional-bayes', 'regression', 'graph-theory', 'asymptotics', 'floating-point', 'quaternions', 'modular-arithmetic', 'neural-backprop']) {
    assert.ok(mathematicsTopics.some(topic => topic.id === id), `${id} topic is missing`);
  }
});

test('every mathematics topic includes explanation formula application and example', () => {
  for (const topic of mathematicsTopics) {
    assert.ok(topic.title.length > 0);
    assert.ok(topic.summary.length > 20);
    assert.ok(topic.formula.length > 0);
    assert.ok(topic.explanation.length >= 2);
    assert.ok(topic.explanation.every(paragraph => paragraph.length > 40));
    assert.ok(topic.application.length > 30);
    assert.ok(topic.example.length > 10);
    assert.ok(mathematicsModules.some(module => module.id === topic.moduleId));
  }
});

test('mathematics progress identifiers remain unique and fit export limits', () => {
  const mathIds = mathematicsTopics.map(topic => `math-${topic.id}`);
  const exercismIds = Object.values(exercismLibrary.exercises).flatMap(exercise => Object.keys(exercise.tracks).map(language => `exercism-${language}-${exercise.slug}`));
  const ids = [...lessons.map(lesson => lesson.id), ...exercismIds, ...mathIds];
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.length <= 1000);
  assert.ok(mathIds.every(id => /^[a-z0-9-]+$/.test(id)));
});

test('interactive labs are attached only to supported topics', () => {
  const labTopics = mathematicsTopics.filter(topic => topic.lab);
  assert.deepEqual(labTopics.map(topic => topic.id).sort(), ['gradient-descent', 'gradients', 'vectors']);
  assert.ok(labTopics.every(topic => ['vectors', 'gradient-descent'].includes(topic.lab)));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { projects } from '../src/data/projects.js';
import { courses } from '../src/data/index.js';
import { getProjectArt } from '../src/ascii-art.js';
import { asciiProjectPhotos } from '../src/ascii-project-photos.js';

const originalIds = ['personal-page', 'pomodoro', 'budget', 'quiz-game', 'data-detective', 'pixel-garden'];
const portfolioIds = ['sales-dashboard', 'churn-predictor', 'spam-classifier', 'sentiment-api', 'react-dashboard', 'node-api', 'offline-notes-pwa', 'log-analyzer', 'file-organizer', 'pathfinder-visualizer', 'phaser-arcade', 'accessibility-audit'];

test('guided project catalog contains the original six and twelve portfolio projects', () => {
  assert.equal(projects.length, 18);
  assert.equal(new Set(projects.map(project => project.id)).size, projects.length);
  for (const id of [...originalIds, ...portfolioIds]) assert.ok(projects.some(project => project.id === id), `${id} is missing`);
});

test('every guided project has complete steps and valid supporting courses', () => {
  const courseIds = new Set(courses.map(course => course.id));
  for (const project of projects) {
    assert.ok(project.title.length > 0);
    assert.ok(project.summary.length > 20);
    assert.ok(['Pemula', 'Menengah', 'Expert'].includes(project.difficulty));
    assert.ok(project.steps.length >= 5 && project.steps.length <= 6);
    for (const step of project.steps) {
      assert.ok(step.title.length > 0);
      assert.ok(step.text.length > 30);
    }
    if (project.supportCourseId) assert.ok(courseIds.has(project.supportCourseId), `${project.id} has an invalid support course`);
  }
});

test('portfolio projects include deployment or documentation handoff steps', () => {
  for (const id of portfolioIds) {
    const project = projects.find(item => item.id === id);
    const finalStep = project.steps.at(-1);
    assert.match(`${finalStep.title} ${finalStep.text}`, /portofolio|Publikasikan|Deploy|publikasikan|deploy|README|Dokumentasikan/i);
  }
});

test('every project card has a photo-based ASCII illustration', () => {
  for (const project of projects) {
    assert.ok(asciiProjectPhotos[project.id], `${project.id} has no project illustration`);
    assert.ok(asciiProjectPhotos[project.id].file.startsWith('ascii-photos/') || asciiProjectPhotos[project.id].file.startsWith('project-photos/'));
  }
});

test('every project has unique ASCII artwork instead of the fallback scene', () => {
  const art = projects.map(project => getProjectArt(project.id));
  assert.equal(new Set(art).size, projects.length);
  assert.ok(art.every(scene => !scene.includes('next level unlocked')));
});

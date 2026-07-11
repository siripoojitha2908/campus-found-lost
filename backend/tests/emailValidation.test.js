import test from 'node:test';
import assert from 'node:assert/strict';
import { isValidGitamEmail } from '../utils/emailValidation.js';

test('allows valid student email', () => {
  assert.equal(isValidGitamEmail('siri.student@student.gitam.edu'), true);
});

test('allows valid faculty email', () => {
  assert.equal(isValidGitamEmail('faculty@gitam.edu'), true);
});

test('rejects Gmail address', () => {
  assert.equal(isValidGitamEmail('abc@gmail.com'), false);
});

test('rejects Yahoo address', () => {
  assert.equal(isValidGitamEmail('xyz@yahoo.com'), false);
});

test('rejects fake GITAM domain', () => {
  assert.equal(isValidGitamEmail('user@gitam.com'), false);
});

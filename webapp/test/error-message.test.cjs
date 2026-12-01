const { readFile } = require('node:fs/promises');
const { join } = require('node:path');
const { test } = require('node:test');
const assert = require('node:assert/strict');

async function loadActions () {
  const source = await readFile(join(__dirname, '../redux/actions/general.js'));
  return import(`data:text/javascript;base64,${source.toString('base64')}`);
}

test('Python errors use their name and value without mutating the traceback', async () => {
  const { raiseError, RAISE_ERROR } = await loadActions();
  const traceback = Object.freeze(['Python traceback']);
  const payload = Object.freeze({ ename: 'TypeError', evalue: 'Bad value', traceback });

  assert.deepEqual(raiseError(payload), { type: RAISE_ERROR, error: 'TypeError: Bad value' });
  assert.equal(raiseError({ ename: 'ValueError' }).error, 'ValueError');
  assert.equal(raiseError({ ename: ' ', evalue: 'Bad value' }).error, 'Bad value');
  assert.equal(payload.traceback, traceback);
});

test('string, JavaScript Error and message-only responses retain their text', async () => {
  const { raiseError } = await loadActions();

  assert.equal(raiseError('Geppetto error').error, 'Geppetto error');
  assert.equal(raiseError(new Error('Request failed')).error, 'Request failed');
  assert.equal(raiseError({ ename: ' ', message: 'Request failed' }).error, 'Request failed');
});

test('blank and malformed responses produce readable fallback text', async () => {
  const { raiseError } = await loadActions();
  const invalid = ['', ' \n\t ', null, undefined, {}, new Error(), { message: {} }, { ename: 1, evalue: ' ' }];

  for (const payload of invalid) {
    assert.equal(raiseError(payload).error, 'An unexpected error occurred.');
  }
});

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { existsSync, readdirSync } = require('node:fs');
const path = require('node:path');

const suite = path.join(__dirname, '..', 'shared', 'test');
if (process.platform === 'win32' && process.env.ProgramFiles) {
  const gitTools = path.join(process.env.ProgramFiles, 'Git', 'usr', 'bin');
  if (existsSync(path.join(gitTools, 'openssl.exe'))) {
    process.env.PATH += path.delimiter + gitTools;
  }
}

for (const name of readdirSync(suite)) {
  if (!name.endsWith('.js') || name === 'movebench.js') continue;
  test(path.basename(name, '.js'), () => {
    const result = spawnSync(process.execPath, [path.join(suite, name)], {
      encoding: 'utf8',
      timeout: 60000,
      env: { ...process.env, NODE_PATH: path.join(__dirname, '..', 'node_modules') },
    });
    if (result.error) throw result.error;
    assert.equal(result.status, 0, result.stdout + '\n' + result.stderr);
  });
}

import test from 'node:test';
import assert from 'node:assert/strict';
import { validateName } from '../lib/project.mjs';
test('trims a valid name',()=>assert.equal(validateName(' Demo '),'Demo'));
test('rejects invalid values',()=>{for(const v of [null,' ','x'.repeat(101),123]) assert.throws(()=>validateName(v));});

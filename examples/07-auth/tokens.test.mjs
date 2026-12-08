import test from 'node:test';import assert from 'node:assert/strict';import {issue,digest,matches} from './tokens.mjs';
test('random tokens and verifier',()=>{const a=issue(),b=issue();assert.notEqual(a,b);assert(matches(a,digest(a)));assert(!matches(b,digest(a)));assert(!matches(a,'bad'));});

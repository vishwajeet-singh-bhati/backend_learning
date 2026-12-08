import test from 'node:test';import assert from 'node:assert/strict';
test('in-memory illustration of deduplication',()=>{const seen=new Set();let effects=0;function consume(id){if(seen.has(id))return;seen.add(id);effects++;}consume('e1');consume('e1');assert.equal(effects,1);});

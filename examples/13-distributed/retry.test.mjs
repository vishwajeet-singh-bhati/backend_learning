import test from 'node:test';import assert from 'node:assert/strict';import {retry} from './retry.mjs';
test('bounded attempts',async()=>{let n=0;await assert.rejects(retry(()=>{n++;throw Object.assign(Error('temporary'),{transient:true});},{attempts:3,baseMs:0}));assert.equal(n,3);});
test('permanent failure is not retried',async()=>{let n=0;await assert.rejects(retry(()=>{n++;throw Error('permanent');}));assert.equal(n,1);});
test('successful retry',async()=>{let n=0;assert.equal(await retry(()=>{if(++n===1)throw Object.assign(Error('temporary'),{transient:true});return 'ok';},{baseMs:0}),'ok');});

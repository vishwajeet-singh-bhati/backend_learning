import {randomUUID} from 'node:crypto';
for(let i=0;i<10;i++)console.log(JSON.stringify({eventId:randomUUID(),occurredAt:new Date().toISOString(),type:i%3===0?'synthetic-warning':'synthetic-normal',score:i%3===0?0.9:0.1}));

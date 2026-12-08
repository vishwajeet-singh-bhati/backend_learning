import {Queue,Worker} from 'bullmq';
const connection={host:'127.0.0.1',port:6379};
const q=new Queue('course-reports',{connection});
const worker=new Worker('course-reports',async job=>({report:`synthetic-${job.data.reportId}`}),{connection});
worker.on('completed',job=>console.log('completed',job.id));worker.on('failed',(job,err)=>console.error('failed',job?.id,err.message));
await q.add('report',{reportId:'demo'},{jobId:'demo-report',attempts:3,backoff:{type:'exponential',delay:1000}});
process.on('SIGINT',async()=>{await worker.close();await q.close();});

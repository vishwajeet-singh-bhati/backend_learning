import express from 'express';import cors from 'cors';import {z} from 'zod';import {randomUUID} from 'node:crypto';
import {repository} from './repository.mjs';import {service,AppError} from './service.mjs';
const create=z.object({title:z.string().trim().min(1).max(120),done:z.boolean().optional()}).strict();
const patch=create.partial().refine(x=>Object.keys(x).length>0);
const id=z.string().uuid();
const query=z.object({limit:z.coerce.number().int().min(1).max(100).default(20),offset:z.coerce.number().int().min(0).max(10000).default(0),status:z.enum(['pending','done']).optional(),search:z.string().max(100).optional(),order:z.enum(['asc','desc']).default('asc')}).strict();
function parse(schema,value){const result=schema.safeParse(value);if(!result.success)throw new AppError(400,'VALIDATION_ERROR','Invalid input');return result.data;}
export function appFactory(repo=repository()){
 const app=express(),svc=service(repo),router=express.Router();
 app.use((req,res,next)=>{req.requestId=randomUUID();res.setHeader('X-Request-Id',req.requestId);const start=performance.now();res.on('finish',()=>console.log(JSON.stringify({requestId:req.requestId,status:res.statusCode,durationMs:Math.round(performance.now()-start)})));next();});
 app.use(cors({origin:'http://localhost:5173'}));app.use(express.json({limit:'32kb'}));
 router.post('/',(req,res)=>{const key=req.get('Idempotency-Key');if(key&&key.length>128)throw new AppError(400,'INVALID_KEY','Invalid key');const item=svc.create(parse(create,req.body),key);res.location(`/api/v1/tasks/${item.id}`).status(201).json({data:item});});
 router.get('/',(req,res)=>res.json(svc.list(parse(query,req.query))));
 router.get('/:id',(req,res)=>res.json({data:svc.get(parse(id,req.params.id))}));
 router.patch('/:id',(req,res)=>res.json({data:svc.update(parse(id,req.params.id),parse(patch,req.body))}));
 router.delete('/:id',(req,res)=>{svc.remove(parse(id,req.params.id));res.status(204).end();});
 app.use('/api/v1/tasks',router);
 app.use((req,res,next)=>next(new AppError(404,'NOT_FOUND','Not found')));
 app.use((err,req,res,next)=>{if(res.headersSent)return next(err);const known=err instanceof AppError;const status=known?err.status:err.type==='entity.parse.failed'?400:err.type==='entity.too.large'?413:500;res.status(status).json({error:{code:known?err.code:status===500?'INTERNAL_ERROR':'INVALID_BODY',message:known?err.message:status===500?'Internal error':'Invalid body'},requestId:req.requestId});});
 return app;
}

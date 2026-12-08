import {createHash} from 'node:crypto';
const hash=x=>createHash('sha256').update(x).digest().readUInt32BE(0);
const ring=nodes=>nodes.flatMap(n=>Array.from({length:100},(_,i)=>({n,h:hash(`${n}:${i}`)}))).sort((a,b)=>a.h-b.h);
const choose=(r,k)=>{const h=hash(k);return (r.find(x=>x.h>=h)||r[0]).n;};
const a=['A','B','C'],b=[...a,'D'],ra=ring(a),rb=ring(b);let modulo=0,consistent=0;
for(let i=0;i<10000;i++){const k=`key:${i}`,h=hash(k);if(a[h%a.length]!==b[h%b.length])modulo++;if(choose(ra,k)!==choose(rb,k))consistent++;}
console.log({keys:10000,moduloRemapped:modulo,ringRemapped:consistent});

export class AppError extends Error { constructor(status,code,message){super(message);this.status=status;this.code=code;} }
export function service(repo){const keys=new Map();return {
 create(data,key){const signature=JSON.stringify([data.title,data.done??false]);if(key){const old=keys.get(key);if(old){if(old.signature!==signature)throw new AppError(409,'KEY_CONFLICT','Key already used');return old.item;}}
 const item=repo.create(data);if(key){if(keys.size>=1000)keys.delete(keys.keys().next().value);keys.set(key,{signature,item});}return item;},
 get(id){const item=repo.get(id);if(!item)throw new AppError(404,'NOT_FOUND','Task not found');return item;},
 list(q){let rows=repo.list();if(q.status)rows=rows.filter(x=>x.done===(q.status==='done'));if(q.search)rows=rows.filter(x=>x.title.toLowerCase().includes(q.search.toLowerCase()));rows.sort((a,b)=>a.title.localeCompare(b.title)||a.id.localeCompare(b.id));if(q.order==='desc')rows.reverse();return {data:rows.slice(q.offset,q.offset+q.limit),total:rows.length};},
 update(id,data){const item=repo.update(id,data);if(!item)throw new AppError(404,'NOT_FOUND','Task not found');return item;},
 remove(id){if(!repo.remove(id))throw new AppError(404,'NOT_FOUND','Task not found');}
};}

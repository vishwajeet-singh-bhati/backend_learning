import {randomUUID} from 'node:crypto';
export function repository(){ const rows=new Map();return {
  create(data){const item={id:randomUUID(),title:data.title,done:data.done??false};rows.set(item.id,item);return {...item};},
  get(id){const x=rows.get(id);return x&&{...x};},
  list(){return [...rows.values()].map(x=>({...x}));},
  update(id,data){const x=rows.get(id);if(!x)return;Object.assign(x,data);return {...x};},
  remove(id){return rows.delete(id);}
};}

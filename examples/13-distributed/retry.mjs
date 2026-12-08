import {setTimeout as sleep} from 'node:timers/promises';
export async function retry(op,{attempts=3,timeoutMs=100,baseMs=10,isTransient=e=>e.transient===true}={}){
  for(let i=0;i<attempts;i++){
    const controller=new AbortController();let timer;
    try{return await Promise.race([Promise.resolve().then(()=>op(controller.signal)),new Promise((_,reject)=>{timer=setTimeout(()=>{controller.abort();reject(Object.assign(Error('Timeout'),{transient:true}));},timeoutMs);})]);}
    catch(e){if(i===attempts-1||!isTransient(e))throw e;}
    finally{clearTimeout(timer);}
    await sleep(Math.random()*Math.min(1000,baseMs*2**i));
  }throw Error('No attempts configured');
}

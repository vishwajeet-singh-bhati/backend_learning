import {readFile,writeFile,rename} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
const path=process.env.TASK_FILE || 'tasks.json';
async function main(){
  let tasks=[];
  try { tasks=JSON.parse(await readFile(path,'utf8')); } catch(e){if(e.code!=='ENOENT')throw e;}
  if(!Array.isArray(tasks))throw Error('Invalid task file');
  const [cmd,arg]=process.argv.slice(2);
  if(cmd==='list'){console.table(tasks);return;}
  if(cmd==='add' && arg?.trim()){const t={id:randomUUID(),title:arg.trim(),done:false};tasks.push(t);console.log(t.id);}
  else if(cmd==='done'||cmd==='remove'){
    const i=tasks.findIndex(t=>t.id===arg);if(i<0)throw Error('Unknown task ID');
    if(cmd==='done')tasks[i].done=true;else tasks.splice(i,1);
  } else throw Error('Usage: add TITLE | list | done ID | remove ID');
  const tmp=path+'.'+randomUUID()+'.tmp';await writeFile(tmp,JSON.stringify(tasks,null,2),{mode:0o600});await rename(tmp,path);
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});

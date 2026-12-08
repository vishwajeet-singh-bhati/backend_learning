interface Task { id: string; title: string; status: 'pending' | 'done' }
function first<T>(xs: T[]): T | undefined { return xs[0]; }
const task: Task = {id:'1',title:'Learn',status:'pending'};
const title = first([task])?.title;
console.log(title);

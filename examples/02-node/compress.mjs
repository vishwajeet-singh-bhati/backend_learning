import {createReadStream,createWriteStream} from 'node:fs';
import {createGzip} from 'node:zlib';
import {pipeline} from 'node:stream/promises';
const [input,output]=process.argv.slice(2);
if(!input||!output||input===output) throw Error('Supply distinct input and output paths');
await pipeline(createReadStream(input),createGzip(),createWriteStream(output,{flags:'wx'}));

import {appFactory} from './app.mjs';
const port=Number(process.env.PORT||3000);if(!Number.isInteger(port)||port<1||port>65535)throw Error('Invalid PORT');
appFactory().listen(port,'127.0.0.1',()=>console.log(`Listening on ${port}`));

import {randomBytes,createHash,timingSafeEqual} from 'node:crypto';
export const issue=()=>randomBytes(32).toString('base64url');
export const digest=token=>createHash('sha256').update(token).digest('hex');
export function matches(token,stored){if(typeof token!=='string'||typeof stored!=='string'||!(/^[a-f0-9]{64}$/.test(stored)))return false;return timingSafeEqual(Buffer.from(digest(token),'hex'),Buffer.from(stored,'hex'));}

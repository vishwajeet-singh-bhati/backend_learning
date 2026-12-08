import http from 'k6/http';import {check,sleep} from 'k6';
export const options={vus:5,duration:'10s',thresholds:{http_req_failed:['rate<0.01'],http_req_duration:['p(95)<200']}};
export default function(){const r=http.get('http://127.0.0.1:3000/health');check(r,{'status 200':x=>x.status===200});sleep(0.2);}

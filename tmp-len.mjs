import { problems } from './problems.js';
for (const n of [17]) { const p=problems['2022-'+n]; p.easyRead.forEach((s,i)=>console.log(i,s.length,JSON.stringify(s))); }
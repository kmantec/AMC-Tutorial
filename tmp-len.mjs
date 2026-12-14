import { problems } from './problems.js';
for (const n of [1,2,3,4,5]) { const p=problems['2022-'+n]; console.log(n, p.easyRead.map(s=>s.length).join(',')); }
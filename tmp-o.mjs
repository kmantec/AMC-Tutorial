import { problems } from './problems.js';
for (const n of [6,7,8,9,10]) { const p=problems['2022-'+n]; console.log(n, p.options.map(o=>o.letter+':'+o.value).join(' '), '| ans', p.answer); }
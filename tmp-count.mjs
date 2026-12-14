import { problems } from './problems.js';
const ids=Object.keys(problems);
let bad=[];
for (const id of ids){const p=problems[id];
 if(!p.options.some(o=>String(o.value)===String(p.answer))) bad.push(id+' answer-missing');
 if(p.easyRead && p.easyRead.length<6) bad.push(id+' short-easy');
}
const withEasy=ids.filter(id=>problems[id].easyRead);
console.log(JSON.stringify({count:ids.length,bad,easy:withEasy.length,ids:withEasy}));
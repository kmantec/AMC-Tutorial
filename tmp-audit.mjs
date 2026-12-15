import { problems } from './problems.js';
const out={n:0,withFig:0,withEasy:0,missing:[]};
for (let n=1;n<=25;n++){const p=problems['2022-'+n];
 if(!p){out.missing.push('2022-'+n);continue;}
 out.n++;
 if(p.teachDiagram) out.withFig++;
 if(p.easyRead&&p.easyRead.length>=6) out.withEasy++;
 else out.missing.push('easy-'+n);
}
console.log(JSON.stringify(out));
const total=Object.keys(problems).length; console.log('total',total);
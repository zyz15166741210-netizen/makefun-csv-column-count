const F=require('fs'),I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',f=F.readdirSync(I).find(x=>x.endsWith('.in')),b=F.readFileSync(I+'/'+f);
let q=0,n=1,out='';
for(let i=0;i<b.length;i++){const c=b[i];
 if(c===34){if(q&&b[i+1]===34){i++;continue;}q^=1;}
 else if(c===44&&!q)n++;
 else if(c===10){out+=n+'\n';n=1;q=0;}
}
F.writeFileSync(O+'/'+f.slice(0,-3)+'.out',out);

import fs from 'node:fs';
const kebab=n=>n.replace(/^Diagrama/,'').replace(/([a-z0-9])([A-Z])/g,'$1-$2').toLowerCase();
const idDe=n=>'fig-'+(n==='Diagrama321'?'regra-321':kebab(n));
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(d+'/'+e.name):e.name.endsWith('.mdx')?[d+'/'+e.name]:[]);
let n=0;for(const f of walk('src/content/docs')){let c=fs.readFileSync(f,'utf8');const crlf=c.includes('\r\n');let t=c.replace(/\r\n/g,'\n');
 const a=[...t.matchAll(/^<(Diagrama\w+)\s*\/>$|^<Figura\s[^>]*?id="([^"]+)"/gms)].map(m=>({pos:m.index,id:m[1]?idDe(m[1]):m[2]})).sort((x,y)=>x.pos-y.pos);
 a.forEach((x,i)=>{t=t.replace(new RegExp(`\\[Figura \\d+\\]\\(#${x.id}\\)`,'g'),`[Figura ${i+1}](#${x.id})`)});
 const o=crlf?t.replace(/\n/g,'\r\n'):t;if(o!==c){fs.writeFileSync(f,o);n++}}console.log('renumeradas',n)

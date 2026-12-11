// Patch the editable template inside Demo B's bundled HTML; preserve its assets and shell.
import fs from 'node:fs';
const file=new URL('../public/b/index.html',import.meta.url);
let outer=fs.readFileSync(file,'utf8');
const pattern=/(<script type="__bundler\/template">\s*)([\s\S]*?)(\s*<\/script>)/;
const match=outer.match(pattern);if(!match)throw Error('Demo B template not found');
let html=JSON.parse(match[2]);
if(!html.includes('<needz-demo>')){
 const marker='<sc-if value="{{ isList }}"';
 if(!html.includes(marker))throw Error('Demo B list insertion point missing');
 html=html.replace(marker,'<sc-if value="{{ isNeedz }}" hint-placeholder-val="{{ false }}"><needz-demo></needz-demo></sc-if>\n          '+marker);
 html=html.replace("isList: isW && ['needz', 'gigz', 'houz'].includes(k)","isNeedz: isW && k === 'needz', isList: isW && ['gigz', 'houz'].includes(k)");
 html=html.replace('</head>','<script type="module" src="../needz-embed/needz.js"></script></head>');
}
outer=outer.replace(pattern,(_m,a,_b,c)=>a+JSON.stringify(html).replaceAll('</script>','<\\/script>')+c);
fs.writeFileSync(file,outer);

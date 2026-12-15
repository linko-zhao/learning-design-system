import {readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const dir=resolve('docs/audit/issue-27-round2');
const before=JSON.parse(await readFile(resolve(dir,'metrics-before.json'))),after=JSON.parse(await readFile(resolve(dir,'metrics-after.json')));
const source=await readFile(resolve(dir,'matrix.mjs'),'utf8');
const spec=Function('return '+source.split('\n').find(s=>s.startsWith('const spec=')).slice(11).replace(/;$/,''))();
spec.marker=['fill']; spec.markerError=['fill'];
const get=(o,p)=>p.split('.').reduce((x,k)=>x?.[k],o);
const fmt=v=>v==null?'缺失':String(v).replaceAll('|','\\|');
const delta=(a,b)=>{if(a==null||b==null)return '不可比';const num=x=>typeof x==='number'?x:/^-?[\d.]+px$/.test(x)?parseFloat(x):null;const x=num(a),y=num(b);if(x===null||y===null)return a===b?'相同':'不同';return `${Math.round((y-x)*100)/100}px${Math.abs(y-x)>2?' ⚠':''}`;};
let md='# Issue 27 第二轮最终差异矩阵\n\n实测 Chromium、file://、DPR 1；preview P0 在每视口重新打开并断言。列依次为旧值 → 修正后 → 当前 preview P0；差值 = 修正后 − preview，绝对值 >2px 标记 ⚠，颜色/字重等为精确字符串比较。文案导致的换行及容器高度不可单凭几何判失败；preview 的伪元素与正式 DOM 不完全可比。原始几何、滚动和截图路径： [before](metrics-before.json)、[after](metrics-after.json)。\n\n';
for(const [vp,x] of Object.entries(after.viewports)){
 md+=`## ${vp}\n\n|角色·属性|before|after|preview P0|after − preview|\n|---|---|---|---|---|\n`;
 for(const [key,props] of Object.entries(spec)) for(const prop of props){const a=get(before.viewports[vp].before.styles[key],prop),b=get(x.after.styles[key],prop),c=get(x.preview.styles[key],prop);md+=`|${key} · ${prop}|${fmt(a)}|${fmt(b)}|${fmt(c)}|${delta(c,b)}|\n`;}
 for(const prop of ['color','backgroundColor','borderLeftColor','borderLeftWidth','fontWeight']){const a=before.viewports[vp].before.hover[prop],b=x.after.hover[prop],c=x.preview.hover[prop];md+=`|tocHover · ${prop}|${fmt(a)}|${fmt(b)}|${fmt(c)}|${delta(c,b)}|\n`;}
 md+='\n';
}
await writeFile(resolve(dir,'visual-difference-matrix-final.md'),md);

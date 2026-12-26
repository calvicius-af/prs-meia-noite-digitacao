// Treino de uma etapa em rondas. Correr com: node testes/treino.js
const {abrir}=require('./jogo.js');
(async()=>{
const {p,ok,escrever,errar,titulo,texto,foco,exportar,fechar}=await abrir();
// 1. As regras em todas as etapas, com três sorteios de cada duração.
let report=await p.evaluate(()=>{
let bad={},add=(rule,where)=>(bad[rule]??=[]).push(where),longest=0,total=[];
let count=(text,t)=>text.split(t).length-1,clean=w=>w.replace(/^[(]+|[.,:;!?)]+$/g,'').toLowerCase();
for(let n=0;n<60;n++)for(let i=0;i<3;i++){
let where=(n+1)+'.'+(i+1),stage=units[n][i+1],known=new Set(units.slice(0,n+1).flatMap(u=>u.slice(1)).join(' ')),room=units[n].slice(1).join(' '),roomWords=new Set(room.split(/\s+/).map(clean)),last='';
for(let size=0;size<3;size++)for(let k=0;k<3;k++){
let {aim,rounds}=plan5(n,i,size),text=rounds.map(r=>r.text).join('|');
if(new Set(rounds.map(r=>r.kind)).size!==4)add('quatro formas',where);
if(!stage.includes(aim))add('alvo fora da etapa',where);
if(rounds.length!==[4,8,12][size])add('numero de rondas',where);
if(text===last)add('sequência igual à anterior',where);last=text;
if(size===1&&rounds.reduce((t,r)=>t+count(r.text,aim),0)<3*count(stage,aim))add('três vezes mais',where);
if([...text.replaceAll('|','')].some(c=>!known.has(c)))add('tecla por aprender',where+' '+[...new Set(text.replaceAll('|',''))].filter(c=>!known.has(c)));
if(rounds.slice(0,4).some((r,j,a)=>a.some((o,q)=>q>j&&o.text===r.text)))add('rondas iguais',where);
for(let r of rounds){longest=Math.max(longest,r.text.length);if(r.text!==r.text.trim()||/  /.test(r.text)||!r.text.includes(aim))add('texto malformado',where+' '+r.text);
if(r.kind===3&&r.text.split(/\s+/).some(w=>w.includes(aim)&&/[\p{L}\d]/u.test(w)&&roomWords.has(clean(w))))add('aplicar repete a sala',where+' ['+aim+'] '+r.text);
if(r.kind===3&&new Set(r.text.split(aim==='\n'?'\n':' ')).size<2)add('aplicar sem variedade',where+' ['+aim+'] '+r.text)}
if(size===1)total.push(text.length)}}
return {bad:Object.fromEntries(Object.entries(bad).map(([k,v])=>[k,[...new Set(v)].slice(0,12)])),longest,mean:Math.round(total.reduce((a,b)=>a+b)/total.length),max:Math.max(...total)}});
if(Object.keys(report.bad).length)console.log(JSON.stringify(report,null,1));
// Alvos conhecidos à partida, lidos no mapa da campanha.
for(let [n,i,want] of [[1,0,'dk'],[2,1,'ls'],[5,2,'iu'],[9,2,'mn'],[11,1,'bv'],[19,0,'nh'],[42,1,'4567'],[52,1,'/']]){
let got=await p.evaluate(([n,i])=>[...new Set([0,1,2,3,4,5,6,7].map(()=>plan5(n,i,0).aim))].sort().join(''),[n,i]);
ok(got===want,'alvos da sala '+(n+1)+': '+got)}
ok(!Object.keys(report.bad).length,'as 180 etapas cumprem as regras');ok(report.longest<=90,'nenhuma ronda passa de 90 carateres');
// 2. O percurso de quem joga.
const linha=()=>p.evaluate(()=>line);
await p.keyboard.press('Escape');await p.evaluate(()=>focus6(3,0));
ok(/Curto/.test(await texto())&&/Médio/.test(await texto())&&/Longo/.test(await texto()),'escolhe a duração antes de começar');
await p.click('#body >> text=Curto');
ok(/Ronda 1 de 4/.test(await p.innerText('#steps6'))&&/Repetir/.test(await p.innerText('#steps6')),'mostra a ronda e a sua forma');
await errar(4);await escrever(await linha());
ok(await titulo()==='Ronda 1 de 4 concluída'&&/Ronda seguinte/.test(await foco()),'entre rondas, a primeira opção é continuar');
await p.keyboard.press('Enter');await escrever(await linha());
ok(/Mais \d+ pontos? de precisão/.test(await texto()),'mostra o que melhorou');
await p.setViewportSize({width:1100,height:760});
await p.click('#body >> text=Parar por aqui');
let a=(await exportar()).players[0];
ok(a.runs.length===1&&a.runs[0].mode==='Etapa livre'&&a.runs[0].miss===4&&a.runs[0].acc<100,'parar conserva as rondas feitas num só resultado');
ok(a.stars.every(s=>!s)&&!Object.keys(a.steps).length,'o treino não abre portas');
await p.evaluate(()=>{P().stars.fill(1,0,3);P().chase=true;focus6(3,2)});await p.click('#body >> text=Curto');
ok(await p.evaluate(()=>!hunt),'sem perseguição');
let first=await linha();await p.keyboard.press('KeyX');await p.keyboard.press('Escape');await p.click('#body >> text=Recomeçar');
ok(await linha()===first&&/Ronda 1 de 4/.test(await p.innerText('#steps6')),'recomeçar repete a mesma ronda');
for(let k=0;k<4;k++){await escrever(await linha());if(k<3)await p.keyboard.press('Enter')}
ok(await titulo()==='Treino concluído'&&/Repetir[\s\S]*Alternar[\s\S]*Misturar[\s\S]*Aplicar/.test(await texto()),'no fim, resume as quatro formas');
ok(/Voltar à sala/.test(await foco()),'no fim, propõe voltar à sala');
await p.setViewportSize({width:1280,height:800});await p.waitForTimeout(100);
await p.keyboard.press('Enter');ok(await p.evaluate(()=>mode===''&&level===3),'volta à sala');
// Uma descida nunca é anunciada como melhoria, e as distinções ganhas a treinar aparecem.
await p.evaluate(()=>startSeries(8,0,0));await escrever(await linha());await p.keyboard.press('Enter');await errar(1);await escrever(await linha());
ok(!/Mantiveste|Mais|rápido/.test(await texto()),'não anuncia uma descida como melhoria');
await p.evaluate(()=>{startSeries(8,0,0);best=45});await escrever(await linha());ok(/★ Pulso firme/.test(await texto()),'anuncia um troféu ganho no treino');
await p.evaluate(()=>{Object.assign(P().comfort,{plain:true});startSeries(8,0,0)});await escrever(await linha());ok(!/PPM/.test(await texto()),'respeita a opção de esconder medidas');
await fechar()})().catch(e=>{console.log('PAROU',e.message);process.exit(1)});

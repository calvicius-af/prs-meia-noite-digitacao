// Repetir só a etapa que falhou. Correr com: node testes/etapas.js
const {abrir}=require('./jogo.js');
(async()=>{
const {p,ok,escrever,errar,titulo,texto,foco,exportar,importar,fechar}=await abrir();
const [toques,ritmo,sequencia]=['fj fj jf jf','ff jj ff jj','fjfj jfjf fjjf jffj'];
await p.keyboard.press('Escape');
await escrever(toques+' '+ritmo+' ');await errar(5);await escrever(sequencia);
ok(await titulo()==='A porta ainda não abriu','a sala não abre abaixo de 90%');
ok(/Já superaste Toques e Ritmo/.test(await texto()),'diz o que correu bem');
ok(/Repetir a etapa · Sequência/.test(await foco()),'a primeira opção é repetir a etapa em falta');
await p.reload();
ok(/Já superaste Toques e Ritmo/.test(await texto())&&/Sequência/.test(await foco()),'as etapas superadas mantêm-se depois de reabrir');
let saved=await exportar();
await p.keyboard.press('Enter');
ok(await p.evaluate(()=>!modal.open),'começa com a tecla Enter');
await errar(3);await escrever(sequencia);
ok(!/★/.test(await texto())&&/Sequência/.test(await foco()),'uma repetição abaixo de 90% não abre a porta');
await p.keyboard.press('Enter');await escrever(sequencia);
ok(await titulo()==='Porta aberta!'&&/★☆☆/.test(await texto()),'as três etapas abrem a porta com uma estrela');
ok(/Sala seguinte/.test(await foco())&&/1 de 60 segundos/.test(await texto()),'a história avança');
let d=await exportar(),a=d.players[0];
ok(a.stars[0]===1&&a.echo[0].length===43,'o eco continua a ser o da sala completa');
ok(!a.steps[0],'o registo parcial desaparece quando a porta abre');
await p.evaluate(()=>stats());let table=await p.innerText('.results');
ok(/88%|89%/.test(table)&&!/100%/.test(table),'as médias ignoram as etapas repetidas');
await p.evaluate(()=>training());ok(/1 · O vestíbulo/.test(await texto()),'a sala aberta por etapas entra na revisão espaçada');
await p.evaluate(()=>begin(0));await escrever(toques+' '+ritmo+' '+sequencia);
ok(/★★★/.test(await texto()),'a sala completa pode subir para três estrelas');
await p.evaluate(()=>begin(0));await errar(9);await escrever(toques+' '+ritmo+' '+sequencia);
ok((await exportar()).players[0].stars[0]===3&&/já está aberta/.test(await texto())&&!/Repetir a etapa/.test(await texto()),'falhar numa sala aberta não tira estrelas nem pede etapas');
// Duas tentativas completas também se somam.
await p.evaluate(()=>begin(1));const [a1,a2,a3]=['df df jk jk','fd fd kj kj','dfjk dfjk kjfd kjfd'];
await errar(3);await escrever(a1+' ');await errar(3);await escrever(a2+' '+a3);
ok(/Repetir a etapa · Toques/.test(await foco())&&/Já superaste Sequência/.test(await texto()),'com duas etapas em falta, propõe a primeira');
await p.keyboard.press('Enter');await escrever(a1);
ok(/Repetir a etapa · Ritmo/.test(await foco()),'depois propõe a seguinte');
await p.evaluate(()=>{P().chase=true;begin(1);pos=20;finish(true)});
ok(await titulo()==='Fim da perseguição'&&!/Repetir a etapa/.test(await texto())&&JSON.stringify((await exportar()).players[0].steps[1])==='[100,0,100]','a captura mantém as regras');
ok(/adicionados: 1/.test(await importar(saved)),'importa o histórico com etapas');
await p.evaluate(()=>choose(1));ok(/Já superaste Toques e Ritmo/.test(await texto()),'o histórico importado conserva as etapas');
let old=structuredClone(saved);delete old.players[0].steps;ok(/adicionados: 1/.test(await importar(old)),'aceita um perfil anterior');
for(let bad of [{0:[101,0,0]},{60:[95,0,0]},{0:[95]},{0:[95,95,95]},{0:[0,0,80]},{0:'x'},[]]){let c=structuredClone(saved);c.players[0].steps=bad;ok(/inválido/.test(await importar(c)),'recusa etapas inválidas '+JSON.stringify(bad))}
await fechar()})().catch(e=>{console.log('PAROU',e.message);process.exit(1)});

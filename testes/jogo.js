// Apoio aos testes: abre o jogo num navegador e escreve com teclas reais.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const page='file://'+path.resolve(__dirname,'../index.html');
async function abrir(){
const browser=await chromium.launch(),context=await browser.newContext({viewport:{width:1280,height:800},acceptDownloads:true}),p=await context.newPage(),problems=[];
p.on('pageerror',e=>problems.push(e.message));p.on('request',r=>{if(r.url()!==page&&!/^(data|blob):/.test(r.url()))problems.push('pedido externo '+r.url())});
await p.goto(page);
let failed=0;
const ok=(value,name)=>{if(!value){failed++;process.exitCode=1}console.log((value?'ok    ':'FALHA ')+name)};
// Só letras simples e espaços: chega para as primeiras salas.
const escrever=async text=>{for(const c of text)await p.keyboard.press(c===' '?'Space':'Key'+c.toUpperCase())};
const errar=async times=>{for(let i=0;i<times;i++)await p.keyboard.press('KeyX')};
const titulo=()=>p.textContent('#heading'),texto=()=>p.innerText('#body'),foco=()=>p.evaluate(()=>document.activeElement.textContent);
const exportar=async()=>{let [d]=await Promise.all([p.waitForEvent('download'),p.evaluate(()=>backup())]);return JSON.parse(fs.readFileSync(await d.path(),'utf8'))};
const importar=async d=>{await p.evaluate(()=>profiles());await p.setInputFiles('#file',{name:'historico.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(d))});await p.waitForFunction(()=>$('result')?.textContent);return p.textContent('#result')};
const fechar=async()=>{ok(!problems.length,'sem erros nem pedidos externos '+problems.join(' | '));await browser.close();console.log(failed?failed+' falhas':'tudo certo')};
return {p,ok,escrever,errar,titulo,texto,foco,exportar,importar,fechar}}
module.exports={abrir};

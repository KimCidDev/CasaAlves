{
const P=[
{id:'espuma',cat:'Espumas',name:'Espuma D28',d:'Para estofado, banco, colchonete e artesanato.',unit:'m',w:'largura 1,90 m',opt:'Espessura',opts:[['1 cm',18.9],['2 cm',32.9],['3 cm',45.9],['5 cm',72.9]],uso:['Densidade D28: firme e durável para assentos','Corta fácil com estilete ou faca elétrica','Indicada para sofá, banco de carro, puff e bolsas'],art:'foam'},
{id:'cola',cat:'Colas',name:'Cola de contato',d:'Fixa espuma, curvin, fórmica e couro.',unit:'u',opt:'Embalagem',opts:[['200 g',14.9],['750 g',39.9],['2,8 kg',119.9]],uso:['Passe nas duas superfícies e espere secar ao toque','Aderência imediata e forte','Use em local ventilado'],art:'can'},
{id:'plastico',cat:'Plásticos',name:'Plástico transparente',d:'Protege móveis, mesas e janelas.',unit:'m',w:'largura 1,40 m',opt:'Espessura',opts:[['0,10 mm',9.9],['0,20 mm',14.9]],uso:['Cristal, não amarela com facilidade','Bom para toalha de mesa, capas e cortinas de área','Limpa com pano úmido'],art:'clear'},
{id:'tatame',cat:'Pisos e tatames',name:'Tatame EVA 1 x 1 m',d:'Placas de encaixe para academia e quarto infantil.',unit:'u',opt:'Espessura',opts:[['10 mm',34.9],['20 mm',54.9]],old:[39.9,62.9],uso:['Placa de 1 x 1 m com bordas de acabamento','Encaixe simples, monta e desmonta','Amortece quedas e isola o frio do chão'],art:'eva'},
{id:'mesa',cat:'Plásticos',name:'Plástico de mesa estampado',d:'Toalha prática, lavável e colorida.',unit:'m',w:'largura 1,40 m',opt:'Estampa',opts:[['Xadrez vermelho',14.9],['Floral',14.9]],old:[17.9,17.9],uso:['Impermeável, limpa com pano','Corta no tamanho da mesa, sem costura','Várias estampas na loja'],art:'ging'},
{id:'curvin',cat:'Sintéticos',name:'Curvin Uruguai',d:'Sintético para estofado, banco e cadeira.',unit:'m',w:'largura 1,40 m',opt:'Cor',opts:[['Preto',29.9],['Marrom',29.9],['Caramelo',29.9],['Vinho',29.9]],uso:['Acabamento que imita couro','Resistente e fácil de limpar','Ideal para cadeiras, bancos de moto e sofás'],art:'leather'},
{id:'fibra',cat:'Enchimentos',name:'Enchimento acrílico',d:'Fibra para almofada, pelúcia e travesseiro.',unit:'u',opt:'Pacote',opts:[['500 g',14.9],['1 kg',26.9]],uso:['Fibra macia que volta ao formato','Não embola com facilidade','Para almofadas, bichinhos e artesanato'],art:'fiber'},
{id:'grama',cat:'Pisos e tatames',name:'Grama sintética',d:'Varanda, quintal, vitrine e decoração.',unit:'m',w:'largura 2 m',opt:'Altura do fio',opts:[['12 mm',39.9],['25 mm',59.9]],old:[46.9,69.9],uso:['Com furos para drenagem de água','Proteção contra sol, não desbota rápido','Corta e emenda com fita própria'],art:'grass'},
{id:'capacho',cat:'Capachos',name:'Capacho Bem-vindos',d:'Fibra natural com base antiderrapante.',unit:'u',opt:'Tamanho',opts:[['40 x 60 cm',44.9],['60 x 90 cm',79.9]],uso:['Segura a sujeira da sola','Base de vinil que não escorrega','Várias estampas na loja'],art:'mat'},
{id:'moeda',cat:'Pisos e tatames',name:'Piso moeda emborrachado',d:'Antiderrapante para comércio, rampa e garagem.',unit:'m',w:'largura 1,40 m',opt:'Cor',opts:[['Preto',49.9],['Cinza',49.9]],uso:['Relevo em moedas que não escorrega','Aguenta tráfego de pessoas e carrinhos','Fácil de lavar'],art:'coin'}];
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const leatherCol={Preto:'#2a2423',Marrom:'#5a3a26',Caramelo:'#a8692f',Vinho:'#6b1f2a'};
function art(p,o,attrs){
 const k=p.art,oi=o||0;let s='';
 if(k==='foam'){s=`<rect width="400" height="300" fill="#e9eef8"/><g transform="translate(60 70)"><path d="M0 60L80 0h220l-80 60z" fill="#f7e29a"/><rect y="60" width="220" height="${30+oi*14}" fill="url(#pFoam)"/><path d="M220 60l80-60v${30+oi*14}l-80 60z" fill="#d9bb5e"/></g><g transform="translate(110 190)"><rect width="200" height="26" fill="url(#pFoam)"/><path d="M0 0l40-22h200l-40 22z" fill="#f7e29a"/><path d="M200 0l40-22v26l-40 22z" fill="#d9bb5e"/></g>`}
 else if(k==='can'){s=`<rect width="400" height="300" fill="#e9eef8"/><ellipse cx="200" cy="262" rx="90" ry="12" fill="#c9d3e6"/><rect x="130" y="70" width="140" height="190" rx="10" fill="#f5c518"/><ellipse cx="200" cy="72" rx="70" ry="14" fill="#ffe27a"/><rect x="130" y="120" width="140" height="80" fill="#13285c"/><text x="200" y="154" text-anchor="middle" font-family="Jost,Arial" font-weight="700" font-size="22" fill="#fff">COLA DE</text><text x="200" y="182" text-anchor="middle" font-family="Jost,Arial" font-weight="700" font-size="22" fill="#fff">CONTATO</text><rect x="244" y="74" width="12" height="186" fill="#fff" opacity=".25"/>`}
 else if(k==='clear'){s=`<rect width="400" height="300" fill="#dfe8f6"/><path d="M40 210L300 60h60L100 230z" fill="url(#gGlass)" opacity=".85"/><g stroke="#fff" stroke-width="5" opacity=".8"><path d="M150 160l90-52"/><path d="M180 172l60-35"/></g><rect x="40" y="200" width="70" height="60" rx="8" fill="#cfe2f5" stroke="#9fbfdf"/><ellipse cx="75" cy="200" rx="35" ry="10" fill="#e8f4ff" stroke="#9fbfdf"/><ellipse cx="75" cy="200" rx="10" ry="3" fill="#7d9cbd"/>`}
 else if(k==='eva'){const c=[['#2f6fd6','#1f4fa8'],['#20a35a','#167a42'],['#e03a2c','#a82a20'],['#f5b400','#c48f00']];const a=c[oi%2?1:0],b=c[oi%2?3:2];const tile=(x,y,col)=>{let t='';for(let i=0;i<5;i++)t+=`<rect x="${x+12+i*24}" y="${y-8}" width="12" height="10" fill="${col[0]}"/>`;return `<rect x="${x}" y="${y}" width="130" height="130" fill="${col[0]}"/>${t}<rect x="${x}" y="${y+118}" width="130" height="12" fill="${col[1]}"/>`};s=`<rect width="400" height="300" fill="#e9eef8"/>${tile(60,90,a)}${tile(205,90,b)}${tile(130,40,c[1])}`}
 else if(k==='ging'){s=`<rect width="400" height="300" fill="${oi?'url(#pFlor)':'url(#pGing)'}"/><path d="M300 0h100v300H260z" fill="#000" opacity=".06"/>`}
 else if(k==='leather'){const col=leatherCol[p.opts[oi][0]]||'#2a2423';s=`<rect width="400" height="300" fill="${col}"/><rect width="400" height="300" filter="url(#grain)" fill="${col}"/><path d="M0 60h400M0 240h400" stroke="#ffffff" stroke-opacity=".28" stroke-width="2" stroke-dasharray="8 6"/><path d="M0 150q200 40 400 0" stroke="#000" stroke-opacity=".18" stroke-width="20" fill="none"/>`}
 else if(k==='fiber'){s=`<rect width="400" height="300" fill="url(#pFiber)"/><g transform="translate(120 80)"><path d="M10 30q80-40 160 0l-10 140q-70 25-140 0z" fill="#ffffff" stroke="#c7d3ea" stroke-width="2"/><rect x="40" y="70" width="100" height="44" rx="6" fill="#244e9a"/><text x="90" y="99" text-anchor="middle" font-family="Jost,Arial" font-weight="700" font-size="18" fill="#fff">${oi?'1 kg':'500 g'}</text></g>`}
 else if(k==='grass'){seed=11+oi;let b='';for(let i=0;i<520;i++){const x=rnd()*410-5,y=40+rnd()*270,h=(oi?26:16)+rnd()*14,l=rnd()*10-5;b+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(l/2).toFixed(1)} ${(-h/2).toFixed(1)} ${l.toFixed(1)} ${(-h).toFixed(1)}" stroke="${['#2e8b3e','#3fa64c','#257a35','#57b85a'][i%4]}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`}s=`<rect width="400" height="300" fill="#2a7a36"/>${b}`}
 else if(k==='mat'){s=`<rect width="400" height="300" fill="#e9eef8"/><rect x="50" y="${oi?50:70}" width="300" height="${oi?200:160}" rx="10" fill="#3a3a3a"/><rect x="62" y="${oi?62:82}" width="276" height="${oi?176:136}" rx="6" fill="url(#pCoir)"/><text x="200" y="${oi?165:162}" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="${oi?46:40}" fill="#2b1a0c">Bem-vindos</text>`}
 else if(k==='coin'){s=`<rect width="400" height="300" fill="${oi?'url(#pCoinG)':'url(#pCoin)'}"/><path d="M0 0h400L0 120z" fill="#fff" opacity=".05"/>`}
 return `<svg ${attrs||""} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
}

const brl=v=>'R$ '+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const num=v=>String(v).replace('.',',');
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=!!(window.gsap&&window.ScrollTrigger)&&!reduce;

/* loader: capacho de 1 s, depois some */
const loader=$('#loader');
document.body.classList.add('lock');
setTimeout(()=>{loader.classList.add('out');document.body.classList.remove('lock')},reduce?0:1550);
const tip=$('#fabTip');setTimeout(()=>tip.classList.add('on'),3200);setTimeout(()=>tip.classList.remove('on'),11000);

/* amostras do painel principal */
document.querySelectorAll('[data-art]').forEach(el=>{const [id,o]=el.dataset.art.split(':');el.insertAdjacentHTML('afterbegin',art(P.find(p=>p.id===id),+o))});

/* faixa de categorias */
const words=['Espuma','Curvin','Grama sintética','Tatame','Plástico','Piso moeda','Capacho','Cola de contato','Enchimento'];
const run=words.map((w,i)=>`<span class="${i%2?'o':''}">${w}</span>`).join('');
$('#mq').innerHTML=run+run;

/* cabeçalho */
const hd=$('#hd');addEventListener('scroll',()=>hd.classList.toggle('scrolled',scrollY>10),{passive:true});

/* produtos */
const cats=['Todos',...new Set(P.map(p=>p.cat))];let cat='Todos',q='';
$('#cats').innerHTML=cats.map(c=>`<button aria-pressed="${c==='Todos'}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
const from=p=>Math.min(...p.opts.map(o=>o[1]));
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
function renderGrid(){
 const list=P.filter(p=>(cat==='Todos'||p.cat===cat)&&(!q||norm(p.name+' '+p.d+' '+p.cat).includes(norm(q))));
 $('#grid').innerHTML=list.map(p=>{const i=p.opts.findIndex(o=>o[1]===from(p));return `<button class="pc" data-p="${p.id}"><div class="art">${art(p,0)}<span class="tag">${p.unit==='m'?'Por metro':'Por unidade'}</span>${p.old?'<span class="off">Oferta</span>':''}<span class="plus" aria-hidden="true">+</span></div><h3>${esc(p.name)}</h3><span class="d">${esc(p.d)}</span><div class="pr">${p.old?`<s>${brl(p.old[i])}</s>`:''}<span class="price">${p.opts.length>1?'a partir de ':''}${brl(from(p))}</span><small>${p.unit==='m'?'/ metro':'/ un.'}</small></div></button>`}).join('');
 $('#empty').hidden=list.length>0;
 if(hasG)gsap.from('#grid .pc',{y:30,opacity:0,duration:.5,stagger:.05,ease:'power2.out',clearProps:'all'});
}
$('#cats').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;[...$('#cats').children].forEach(x=>x.setAttribute('aria-pressed',x===b));renderGrid()});
$('#q').addEventListener('input',e=>{q=e.target.value.trim();if(q)document.getElementById('produtos').scrollIntoView({behavior:reduce?'auto':'smooth'});renderGrid()});
renderGrid();

/* modal do produto */
const ov=$('#ov'),modal=$('#modal');let cur=null,oi=0,qty=1;
function openP(id){cur=P.find(p=>p.id===id);oi=0;qty=cur.unit==='m'?2:1;drawP();modal.classList.add('on');ov.classList.add('on');setTimeout(()=>{const x=$('#mbox .x');x&&x.focus()},60)}
function drawP(){const p=cur,pr=p.opts[oi][1],m=p.unit==='m';
 $('#mbox').innerHTML=`<button class="x" aria-label="Fechar">×</button><div class="art">${art(p,oi)}</div><div class="mi"><span class="note">${esc(p.cat)} · ${m?'vendido por metro, '+esc(p.w):'vendido por unidade'}</span><h2 id="mName">${esc(p.name)}</h2><ul>${p.uso.map(u=>`<li>${esc(u)}</li>`).join('')}</ul><div><b>${esc(p.opt)}</b><div class="opts">${p.opts.map((o,i)=>`<button data-o="${i}" aria-pressed="${i===oi}">${esc(o[0])}</button>`).join('')}</div></div><div class="calc"><label for="qn"><b>${m?'Quantos metros?':'Quantidade'}</b> ${m?'<span class="note">(de 0,5 em 0,5 m)</span>':''}</label><div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center"><span class="step"><button data-d="-1" aria-label="Diminuir">−</button><input id="qn" inputmode="decimal" value="${num(qty)}"><button data-d="1" aria-label="Aumentar">+</button></span><span>${brl(pr)} ${m?'/ m':'/ un.'}${p.old?` <s class="note">${brl(p.old[oi])}</s>`:''}</span></div><div class="row"><span>Total</span><span class="price tot">${brl(pr*qty)}</span></div>${m?`<span class="note">Corte de ${num(qty)} m × ${esc(p.w.replace('largura ',''))}. A equipe confere a medida antes da retirada.</span>`:''}</div><button class="btn b1" id="add">Adicionar ao carrinho</button><button class="btn b2" data-chat data-ask="${esc(p.name)}">Tirar dúvida sobre este produto</button></div>`}
$('#mbox').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const st=cur.unit==='m'?.5:1;
 if(t.classList.contains('x'))return closeAll();
 if(t.dataset.o){oi=+t.dataset.o;drawP();return}
 if(t.dataset.d){qty=Math.max(st,Math.round((qty+st*t.dataset.d)/st)*st);drawP();return}
 if(t.id==='add'){addCart(cur,oi,qty);closeAll();openCart()}});
$('#mbox').addEventListener('change',e=>{if(e.target.id!=='qn')return;const st=cur.unit==='m'?.5:1;const v=parseFloat(e.target.value.replace(',','.'));qty=isFinite(v)&&v>0?Math.max(st,Math.round(v/st)*st):st;drawP()});
$('#grid').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b)openP(b.dataset.p)});

/* calculadora da faixa azul */
function tex(p,o,x,y,w,h){const fills={foam:'url(#pFoam)',clear:'url(#gGlass)',ging:o?'url(#pFlor)':'url(#pGing)',coin:o?'url(#pCoinG)':'url(#pCoin)'};const f=fills[p.art];if(!f)return art(p,o,`x="${x}" y="${y}" width="${w}" height="${h}"`);return `<defs><clipPath id="cpc"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/></clipPath></defs><g clip-path="url(#cpc)"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>${p.art==='clear'?`<path d="M${x+w*.2} ${y+h}L${x+w*.5} ${y}M${x+w*.35} ${y+h}L${x+w*.65} ${y}" stroke="#fff" stroke-width="6" opacity=".7"/>`:''}</g>`}
const MP=P.filter(p=>p.unit==='m');let cp=MP.find(p=>p.id==='grama'),co=0,cl=3;
function drawCalc(){
 $('#cProd').innerHTML=MP.map(p=>`<button data-cp="${p.id}" aria-pressed="${p===cp}">${esc(p.name)}</button>`).join('');
 $('#cOpt').innerHTML=cp.opts.map((o,i)=>`<button data-co="${i}" aria-pressed="${i===co}">${esc(o[0])}</button>`).join('');
 updCalc()}
function updCalc(){const pr=cp.opts[co][1],wid=cp.w.replace('largura ',''),W=470,maxL=15,pw=Math.max(46,(cl/maxL)*(W-60)),ph=96,x=(W-pw)/2;
 $('#cLen').textContent=num(cl)+' m';
 $('#cPiece').innerHTML=`<svg viewBox="0 0 ${W} 200" aria-label="Peça de ${esc(cp.name)} com ${num(cl)} m por ${esc(wid)}"><rect x="${x+6}" y="36" width="${pw}" height="${ph}" rx="10" fill="#0b1f52" opacity=".35"/>${tex(cp,co,x,28,pw,ph)}<rect x="${x}" y="28" width="${pw}" height="${ph}" rx="10" fill="none" stroke="#fff" stroke-width="3"/><path d="M${x} 150v14M${x+pw} 150v14M${x} 157h${pw}" stroke="#fff" stroke-width="2"/><text x="${W/2}" y="186" text-anchor="middle" fill="#fff" font-family="Jost,Arial" font-size="18" font-weight="600">${num(cl)} m</text><text x="${x-12}" y="${28+ph/2}" text-anchor="end" dominant-baseline="middle" fill="#d6e2fb" font-family="Inter,Arial" font-size="14">${esc(wid)}</text></svg>`;
 $('#cMeta').textContent=`${cp.name} · ${cp.opts[co][0]} · ${brl(pr)} o metro`;
 $('#cTot').textContent=brl(pr*cl)}
$('#cProd').addEventListener('click',e=>{const b=e.target.closest('[data-cp]');if(!b)return;cp=MP.find(p=>p.id===b.dataset.cp);co=0;drawCalc()});
$('#cOpt').addEventListener('click',e=>{const b=e.target.closest('[data-co]');if(!b)return;co=+b.dataset.co;drawCalc()});
$('#cRange').addEventListener('input',e=>{cl=+e.target.value;updCalc()});
$('#cAdd').addEventListener('click',()=>{addCart(cp,co,cl);openCart()});
drawCalc();

/* carrinho */
let cart=[{id:'grama',o:0,q:3},{id:'cola',o:1,q:1}],done=null,pay='pix';
const line=c=>{const p=P.find(x=>x.id===c.id);return {p,sub:p.opts[c.o][1]*c.q}};
function addCart(p,o,q){const f=cart.find(c=>c.id===p.id&&c.o===o);if(f)f.q+=q;else cart.push({id:p.id,o,q});done=null;renderCart();const b=$('#openCart');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
function qr(){seed=99;let r='<rect width="21" height="21" fill="#fff"/>';for(let y=0;y<21;y++)for(let x=0;x<21;x++){const f=(x<7&&y<7)||(x>13&&y<7)||(x<7&&y>13);if(f){const ex=x>13?14:0,ey=y>13?14:0,dx=x-ex,dy=y-ey;if(dx===0||dy===0||dx===6||dy===6||(dx>1&&dx<5&&dy>1&&dy<5))r+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}else if(rnd()>.55)r+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}return r}
function renderCart(){$('#cnt').textContent=cart.length;
 if(done){$('#cartBody').innerHTML=`<div class="ok"><h3>Pedido ${done.n} recebido</h3><p>Total ${brl(done.t)} · Retirada na loja.</p>${done.pay==='pix'?`<svg class="qr" viewBox="0 0 21 21" aria-label="QR code Pix ilustrativo">${qr()}</svg><p class="note">QR Pix ilustrativo. Na loja real, o código vem do banco.</p>`:'<p>O link de pagamento foi enviado para o seu WhatsApp.</p>'}${done.m?'<p>Os itens por metro ficam reservados. A equipe confere o corte e avisa quando estiver pronto.</p>':''}<p>Retire de segunda a sábado, das 8h às 17h.</p></div>`;$('#cartFoot').innerHTML='<button class="btn b2" id="again">Continuar comprando</button>';return}
 if(!cart.length){$('#cartBody').innerHTML='<p class="muted">Seu carrinho está vazio. Escolha um material na loja.</p>';$('#cartFoot').innerHTML='';return}
 let t=0;$('#cartBody').innerHTML=cart.map((c,i)=>{const L=line(c);t+=L.sub;return `<div class="li"><div class="th">${art(L.p,c.o)}</div><div><b>${esc(L.p.name)}</b><small>${esc(L.p.opts[c.o][0])} · ${L.p.unit==='m'?num(c.q)+' m':c.q+' un.'}</small><button class="rm" data-rm="${i}">Remover</button></div><span class="price">${brl(L.sub)}</span></div>`}).join('');
 $('#cartFoot').innerHTML=`<div class="row"><span>Retirada na loja</span><b style="color:var(--ok)">Grátis</b></div><div class="row"><b>Total</b><span class="price" style="font-size:26px">${brl(t)}</span></div><div class="pay" role="radiogroup" aria-label="Pagamento"><label><input type="radio" name="pay" value="pix" ${pay==='pix'?'checked':''}> Pix</label><label><input type="radio" name="pay" value="link" ${pay==='link'?'checked':''}> Link de pagamento</label></div><button class="btn b1" id="fin">Finalizar pedido</button><span class="note">Demonstração: nenhum pagamento é feito.</span>`}
$('#drawer').addEventListener('click',e=>{const t=e.target;if(t.dataset.rm){cart.splice(+t.dataset.rm,1);renderCart()}if(t.id==='fin'){const tt=cart.reduce((a,c)=>a+line(c).sub,0);done={n:'#CA-'+(1027+cart.length),t:tt,pay,m:cart.some(c=>line(c).p.unit==='m')};cart=[];renderCart()}if(t.id==='again'){done=null;renderCart();closeAll()}});
$('#drawer').addEventListener('change',e=>{if(e.target.name==='pay')pay=e.target.value});
function openCart(){renderCart();$('#drawer').classList.add('on');ov.classList.add('on')}
function closeAll(){modal.classList.remove('on');$('#drawer').classList.remove('on');ov.classList.remove('on')}
$('#openCart').onclick=openCart;$('#closeCart').onclick=closeAll;ov.onclick=closeAll;
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeAll();$('#chat').classList.remove('on')}});
renderCart();

/* WhatsApp: simples × robusta */
let mode='rob',busy=0;const msgs=$('#msgs');
const say=(t,who)=>{const d=document.createElement('div');d.className='m '+(who||'in');d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight};
const reply=(f,ms)=>{const d=document.createElement('div');d.className='m in typing';d.textContent='digitando…';msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;setTimeout(()=>{d.remove();f()},ms||650)};
const quick=arr=>{const d=document.createElement('div');d.className='qk';arr.forEach(([l,f])=>{const b=document.createElement('button');b.type='button';b.textContent=l;b.onclick=()=>{say(l,'out');d.remove();reply(f)};d.appendChild(b)});msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight};
const menu=()=>{say('Escolha uma opção:');quick([['1. Produtos',()=>{say('Nossos materiais: espumas, plásticos, curvin, grama sintética, tatames, piso moeda, capachos, colas e enchimentos.\nVeja fotos, medidas e preços no site.');menu()}],['2. Preços e medidas',()=>{say('Os preços estão no site, na página de cada produto. Para medida especial ou orçamento, um vendedor te atende.');menu()}],['3. Retirada e horário',()=>{say('Somente retirada na loja: Praça Martiniano Maia, Centro de Lauro de Freitas.\nSeg a sáb, 8h às 17h.');menu()}],['4. Falar com vendedor',seller]])};
const seller=()=>{say('Com quem você quer falar?');quick([['Gabriela',()=>handoff('Gabriela')],['Vendedor 1',()=>handoff('Vendedor 1')],['Vendedor 2',()=>handoff('Vendedor 2')]])};
const handoff=n=>say(`Pronto! ${n} vai continuar seu atendimento por aqui. No pico (10h às 14h) pode levar alguns minutos.`);
const keys={espuma:['espuma','d28','colchonete','estofad','puff'],cola:['cola'],plastico:['transparente','cristal','plastico transp'],tatame:['tatame','eva','placa'],mesa:['toalha','xadrez','floral','estampad','plastico de mesa'],curvin:['curvin','corino','couro','sintetico','cadeira'],fibra:['enchimento','fibra','almofada','acrilico','pelucia'],grama:['grama','quintal','varanda'],capacho:['capacho','tapete','bem-vindo','bem vindo'],moeda:['moeda','emborrach','antiderrap','rampa']};
function brain(t){const n=norm(t);
 if(/vendedor|atendente|pessoa|humano|gabi|gabriela/.test(n))return seller();
 if(/horario|abre|fecha|sabado|domingo/.test(n))return say('Abrimos de segunda a sábado, das 8h às 17h. O movimento é maior entre 10h e 14h.');
 if(/entreg|frete|uber|retir|endereco|onde fica/.test(n))return say('Não fazemos entrega: é retirada na loja, na Praça Martiniano Maia, Centro de Lauro de Freitas. Muitos clientes pagam por Pix e chamam um Uber para buscar.');
 if(/pix|pag|cartao|link/.test(n))return say('Aceitamos Pix e link de pagamento. Posso montar seu pedido e te mandar o link agora.');
 const hits=P.filter(p=>keys[p.id].some(k=>n.includes(k)));
 if(!hits.length){say('Essa eu não sei com certeza. Vou chamar alguém da equipe para te responder.');return seller()}
 const p=hits[0];const mm=n.match(/(\d+(?:[.,]\d+)?)\s*(m\b|metro)/);const cm=n.match(/(\d+)\s*cm/);let i=0;
 if(cm){const f=p.opts.findIndex(o=>o[0].startsWith(cm[1]+' '));if(f>=0)i=f}
 const o=p.opts[i];let r=`${p.name} (${o[0]}). ${p.uso[0]}. ${p.uso[2]}.\n`;
 if(p.unit==='m'){r+=`Vendemos por metro, ${p.w}. ${o[0]} sai a ${brl(o[1])} o metro.`;if(mm){const q=parseFloat(mm[1].replace(',','.'));r+=`\n${num(q)} m ficam ${brl(q*o[1])}.`}
  say(r);quick([['Reservar para retirada',()=>say(`Reservado! Seu pedido de ${p.name.toLowerCase()} fica separado até amanhã às 17h. Um vendedor confere o corte e te avisa.`)],['Falar com vendedor',seller]])}
 else{r+=`Opções: ${p.opts.map(x=>x[0]+' por '+brl(x[1])).join(', ')}.`;say(r);quick([[`Comprar ${o[0]}`,()=>{say(`Fechado: ${p.name} ${o[0]}, ${brl(o[1])}. Te mandei o link de pagamento. Depois é só retirar na loja, de seg a sáb, das 8h às 17h.`);addCart(p,i,1)}],['Ver outras opções',()=>say('Todas as opções estão na página do produto no site.')]])}}
function start(ask){msgs.innerHTML='';
 $('#modeNote').textContent=mode==='rob'?'Automação robusta: entende o que você escrever e responde pelo catálogo. (Demonstração)':'Automação simples: menu de opções e respostas prontas. (Demonstração)';
 say('Olá! Aqui é a Casa Alves 💙 Como posso ajudar?');
 if(mode==='simp')menu();
 else{say('Pode escrever do seu jeito. Por exemplo:');quick([['Quanto custa 3 metros de grama?',()=>brain('Quanto custa 3 metros de grama?')],['Espuma de 3 cm serve pra sofá?',()=>brain('Espuma de 3 cm serve pra sofá?')],['Vocês entregam?',()=>brain('Vocês entregam?')],['Quero falar com a Gabi',()=>brain('Quero falar com a Gabi')]])}
 if(ask){say(`Oi, tenho uma dúvida sobre ${ask}`,'out');reply(()=>mode==='rob'?brain(ask):(say('Não entendi sua mensagem. Escolha uma opção do menu:'),menu()))}}
$('#chForm').addEventListener('submit',e=>{e.preventDefault();const v=$('#chIn').value.trim();if(!v)return;say(v,'out');$('#chIn').value='';reply(()=>{if(mode==='rob')brain(v);else{say('Não entendi sua mensagem. Escolha uma opção do menu:');menu()}})});
document.addEventListener('click',e=>{const b=e.target.closest('[data-chat]');if(!b)return;tip.classList.remove('on');closeAll();$('#chat').classList.add('on');start(b.dataset.ask);setTimeout(()=>$('#chIn').focus(),80)});
$('#closeChat').onclick=()=>$('#chat').classList.remove('on');
function setMode(m){mode=m;$('#mSimp').setAttribute('aria-pressed',m==='simp');$('#mRob').setAttribute('aria-pressed',m==='rob');if($('#chat').classList.contains('on'))start()}
$('#mSimp').onclick=()=>setMode('simp');$('#mRob').onclick=()=>setMode('rob');

/* parallax suave e entradas de seção (GSAP + ScrollTrigger) */
if(hasG){
 gsap.registerPlugin(ScrollTrigger);
 document.documentElement.classList.add('js-anim');
 gsap.utils.toArray('.rv').forEach(el=>gsap.to(el,{opacity:1,y:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
 gsap.utils.toArray('[data-speed]').forEach(el=>{const s=parseFloat(el.dataset.speed);gsap.to(el,{y:()=>(1-s)*260,ease:'none',scrollTrigger:{trigger:el.closest('section')||el,start:'top top',end:'bottom top',scrub:true,invalidateOnRefresh:true}})});
 gsap.utils.toArray('.layer').forEach(el=>gsap.from(el,{borderRadius:'90px 90px 0 0',scale:.985,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'top 55%',scrub:true}}));
 gsap.from('.hero h1, .hero .lead, .hero .acts, .facts li, .kick',{y:40,opacity:0,duration:.9,stagger:.08,ease:'power3.out',delay:reduce?0:1.45});
 gsap.from('.sw, .gabiWrap',{scale:.7,opacity:0,duration:.9,stagger:.09,ease:'back.out(1.6)',delay:1.55});
}
}

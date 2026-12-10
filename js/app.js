{
const CFG=window.CASA_ALVES||{};
/* Produtos: os 10 nomes confirmados pela loja em 9 dez. Preços, ofertas, medidas e opções são ilustrativos (mockup). */
const P=[
{id:'espuma',cat:'Espumas',name:'Espuma',d:'Para estofado, banco, colchonete e artesanato.',unit:'m',w:'1,90 m',opt:'Espessura',opts:[['1 cm',18.9],['2 cm',32.9],['3 cm',45.9],['5 cm',72.9]],uso:['Para assentos, encostos, colchonetes e artesanato','Corta com estilete ou faca elétrica','Escolha a espessura conforme o uso'],img:['espuma','espuma2'],tex:'url(#pFoam)'},
{id:'cola',cat:'Colas',name:'Cola de contato',d:'Fixa espuma, curvin, fórmica e couro.',unit:'u',opt:'Embalagem',opts:[['200 g',14.9],['750 g',39.9],['2,8 kg',119.9]],uso:['Passe nas duas superfícies e espere secar ao toque','Une espuma, curvin, fórmica e couro','Use em local ventilado'],img:['cola']},
{id:'plastico',cat:'Plásticos',name:'Plástico transparente',d:'Protege móveis, mesas e janelas.',unit:'m',w:'1,40 m',opt:'Espessura',opts:[['0,10 mm',9.9],['0,20 mm',14.9]],uso:['Para proteger mesas, móveis e áreas externas','Cortado na medida que você precisa','Limpa com pano úmido'],img:['plastico','plastico2','plastico3'],tex:'url(#gGlass)'},
{id:'tatame',cat:'Pisos e tatames',name:'Tatame',d:'Placas de encaixe para academia, quarto e garagem.',unit:'u',opt:'Espessura',opts:[['10 mm',34.9],['20 mm',54.9]],old:[39.9,62.9],uso:['Placas que se encaixam umas nas outras','Monta e desmonta sem ferramenta','Amortece quedas e isola o frio do chão'],img:['tatame','tatame2']},
{id:'mesa',cat:'Plásticos',name:'Plástico de mesa',d:'Toalha prática e lavável, vendida por metro.',unit:'m',w:'1,40 m',opt:'Estampa',opts:[['Xadrez',14.9],['Floral',14.9]],old:[17.9,17.9],uso:['Impermeável, limpa com pano','Corta no tamanho da mesa, sem costura','Várias estampas na loja'],img:['mesa'],tex:'url(#pGing)',tex2:'url(#pFlor)'},
{id:'curvin',cat:'Sintéticos',name:'Curvin Uruguai',d:'Sintético para estofado, banco e cadeira.',unit:'m',w:'1,40 m',opt:'Cor',opts:[['Azul-marinho',29.9],['Preto',29.9]],uso:['Acabamento que lembra couro','Fácil de limpar','Para cadeiras, bancos e sofás'],img:['curvin'],tex:'url(#pCurvin)'},
{id:'fibra',cat:'Enchimentos',name:'Enchimento acrílico',d:'Fibra para almofada, pelúcia e travesseiro.',unit:'u',opt:'Pacote',opts:[['500 g',14.9],['1 kg',26.9]],uso:['Fibra macia que volta ao formato','Para almofadas, bichinhos e artesanato','Vendido em pacote'],img:['fibra']},
{id:'grama',cat:'Pisos e tatames',name:'Grama sintética',d:'Varanda, quintal, vitrine e decoração.',unit:'m',w:'2 m',opt:'Altura do fio',opts:[['12 mm',39.9],['25 mm',59.9]],old:[46.9,69.9],uso:['Para varanda, quintal, vitrine e decoração','Corta e emenda na medida do espaço','Não precisa regar nem aparar'],img:['grama'],tex:'url(#pGrass)'},
{id:'capacho',cat:'Capachos',name:'Capacho',d:'Para a entrada da casa ou do comércio.',unit:'u',opt:'Tamanho',opts:[['40 x 60 cm',44.9],['60 x 90 cm',79.9]],uso:['Segura a sujeira da sola na entrada','Para casa, loja e escritório','Vários modelos na loja'],img:['capacho']},
{id:'moeda',cat:'Pisos e tatames',name:'Piso moeda emborrachado',d:'Antiderrapante para comércio, rampa e garagem.',unit:'m',w:'1,40 m',opt:'Cor',opts:[['Preto',49.9]],uso:['Relevo que ajuda a não escorregar','Para comércio, rampa e garagem','Fácil de lavar'],img:['moeda'],tex:'url(#pCoin)'}];
const brl=v=>'R$ '+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const num=v=>String(v).replace('.',',');
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=!!(window.gsap&&window.ScrollTrigger)&&!reduce;
const src=n=>`assets/produtos/${n}.webp`;
function pic(p,i,big){if(p.img.length)return `<img src="${src(p.img[i||0])}" alt="${esc(p.name)}" width="900" height="900" ${big?'':'loading="lazy"'}>`;
 return `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(p.name)}, ilustração"><rect width="400" height="400" fill="${i?p.tex2:p.tex}"/></svg>`}

/* links reais de contato */
const wa=t=>`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(t)}`;
document.querySelectorAll('.waLink').forEach(a=>a.href=wa(a.dataset.wa||'Olá, Casa Alves!'));
const fw=$('#ftWa');if(fw)fw.textContent='(71) 99908-6096';
const ig=$('#ftIg');if(ig){ig.href=`https://www.instagram.com/${CFG.instagram}/`;ig.textContent='@'+CFG.instagram}

/* loader: capacho de 1 s */
const loader=$('#loader');document.body.classList.add('lock');
setTimeout(()=>{loader.classList.add('out');document.body.classList.remove('lock')},reduce?0:1700);

/* faixa de categorias */
const words=['Espuma','Curvin Uruguai','Grama sintética','Tatame','Plástico transparente','Piso moeda','Capacho','Cola de contato','Enchimento acrílico','Plástico de mesa'];
const run=words.map((w,i)=>`<span class="${i%2?'o':''}">${w}</span>`).join('');$('#mq').innerHTML=run+run;

const hd=$('#hd');const setH=()=>document.documentElement.style.setProperty('--hdH',hd.offsetHeight+'px');setH();addEventListener('resize',setH);addEventListener('scroll',()=>hd.classList.toggle('scrolled',scrollY>10),{passive:true});

/* vitrine */
const cats=['Todos',...new Set(P.map(p=>p.cat))];let cat='Todos',q='';
$('#cats').innerHTML=cats.map(c=>`<button aria-pressed="${c==='Todos'}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
const from=p=>Math.min(...p.opts.map(o=>o[1]));
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
function renderGrid(){
 let list=P.filter(p=>cat==='Todos'||p.cat===cat);
 if(q){const t=norm(q);const sc=p=>{const nm=norm(p.name),all=norm(p.name+' '+p.cat+' '+p.d);if(nm.startsWith(t))return 4;if(nm.split(' ').some(w=>w.startsWith(t)))return 3;if(all.includes(t))return 2;let i=0;for(const ch of nm)if(ch===t[i])i++;return i>=t.length&&t.length>1?1:0};list=list.map(p=>[p,sc(p)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
 $('#grid').innerHTML=list.map(p=>{const i=p.opts.findIndex(o=>o[1]===from(p));return `<button class="pc" data-p="${p.id}"><div class="art">${pic(p,0)}<span class="tag">${p.unit==='m'?'Por metro':'Por unidade'}</span>${p.old?'<span class="off">Oferta</span>':''}<span class="plus" aria-hidden="true">+</span></div><h3>${esc(p.name)}</h3><span class="d">${esc(p.d)}</span><div class="pr">${p.old?`<s>${brl(p.old[i])}</s>`:''}<span class="price">${p.opts.length>1?'a partir de ':''}${brl(from(p))}</span><small>${p.unit==='m'?'/ metro':'/ un.'}</small></div></button>`}).join('');
 $('#empty').hidden=list.length>0;
 if(hasG&&!searching)gsap.from('#grid .pc',{y:30,opacity:0,duration:.5,stagger:.05,ease:'power2.out',clearProps:'all'});
}
$('#cats').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;[...$('#cats').children].forEach(x=>x.setAttribute('aria-pressed',x===b));renderGrid()});
let searching=false;const prod=document.getElementById('produtos');
$('#q').addEventListener('input',e=>{const v=e.target.value.trim();
 if(v&&!searching){searching=true;prod.style.minHeight=prod.offsetHeight+'px';if(cat!=='Todos'){cat='Todos';[...$('#cats').children].forEach(x=>x.setAttribute('aria-pressed',x.dataset.c==='Todos'))}const y=prod.getBoundingClientRect().top+scrollY-80;if(Math.abs(scrollY-y)>40)scrollTo({top:y,behavior:reduce?'auto':'smooth'})}
 if(!v){searching=false;prod.style.minHeight=''}
 q=v;renderGrid()});
renderGrid();

/* produto */
const ov=$('#ov'),modal=$('#modal');let cur=null,oi=0,qty=1,gi=0;
function openP(id){cur=P.find(p=>p.id===id);oi=0;gi=0;qty=cur.unit==='m'?2:1;drawP();modal.classList.add('on');ov.classList.add('on');setTimeout(()=>{const x=$('#mbox .x');x&&x.focus()},60)}
function drawP(){const p=cur,pr=p.opts[oi][1],m=p.unit==='m';const gIdx=p.img.length?gi:oi;
 const thumbs=p.img.length>1?`<div class="thumbs">${p.img.map((n,i)=>`<button data-g="${i}" aria-pressed="${i===gi}" aria-label="Foto ${i+1}"><img src="${src(n)}" alt=""></button>`).join('')}</div>`:'';
 $('#mbox').innerHTML=`<button class="x" aria-label="Fechar">×</button><div class="mart"><div class="art">${pic(p,gIdx,1)}</div>${thumbs}</div><div class="mi"><span class="note">${esc(p.cat)} · ${m?'vendido por metro · largura de referência '+esc(p.w):'vendido por unidade'}</span><h2 id="mName">${esc(p.name)}</h2><ul>${p.uso.map(u=>`<li>${esc(u)}</li>`).join('')}</ul><div><b>${esc(p.opt)}</b><div class="opts">${p.opts.map((o,i)=>`<button data-o="${i}" aria-pressed="${i===oi}">${esc(o[0])}</button>`).join('')}</div></div><div class="calc"><label for="qn"><b>${m?'Quantos metros?':'Quantidade'}</b> ${m?'<span class="note">(de 0,5 em 0,5 m)</span>':''}</label><div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center"><span class="step"><button data-d="-1" aria-label="Diminuir">−</button><input id="qn" inputmode="decimal" value="${num(qty)}"><button data-d="1" aria-label="Aumentar">+</button></span><span>${brl(pr)} ${m?'/ m':'/ un.'}${p.old?` <s class="note">${brl(p.old[oi])}</s>`:''}</span></div><div class="row"><span>Total</span><span class="price tot">${brl(pr*qty)}</span></div>${m?`<span class="note">Corte de ${num(qty)} m. A equipe confere a medida antes da retirada.</span>`:''}</div><button class="btn b1" id="add">Adicionar ao carrinho</button><a class="btn b2" href="${wa('Olá, Casa Alves! Tenho uma dúvida sobre '+p.name+'.')}" target="_blank" rel="noopener">Tirar dúvida no WhatsApp</a></div>`}
$('#mbox').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const st=cur.unit==='m'?.5:1;
 if(t.classList.contains('x'))return closeAll();
 if(t.dataset.g){gi=+t.dataset.g;drawP();return}
 if(t.dataset.o){oi=+t.dataset.o;drawP();return}
 if(t.dataset.d){qty=Math.max(st,Math.round((qty+st*t.dataset.d)/st)*st);drawP();return}
 if(t.id==='add'){addCart(cur,oi,qty);closeAll();openCart()}});
$('#mbox').addEventListener('change',e=>{if(e.target.id!=='qn')return;const st=cur.unit==='m'?.5:1;const v=parseFloat(e.target.value.replace(',','.'));qty=isFinite(v)&&v>0?Math.max(st,Math.round(v/st)*st):st;drawP()});
$('#grid').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b)openP(b.dataset.p)});

/* calculadora: a peça é desenhada em escala */
const MP=P.filter(p=>p.unit==='m');let cp=MP.find(p=>p.id==='grama'),co=0,cl=3;
const widthM=p=>parseFloat(p.w.replace(',','.'));
function drawCalc(){
 $('#cProd').innerHTML=MP.map(p=>`<button data-cp="${p.id}" aria-pressed="${p===cp}">${esc(p.name)}</button>`).join('');
 $('#cOptLab').textContent=cp.opt;
 $('#cOpt').innerHTML=cp.opts.map((o,i)=>`<button data-co="${i}" aria-pressed="${i===co}">${esc(o[0])}</button>`).join('');
 updCalc()}
function updCalc(){const pr=cp.opts[co][1],W=480,maxL=15,k=(W-90)/maxL,pw=Math.max(6,cl*k),ph=Math.max(8,widthM(cp)*k),x=60,y=Math.max(16,(150-ph)/2+10);
 const fill=co&&cp.tex2?cp.tex2:cp.tex;
 $('#cLen').textContent=num(cl)+' m';
 $('#cPiece').innerHTML=`<svg viewBox="0 0 ${W} 210" role="img" aria-label="Peça de ${esc(cp.name)} com ${num(cl)} m de comprimento por ${esc(cp.w)} de largura, desenhada em escala"><g stroke="#fff" stroke-opacity=".18">${Array.from({length:16},(_,i)=>`<path d="M${x+i*k} 10v160"/>`).join('')}</g><rect x="${x+5}" y="${y+6}" width="${pw}" height="${ph}" rx="4" fill="#0b1f52" opacity=".35"/><rect x="${x}" y="${y}" width="${pw}" height="${ph}" rx="4" fill="${fill}" stroke="#fff" stroke-width="2"/><path d="M${x} 178v12M${x+pw} 178v12M${x} 184h${pw}" stroke="#fff" stroke-width="2"/><text x="${x+pw/2}" y="206" text-anchor="middle" fill="#fff" font-family="Jost,Arial" font-size="17" font-weight="600">${num(cl)} m</text><text x="${x-10}" y="${y+ph/2}" text-anchor="end" dominant-baseline="middle" fill="#fff" font-family="Inter,Arial" font-size="14" font-weight="600">${esc(cp.w)}</text><text x="${x+15*k}" y="${y-4>12?y-4:12}" text-anchor="end" fill="#d6e2fb" font-family="Inter,Arial" font-size="12">grade de 1 m</text></svg>`;
 $('#cMeta').textContent=`${cp.name} · ${cp.opt.toLowerCase()} ${cp.opts[co][0]} · largura ${cp.w} · ${brl(pr)} o metro`;
 $('#cTot').textContent=brl(pr*cl)}
$('#cProd').addEventListener('click',e=>{const b=e.target.closest('[data-cp]');if(!b)return;cp=MP.find(p=>p.id===b.dataset.cp);co=0;drawCalc()});
$('#cOpt').addEventListener('click',e=>{const b=e.target.closest('[data-co]');if(!b)return;co=+b.dataset.co;drawCalc()});
$('#cRange').addEventListener('input',e=>{cl=+e.target.value;updCalc()});
$('#cAdd').addEventListener('click',()=>{addCart(cp,co,cl);openCart()});
drawCalc();

/* carrinho e pagamento de teste (Stripe em modo de teste) */
let cart=[],step='cart',stripe=null,card=null,paid=null,order=null;
const ORD={};try{Object.assign(ORD,JSON.parse(localStorage.getItem('ca-pedidos')||'{}'))}catch(e){}
const saveOrd=()=>{try{localStorage.setItem('ca-pedidos',JSON.stringify(ORD))}catch(e){}};
function newCode(){const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let c;do{c='CA-'+Array.from({length:4},()=>a[Math.floor(Math.random()*a.length)]).join('')}while(ORD[c]);return c}
const desc=c=>{const L=line(c);return `${L.p.name} ${c.o!=null?L.p.opts[c.o][0]:''} · ${L.p.unit==='m'?num(c.q)+' m':c.q+' un.'} · ${brl(L.sub)}`};
function orderMsg(o){return `Olá, Casa Alves! Quero fechar o pedido ${o.code}:\n${o.items.map(i=>'• '+i).join('\n')}\nTotal: ${brl(o.total)}\nRetirada na loja. Prefiro pagar por Pix ou link de pagamento.`}
const line=c=>{const p=P.find(x=>x.id===c.id);return {p,sub:p.opts[c.o][1]*c.q}};
const total=()=>cart.reduce((a,c)=>a+line(c).sub,0);
function addCart(p,o,q){const f=cart.find(c=>c.id===p.id&&c.o===o);if(f)f.q+=q;else cart.push({id:p.id,o,q});step='cart';paid=null;renderCart();const b=$('#openCart');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
function loadStripe(){return new Promise((res,rej)=>{if(window.Stripe)return res();const s=document.createElement('script');s.src='https://js.stripe.com/v3/';s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
function renderCart(){$('#cnt').textContent=cart.length;const key=CFG.stripePublishableKey||'';
 if(step==='order'){$('#dTitle').textContent='Pedido gerado';$('#cartBody').innerHTML=`<div class="ok"><p style="margin:0">Código do seu pedido</p><p class="orderCode">${order.code}</p><p>${order.items.map(esc).join('<br>')}</p><p><b>Total ${brl(order.total)}</b> · Retirada na loja</p><p>Envie o código pelo WhatsApp. A equipe confere o pedido, reserva os itens e manda o Pix ou o link de pagamento.</p></div>`;$('#cartFoot').innerHTML=`<a class="btn wa1 b1" style="background:#1fa855" href="${wa(orderMsg(order))}" target="_blank" rel="noopener">Enviar pedido pelo WhatsApp</a><button class="btn b2" id="simOrder">Ver na simulação da automação</button><button class="btn b2" id="again">Voltar à loja</button>`;return}
 if(step==='done'){$('#dTitle').textContent='Pagamento de teste';$('#cartBody').innerHTML=`<div class="ok"><h3>Simulação concluída</h3><p>O Stripe validou o cartão de teste${paid?` final ${esc(paid)}`:''}. Nenhum valor foi cobrado e nenhum pedido real foi criado.</p><p>Na loja de verdade, a equipe separaria o pedido e avisaria pelo WhatsApp quando estivesse pronto para retirar.</p></div>`;$('#cartFoot').innerHTML='<button class="btn b2" id="again">Voltar à loja</button>';return}
 if(!cart.length){$('#dTitle').textContent='Seu carrinho';$('#cartBody').innerHTML='<p class="muted">Seu carrinho está vazio. Escolha um material na loja.</p>';$('#cartFoot').innerHTML='';return}
 const items=cart.map((c,i)=>{const L=line(c);return `<div class="li"><div class="th">${pic(L.p,0)}</div><div><b>${esc(L.p.name)}</b><small>${esc(L.p.opts[c.o][0])} · ${L.p.unit==='m'?num(c.q)+' m':c.q+' un.'}</small>${step==='cart'?`<button class="rm" data-rm="${i}">Remover</button>`:''}</div><span class="price">${brl(L.sub)}</span></div>`}).join('');
 if(step==='cart'){$('#dTitle').textContent='Seu carrinho';$('#cartBody').innerHTML=items;
  $('#cartFoot').innerHTML=`<div class="row"><span>Retirada na loja</span><b style="color:var(--ok)">Grátis</b></div><div class="row"><b>Total</b><span class="price" style="font-size:26px">${brl(total())}</span></div><div class="payOpt"><button class="btn b1" id="toPay">Pagar com cartão</button><button class="btn b2" id="toWa">Pix ou link pelo WhatsApp</button></div><span class="note">No WhatsApp, a equipe confirma o pedido e envia o Pix ou o link de pagamento.</span>`;return}
 $('#dTitle').textContent='Pagamento de teste';
 $('#cartBody').innerHTML=`<p class="testBan">Pagamento de teste: nenhum valor real será cobrado.</p>${items}<div class="payBox" style="margin-top:16px"><label for="pName">Nome no cartão</label><input id="pName" autocomplete="cc-name" placeholder="Como está no cartão">${key?`<label>Cartão (Stripe, modo de teste)</label><div class="cardEl" id="cardEl"></div><span class="note">Use o cartão de teste 4242 4242 4242 4242, qualquer data futura e qualquer CVC.</span>`:`<div class="noKey"><b>Checkout Stripe preparado, aguardando a chave de teste.</b><br>Para ativar, cole a chave publicável de teste (<code>pk_test_…</code>) em <code>js/config.js</code>.</div>`}<p class="err" id="pErr" role="alert"></p></div>`;
 $('#cartFoot').innerHTML=`<div class="row"><b>Total (teste)</b><span class="price" style="font-size:26px">${brl(total())}</span></div><button class="btn b1" id="pay" ${key?'':'disabled'}>Pagar ${brl(total())} em modo de teste</button><button class="btn b2" id="back">Voltar ao carrinho</button>`;
 if(key){loadStripe().then(()=>{stripe=stripe||window.Stripe(key);const el=stripe.elements({locale:'pt-BR'});card=el.create('card',{hidePostalCode:true,style:{base:{fontSize:'16px',color:'#0f1b33'}}});card.mount('#cardEl')}).catch(()=>{$('#pErr').textContent='Não foi possível carregar o Stripe. Verifique a conexão.'})}}
$('#drawer').addEventListener('click',async e=>{const t=e.target.closest('button');if(!t)return;
 if(t.dataset.rm){cart.splice(+t.dataset.rm,1);renderCart()}
 if(t.id==='toPay'){step='pay';renderCart()}
 if(t.id==='toWa'){const code=newCode();order={code,items:cart.map(desc),total:total(),m:cart.some(c=>line(c).p.unit==='m')};ORD[code]=order;saveOrd();cart=[];step='order';renderCart()}
 if(t.id==='simOrder'){const c=order.code;step='cart';renderCart();closeAll();openSim('rob',`Olá! Quero fechar o pedido ${c}`)}
 if(t.id==='back'){step='cart';renderCart()}
 if(t.id==='again'){step='cart';paid=null;renderCart();closeAll()}
 if(t.id==='pay'&&stripe&&card){t.disabled=true;$('#pErr').textContent='';
  const r=await stripe.createPaymentMethod({type:'card',card,billing_details:{name:$('#pName').value||undefined}});
  if(r.error){$('#pErr').textContent=r.error.message;t.disabled=false}else{paid=r.paymentMethod.card&&r.paymentMethod.card.last4;cart=[];step='done';renderCart()}}});
function openCart(){renderCart();$('#drawer').classList.add('on');ov.classList.add('on')}
function closeAll(){modal.classList.remove('on');$('#drawer').classList.remove('on');ov.classList.remove('on')}
$('#openCart').onclick=openCart;$('#closeCart').onclick=closeAll;ov.onclick=closeAll;
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeAll();closeSim()}});
renderCart();

/* simulação da automação no WhatsApp: simples × robusta */
let mode='rob';const msgs=$('#msgs');
const say=(t,who)=>{const d=document.createElement('div');d.className='m '+(who||'in');d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight};
const reply=(f,ms)=>{const d=document.createElement('div');d.className='m in typing';d.textContent='digitando…';msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;setTimeout(()=>{d.remove();f()},ms||650)};
const quick=arr=>{const d=document.createElement('div');d.className='qk';arr.forEach(([l,f])=>{const b=document.createElement('button');b.type='button';b.textContent=l;b.onclick=()=>{say(l,'out');d.remove();reply(f)};d.appendChild(b)});msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight};
const menu=()=>{say('Escolha uma opção:');quick([['1. Produtos',()=>{say('Nossos materiais: espuma, plásticos, curvin, grama sintética, tatame, piso moeda, capacho, cola de contato e enchimento.\nVeja fotos e preços no site.');menu()}],['2. Preços e medidas',()=>{say('Os preços estão no site, na página de cada produto. Para medida especial ou orçamento, um vendedor te atende.');menu()}],['3. Retirada e horário',()=>{say('Somente retirada na loja, em Lauro de Freitas.\nSegunda a sábado, das 8h às 17h.');menu()}],['4. Falar com vendedor',seller]])};
const seller=()=>{say('Com quem você quer falar?');quick([['Gabriela',()=>handoff('Gabriela')],['Vendedor 1',()=>handoff('Vendedor 1')],['Vendedor 2',()=>handoff('Vendedor 2')]])};
const handoff=n=>say(`Pronto! ${n} vai continuar seu atendimento por aqui. No horário de pico, das 10h às 14h, pode levar alguns minutos.`);
const keys={espuma:['espuma','colchonete','puff'],cola:['cola'],plastico:['transparente','cristal'],tatame:['tatame','eva','placa'],mesa:['toalha','xadrez','floral','plastico de mesa','mesa'],curvin:['curvin','corino','couro'],fibra:['enchimento','fibra','almofada','acrilico','pelucia'],grama:['grama'],capacho:['capacho','tapete'],moeda:['moeda','emborrach','antiderrap']};
const codeRe=/\bca[\s-]?([a-z0-9]{4})\b/i;
function findOrder(t){const m=t.match(codeRe);if(!m)return null;const c='CA-'+m[1].toUpperCase();return {c,o:ORD[c]}}
function orderReply(t){const f=findOrder(t);if(!f)return false;
 if(!f.o){say(`Não encontrei o pedido ${f.c}. Confere o código? Ele aparece no carrinho do site depois de gerar o pedido.`);return true}
 const o=f.o;say(`Achei o pedido ${f.c} 🙌\n${o.items.map(i=>'• '+i).join('\n')}\nTotal: ${brl(o.total)} · retirada na loja.${o.m?'\nOs itens por metro ficam reservados; a equipe confere o corte.':''}\nComo prefere pagar?`);
 quick([['Pix',()=>say(`Aqui está a chave Pix da Casa Alves para o pedido ${f.c} (simulação). Assim que o pagamento cair, a equipe separa e te avisa por aqui quando estiver pronto para retirar.`)],['Link de pagamento',()=>say(`Te mandei o link de pagamento do pedido ${f.c} (simulação). Depois é só retirar na loja, de segunda a sábado, das 8h às 17h.`)],['Falar com vendedor',seller]]);return true}
/* Automação robusta (mockup): entende o pedido, calcula, recomenda e só transfere com o resumo da conversa.
   Três fluxos para a apresentação: 1) reforma de estofado, 2) orçamento por medida de área, 3) item fora do catálogo. */
let ctx=null;
const ceil5=v=>Math.ceil(v*2)/2;
const pick=id=>P.find(p=>p.id===id);
function mkOrder(items,m){const code=newCode();const o={code,items:items.map(i=>`${i.p.name} ${i.p.opts[i.o][0]} · ${i.p.unit==='m'?num(i.q)+' m':i.q+' un.'} · ${brl(i.p.opts[i.o][1]*i.q)}`),total:items.reduce((a,i)=>a+i.p.opts[i.o][1]*i.q,0),m};ORD[code]=o;saveOrd();return o}
function offerOrder(items,m){quick([['Gerar código do pedido',()=>{const o=mkOrder(items,m);say(`Prontinho! Seu pedido é o ${o.code} 🙌\nTotal: ${brl(o.total)}. Posso te mandar o Pix ou o link de pagamento, e a equipe separa ${m?'e confere o corte ':''}para você retirar na loja.`);quick([['Pix',()=>say(`Aqui está o Pix do pedido ${o.code} (simulação). Assim que cair, a equipe separa e te avisa por aqui quando estiver pronto.`)],['Link de pagamento',()=>say(`Te mandei o link do pedido ${o.code} (simulação). Depois é só retirar, de segunda a sábado, das 8h às 17h.`)]])}],['Falar com uma pessoa',()=>rSeller(ctx&&ctx.sum||'orçamento em andamento')]])}
function rSeller(sum){ctx=null;say(`Claro! Com quem você prefere falar?`);quick([['Gabriela',()=>rHand('Gabriela',sum)],['Vendedor 1',()=>rHand('Vendedor 1',sum)],['Vendedor 2',()=>rHand('Vendedor 2',sum)]])}
const rHand=(n,sum)=>say(`Pronto, já chamei ${n} e passei o resumo da conversa${sum?` (${sum})`:''}, assim você não precisa repetir nada. ${n} continua por aqui em instantes.`);
const nums=t=>(t.match(/\d+(?:[.,]\d+)?/g)||[]).map(x=>parseFloat(x.replace(',','.')));

function suggest(){quick([['Reformar cadeiras ou sofá',()=>brain('Quero reformar 6 cadeiras')],['Orçamento de grama por medida',()=>brain('Quanto de grama para uma varanda de 3 x 4 m?')],['Procuro um item que não achei no site',()=>brain('Vocês têm plástico bolha?')]])}
let greeted=false;function greet(sal){if(greeted){say('Tudo ótimo por aqui, obrigado por perguntar! 😊 E com você? Me conta o que você está precisando que eu te ajudo.');return suggest()}greeted=true;say(`${sal}! Que bom te ver por aqui 😊 Sou o atendimento da Casa Alves e posso te ajudar a escolher o material, calcular a medida e já deixar o pedido separado para retirar. O que você está precisando hoje?`);suggest()}
/* Fluxo 1: reforma de cadeiras, bancos e estofados */
function chairsAsk(){ctx={f:'chairs'};say('Que legal, uma reforma deixa o móvel com cara de novo! 😊 Para eu te indicar o material e a quantidade certa: quantas peças são e qual o tamanho do assento, mais ou menos? Pode mandar assim: 6 cadeiras, 45 x 45 cm.')}
function chairsCalc(t){const v=nums(t);const n=Math.max(1,Math.round(v[0]||6));let a=v[1]||45,b=v[2]||a;if(a>150){a=45;b=45}
 const fa=a+4,fb=b+4,ca=a+14,cb=b+14; // espuma com folga; curvin com sobra para dobrar e grampear
 const perF=Math.max(1,Math.floor(190/fa)),perC=Math.max(1,Math.floor(140/ca));
 const mF=ceil5(Math.ceil(n/perF)*fb/100),mC=ceil5(Math.ceil(n/perC)*cb/100);
 const e=pick('espuma'),c=pick('curvin'),k=pick('cola');const items=[{p:e,o:2,q:mF},{p:c,o:0,q:mC},{p:k,o:1,q:1}];
 const tot=items.reduce((s,i)=>s+i.p.opts[i.o][1]*i.q,0);
 ctx={f:'chairs',sum:`reforma de ${n} assentos de ${a} x ${b} cm`};const assumed=v.length<2?' (considerei assento de 45 x 45 cm; se for outro tamanho, me manda a medida que eu refaço)':'';
 say(`Perfeito, fiz a conta para ${n} assento${n>1?'s':''} de ${a} x ${b} cm${assumed}:\n• Espuma 3 cm: ${num(mF)} m (firme e confortável para assento) · ${brl(e.opts[2][1]*mF)}\n• Curvin Uruguai azul-marinho: ${num(mC)} m, já com sobra para dobrar e grampear · ${brl(c.opts[0][1]*mC)}\n• Cola de contato 750 g · ${brl(k.opts[1][1])}\nTotal: ${brl(tot)}. Se quiser outra cor de curvin ou uma espuma mais macia, é só me dizer.`);
 offerOrder(items,true)}

/* Fluxo 2: orçamento por medida de área (grama ou piso) */
function areaAsk(id){ctx={f:'area',id};say(`Boa! ${id==='grama'?'Grama sintética deixa a área bonita o ano todo, sem regar nem aparar.':'O piso moeda é ótimo para quem precisa de segurança contra escorregão.'} Qual o tamanho do espaço? Pode mandar assim: 3 x 4 m.`)}
function areaCalc(t,id){const v=nums(t).filter(x=>x>0&&x<100);if(v.length<2){say('Só preciso das duas medidas do espaço, em metros. Por exemplo: 3 x 4 m.');return}
 const p=pick(id),w=parseFloat(p.w.replace(',','.'));const [x,y]=v;const L=Math.max(x,y),S=Math.min(x,y);const strips=Math.ceil(S/w);const m=ceil5(strips*L);
 const o=id==='grama'?0:0;const items=[{p,o,q:m}];ctx={f:'area',id,sum:`${p.name.toLowerCase()} para área de ${num(x)} x ${num(y)} m`};
 say(`Para ${num(x)} x ${num(y)} m (${num(+(x*y).toFixed(2))} m²), o rolo tem ${p.w} de largura, então são ${strips} faixa${strips>1?'s':''} de ${num(L)} m: ${num(m)} m no total.\n${id==='grama'?`• Fio 12 mm: ${brl(p.opts[0][1]*m)}\n• Fio 25 mm: ${brl(p.opts[1][1]*m)}\nA de 12 mm é mais baixa e prática para passagem; a de 25 mm é mais fofinha e parece gramado de verdade.`:`Total: ${brl(p.opts[0][1]*m)}.`}`);
 if(id==='grama')quick([['Quero a de 12 mm',()=>{say('Ótima escolha para varanda e passagem.');offerOrder([{p,o:0,q:m}],true)}],['Quero a de 25 mm',()=>{say('Vai ficar com cara de gramado de verdade.');offerOrder([{p,o:1,q:m}],true)}],['Falar com uma pessoa',()=>rSeller(ctx.sum)]]);
 else offerOrder(items,true)}

/* Fluxo 3: item fora do catálogo do site: acolhe, coleta o que falta e transfere com resumo */
function outAsk(t){const m=t.match(/(?:sobre|tem|têm|vende[m]?|procuro|procurando|preciso de|queria|quero comprar|quero|comprar)\s+(?:o |a |um |uma |de )?([a-zçãõáéíóúâêô ]{3,40})/i);const item=m?m[1].replace(/\b(voc[eê]s?|a[ií]|hoje|por favor)\b/gi,'').trim():'esse item';
 ctx={f:'out',item};say(`Entendi, você está procurando ${item}. Ele ainda não está no catálogo do site, mas a loja tem muita coisa que não aparece aqui. Para a equipe conferir o estoque rapidinho: é para usar em quê, e de quanto você precisa?`)}
function outDone(t){const item=ctx.item;const sum=`${item}: ${t.slice(0,80)}`;ctx=null;
 say(`Anotado! Já passei para a equipe com o resumo (${sum}), assim ninguém vai te perguntar de novo. ${/^(1[0-3])$/.test(String(new Date().getHours()))?'Agora é horário de pico, mas':'Normalmente'} em poucos minutos alguém confirma estoque e preço por aqui.`);
 if(/plast|embal/.test(norm(item+t)))quick([['Enquanto isso, ver plástico transparente',()=>{const p=pick('plastico');say(`Temos o plástico transparente, vendido por metro (${p.w} de largura), a partir de ${brl(p.opts[0][1])} o metro. Serve para proteger móveis e superfícies. Se for para embalar, a equipe te diz se ele resolve.`)}],['Aguardar a equipe',()=>say('Combinado! Fico por aqui e te aviso assim que a equipe responder 💙')]]);
 else quick([['Aguardar a equipe',()=>say('Combinado! Te aviso assim que a equipe responder 💙')]])}

function brain(t){if(orderReply(t))return;const n=norm(t);
 if(ctx&&ctx.f==='chairs'&&/\d/.test(n))return chairsCalc(t);
 if(ctx&&ctx.f==='area')return areaCalc(t,ctx.id);
 if(ctx&&ctx.f==='out')return outDone(t);
 if(/vendedor|atendente|pessoa|humano|gabriela/.test(n))return rSeller(ctx&&ctx.sum);
 if(/reform|cadeira|estof|poltrona|banco de|sofa|assento/.test(n))return /\d/.test(n)?chairsCalc(t):chairsAsk();
 if(/varanda|quintal|area|jardim|garagem|rampa|grama|piso/.test(n)){const id=/piso|moeda|rampa|garagem/.test(n)&&!/grama/.test(n)?'moeda':'grama';return nums(t).filter(x=>x>0&&x<100).length>=2?areaCalc(t,id):areaAsk(id)}
 if(/horario|abre|fecha|sabado|domingo/.test(n))return say('Abrimos de segunda a sábado, das 8h às 17h. Se puder, venha fora do pico (10h às 14h) que o atendimento fica ainda mais tranquilo 😉');
 if(/entreg|frete|uber|retir|endereco|onde fica/.test(n))return say('A gente trabalha só com retirada na loja, em Lauro de Freitas. Muita gente paga por Pix e chama um Uber para buscar: assim que o pedido estiver separado, te aviso por aqui.');
 if(/pix|pag|cartao|link/.test(n))return say('Pode pagar por Pix ou link de pagamento. Se quiser, monto o pedido aqui mesmo e te mando o código.');
 const hits=P.filter(p=>keys[p.id].some(k=>n.includes(k)));
 if(!hits.length){
  if(/^(oi+|ola+|opa|e ai|eai|bom dia|boa tarde|boa noite|tudo bem|tudo bom|alo|hey|hello)\b/.test(n.trim())){const h=new Date().getHours();return greet(h<12?'Bom dia':h<18?'Boa tarde':'Boa noite')}
  if(/obrigad|valeu|brigad|agradec/.test(n))return say('Imagina, foi um prazer! 💙 Se precisar de mais alguma coisa, é só chamar. Estamos de segunda a sábado, das 8h às 17h.');
  if(/^(ok|okay|beleza|blz|certo|show|perfeito|combinado|ta bom|tá bom|joia)\b/.test(n.trim()))return say('Combinado! 😊 Posso te ajudar com mais alguma coisa?');
  if(/tchau|ate mais|ate logo|falou/.test(n))return say('Até mais! Foi ótimo falar com você. A Casa Alves fica aqui sempre que precisar 💙');
  if(/preco|quanto custa|valor|orcamento|promoc|oferta|desconto/.test(n))return say('Claro, te passo o preço na hora! Me diz qual material você procura e, se for por metro, a medida. Por exemplo: "3 metros de curvin" ou "grama para 3 x 4 m".'),suggest();
  if(/\b(tem|tenho|tens|vende|vendem|procur|precis|queria|quero|sobre|onde acho|trabalham com)\b/.test(n)&&n.split(' ').length>1)return outAsk(t);
  say('Me conta um pouquinho mais para eu te ajudar direitinho 😊 Você está procurando algum material, quer um orçamento por medida ou tem um pedido para acompanhar?');return suggest()}
 const p=hits[0];const mm=n.match(/(\d+(?:[.,]\d+)?)\s*(m\b|metro)/);const cm=n.match(/(\d+)\s*cm/);let i=0;
 if(cm){const f=p.opts.findIndex(o=>o[0].startsWith(cm[1]+' '));if(f>=0)i=f}
 const o=p.opts[i];let r=`Boa pergunta! ${p.name} (${o[0]}) é ${p.uso[0].charAt(0).toLowerCase()+p.uso[0].slice(1)}. ${p.uso[1]}.\n`;
 if(p.unit==='m'){const q=mm?parseFloat(mm[1].replace(',','.')):0;r+=`Vendemos por metro, com ${p.w} de largura: ${o[0]} sai a ${brl(o[1])} o metro.${q?`\n${num(q)} m ficam ${brl(q*o[1])}.`:' Me diz quantos metros você precisa que eu já calculo.'}`;say(r);if(q)offerOrder([{p,o:i,q}],true);else ctx=null}
 else{r+=`Opções: ${p.opts.map(x=>x[0]+' por '+brl(x[1])).join(', ')}.`;say(r);offerOrder([{p,o:i,q:1}],false)}}
function start(){msgs.innerHTML='';ctx=null;greeted=false;
 say(mode==='rob'?'Simulação da automação robusta: escreva do seu jeito.':'Simulação da automação simples: menu de opções.','in');
 say('Olá! Aqui é a Casa Alves 💙 Como posso te ajudar hoje?');
 if(mode==='simp')menu();
 else quick([['Quero reformar 6 cadeiras',()=>brain('Quero reformar 6 cadeiras')],['Grama para uma varanda de 3 x 4 m',()=>brain('Quanto de grama para uma varanda de 3 x 4 m?')],['Vocês têm plástico bolha?',()=>brain('Vocês têm plástico bolha?')]]);
 const last=Object.keys(ORD).pop();if(last)say(`Dica da demonstração: envie o código ${last} para ver a automação conferir o pedido.`)}
function simple(v){if(codeRe.test(v)){const f=findOrder(v);say(`Recebemos o código ${f.c}. Um vendedor vai conferir o pedido e te mandar o Pix ou o link de pagamento.`);return}say('Não entendi sua mensagem. Escolha uma opção do menu:');menu()}
$('#chForm').addEventListener('submit',e=>{e.preventDefault();const v=$('#chIn').value.trim();if(!v)return;say(v,'out');$('#chIn').value='';reply(()=>mode==='rob'?brain(v):simple(v))});
const chatEl=$('#chat');function fitChat(){const vv=window.visualViewport;if(!vv)return;chatEl.style.setProperty('--vvh',vv.height+'px');if(innerWidth<=600)chatEl.style.top=vv.offsetTop+'px';else chatEl.style.top=''}
if(window.visualViewport){visualViewport.addEventListener('resize',()=>{fitChat();msgs.scrollTop=msgs.scrollHeight});visualViewport.addEventListener('scroll',fitChat)}
function closeSim(){chatEl.classList.remove('on');document.body.classList.remove('chatOpen')}
function openSim(m,first){chatEl.classList.add('on');document.body.classList.add('chatOpen');fitChat();setMode(m);if(first){say(first,'out');reply(()=>mode==='rob'?brain(first):simple(first))}if(innerWidth>600)setTimeout(()=>$('#chIn').focus(),80)}
function setMode(m){mode=m;$('#mSimp').setAttribute('aria-pressed',m==='simp');$('#mRob').setAttribute('aria-pressed',m==='rob');start()}
document.querySelectorAll('[data-sim]').forEach(b=>b.addEventListener('click',()=>{closeAll();openSim(b.dataset.sim)}));
$('#closeChat').onclick=closeSim;
$('#mSimp').onclick=()=>setMode('simp');$('#mRob').onclick=()=>setMode('rob');

/* parallax suave e entradas de seção */
if(hasG){
 gsap.registerPlugin(ScrollTrigger);
 document.documentElement.classList.add('js-anim');
 gsap.utils.toArray('.rv').forEach(el=>gsap.to(el,{opacity:1,y:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
 gsap.utils.toArray('[data-speed]').forEach(el=>{const s=parseFloat(el.dataset.speed);gsap.to(el,{y:()=>(1-s)*260,ease:'none',scrollTrigger:{trigger:el.closest('section')||el,start:'top bottom',end:'bottom top',scrub:true,invalidateOnRefresh:true}})});
 gsap.utils.toArray('.layer').forEach(el=>gsap.from(el,{borderRadius:'90px 90px 0 0',scale:.985,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'top 55%',scrub:true}}));
 gsap.from('.hero h1, .hero .lead, .hero .acts, .facts li, .kick',{y:40,opacity:0,duration:.9,stagger:.08,ease:'power3.out',delay:1.6});
 gsap.from('.heroPic',{clipPath:'inset(12% 12% 12% 12% round 36px)',duration:1.1,ease:'power3.out',delay:1.55});
 gsap.from('.chip',{y:30,opacity:0,duration:.8,stagger:.12,ease:'back.out(1.6)',delay:1.9});
}
}

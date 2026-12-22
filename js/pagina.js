const D=window.DATOS,L=window.LOGOS,I=window.IMGS,T=window.TITULOS,$=(s,e=document)=>e.querySelector(s),app=$('#app');
const MES='enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' '),DIA='Domingo Lunes Martes Miércoles Jueves Viernes Sábado'.split(' ');
const fecha=f=>{const[a,m,d]=f.split('-').map(Number);return `${DIA[new Date(a,m-1,d).getDay()]} ${d} de ${MES[m-1]}`};
const semestre=s=>s.fecha<'2026-08'?'2026-1':'2026-2';let sem='2026-2';

const n=s=>D.indexOf(s)%4+1,rom=k=>['i','ii','iii','iv','v','vi','vii','viii','ix','x','xi','xii','xiii','xiv','xv'][k]+'.';
const may=t=>t.toUpperCase().replace(/CNNS/g,'CNNs').replace(/GANS/g,'GANs').replace(/LLMS/g,'LLMs');
const tt=(lin,max=400)=>`<span class="tt" data-max="${max}" aria-hidden="true">${lin.split('|').map(l=>`<i class="${l[0]}">${/[gE]/i.test(l[0])||l[0]=='e'?may(l.slice(2).split('~')[0]):l.slice(2).split('~')[0]}${l.includes('~')?`<em>${l.split('~')[1]}</em>`:''}</i>`).join('')}</span>`;
const losa=s=>`<span class="losa v${n(s)}" style="background-image:url(${I['losa'+n(s)]})">${tt(T[s.id],130)}</span>`;
const polvo='<div class="polvo"></div>';
function inicio(){return `
<div class="papel inicio">${polvo}<section class="portada">
<div class="centro"><h1 class="titulo" aria-label="AtarraIA">${L.titulo}</h1><p class="lema sube d2">Semillero de redes neuronales</p><div class="pescador sube d3" aria-hidden="true">${L.pescador}</div></div></section>
<section class="lam" id="acerca">
<div class="esquinas tres rot"><span>Redes neuronales</span><span>Deep learning</span><span>Inteligencia artificial</span></div>
<div class="dos"><h2 aria-label="Acerca de: un punto de encuentro">${tt('g:Un punto|c:de encuentro',430)}</h2><div class="grande"><p>El semillero es un punto de encuentro para las personas interesadas en las redes neuronales, el deep learning y la inteligencia artificial. Tiene un enfoque teórico-práctico, y todas las semanas nos reunimos a aprender.</p><p class="firma">Lo organizan principalmente estudiantes de Ciencias de la Computación, Matemáticas e Ingeniería de Sistemas</p></div></div>
<div class="esquinas rot" style="margin-top:clamp(40px,6vw,90px);justify-content:flex-end"><span>Universidad Nacional de Colombia, Sede Medellín</span></div></section>
<section class="invita" id="inscripcion"><h2 class="rot" style="font-weight:600">Inscripción</h2><div aria-label="Todos están invitados"><p class="e" style="margin-top:20px">Todos están</p><div class="capas" aria-hidden="true">${tt('g:Invitados',900)}<div class="sobre">${tt('n:invitados',900)}</div></div><p class="e">a aprender</p></div>
<p class="t">No se necesita ningún prerrequisito para asistir, solo ganas de aprender.</p><a class="boton tinta" href="https://chat.whatsapp.com/" target="_blank" rel="noopener">Entrar al grupo de WhatsApp</a></section></div>`}
const corta=f=>fecha(f).replace(/^\S+ /,'').replace(' de ',' ');
function programacion(){return `<main class="papel prog espacio">${polvo}
<h1 class="cab" aria-label="Programación: Lenguaje y LLMs">${tt('E:Programación|c:Lenguaje y LLMs',190)}</h1>
<ol class="lista">${D.filter(s=>semestre(s)=='2026-2').reverse().map((s,k)=>`<li><a href="#sesion-${s.id}"><span class="num">${rom(k)}</span><span class="rot oro">${corta(s.fecha)}</span><b>${s.titulo}</b></a></li>`).join('')}</ol></main>`}
// un espacio por proyecto. Sin descripción todavía: texto en null
const PROYECTOS={
'proyecto-rag':{nombre:'RAG',titulo:'g:RAG',texto:'¿Alguna vez has tenido una duda administrativa en la U y no has sabido cómo resolverla? Estamos diseñando un sistema que tiene el contexto de todas las cosas de la universidad que son de interés para la comunidad, y al cual le puedes hacer preguntas, como a un chatbot.',equipo:'Ramon Colmenares, Gustavo Andrés Bermeo, Nicolas Meza, Thomas Martinez, David Duque y Kelineth Fuentes',enlace:'https://atarraia.github.io/RAG/'},
'proyecto-electroencefalografo':{nombre:'Electroencefalógrafo',titulo:'g:Electroencefalógrafo',texto:null},
'proyecto-divulgacion':{nombre:'Divulgación',titulo:'g:Divulgación',texto:null},
'proyecto-senas':{nombre:'Señas',titulo:'g:Señas',texto:null}};
function proyecto(id){const p=PROYECTOS[id];return `<main class="papel espacio proy">${polvo}
<div class="lona"><h1 aria-label="${p.nombre}">${tt(p.titulo,560)}</h1></div>
<div class="pie-proy${p.texto?'':' corto'}"><div class="grande"><p>${p.texto||'Muy pronto contaremos aquí de qué trata este proyecto.'}</p>${p.equipo?`<p class="firma">${p.equipo}</p>`:''}<p class="accion">${p.enlace?`<a class="boton" href="${p.enlace}" target="_blank" rel="noopener">Conocer el proyecto</a>`:'<a class="boton" href="#participar">¿Cómo participar?</a>'}</p></div></div></main>`}
function participar(){return `<main class="papel espacio proy">${polvo}
<div class="lona"><h1 aria-label="¿Cómo participar?">${tt('g:¿Cómo|c:participar?',430)}</h1></div>
<div class="contacto"><p class="grande">No se necesita ningún prerrequisito para asistir, solo ganas de aprender.</p>
<ul class="datos"><li><span class="rot oro">Sesiones</span><b>Todos los lunes, 10:00AM</b><i>A partir del próximo semestre</i></li>
<li><span class="rot oro">Lugar</span><b>Universidad Nacional de Colombia</b><i>Sede Medellín</i></li>
<li><a href="https://chat.whatsapp.com/" target="_blank" rel="noopener"><span class="rot oro">WhatsApp</span><b>Grupo del semillero</b><i>Entrar</i></a></li>
<li><a href="https://www.instagram.com/atarraia_unmed/" target="_blank" rel="noopener"><span class="rot oro">Instagram</span><b>@atarraia_unmed</b><i>Abrir</i></a></li></ul></div></main>`}
function rejilla(){return D.filter(s=>semestre(s)==sem).map(s=>`<a class="tarjeta" href="#sesion-${s.id}" data-id="${s.id}"><div class="marco">${s.canvas.length?`<img loading="lazy" decoding="async" src="${I[s.canvas[0]]}" alt="">`:losa(s)}</div><time class="sob" datetime="${s.fecha}">${fecha(s.fecha)}</time><h3 class="sob">${s.titulo}</h3></a>`).join('')}
function sesiones(){return `<div class="papel ses">${polvo}
<main style="padding:clamp(34px,4vw,60px) var(--m) var(--aire)"><header class="enc"><h1 aria-label="Sesiones">${window.ENCABEZADO}</h1><div class="fila"><i class="raya"></i><div class="cerebro">${L.cerebro}</div><p>Todas las semanas nos reunimos a aprender sobre deep learning. Aquí puedes explorar reuniones pasadas.</p></div></header>
<section class="prox"><div class="prox-t"><h2>Próxima sesión</h2><div class="cita"><p class="hora">10:00AM</p><p class="dia">Todos los<br>lunes</p><p class="lugar">A partir del<br>próximo semestre</p></div><p class="texto">Terminamos el semestre de lenguaje y LLMs: de los tokens y los <span style="white-space:nowrap">n-gramas</span> a los embeddings, la atención y los transformers. No se necesita ningún prerrequisito, ni haber asistido antes.</p></div><img decoding="async" src="${I.vf0btx}" alt="Volveremos muy pronto, todos los lunes a partir del próximo semestre"></section>
<div class="anteriores"><h2 class="sob">Sesiones anteriores</h2><div class="sem" role="group" aria-label="Semestre">${['2026-2','2026-1'].map(x=>`<button data-sem="${x}" aria-pressed="${x==sem}">${x}</button>`).join('')}</div></div><div class="rejilla" id="sesiones-lista">${rejilla()}</div></main></div>`}
function detalle(id){const s=D.find(x=>x.id==id);if(!s)return sesiones();const k=D.indexOf(s),sig=D[k-1],ant=D[k+1],c=s.canvas;
const play='<svg viewBox="0 0 54 38" aria-hidden="true"><rect x="1.5" y="1.5" width="51" height="35" rx="9" fill="#030f2ccc" stroke="#fdc224" stroke-width="2"/><path d="M22 11.5v15l13-7.5z" fill="#fdc224"/></svg>';
const video=s.youtube?`<a class="video hay" style="background-image:linear-gradient(#030f2c66,#030f2c66),url(${I['losa'+[4,1,2,1][n(s)-1]]})" href="https://www.youtube.com/watch?v=${s.youtube}" target="_blank" rel="noopener">${play}<span class="boton">Ver en YouTube</span></a>`:`<div class="video"><div>${play}<p>Aquí va el video de YouTube de esta sesión.</p></div></div>`;
const texto=`<div>${s.hora?`<p class="hora">${s.hora}</p>`:''}${s.lugar?`<p class="rot oro">${s.lugar}</p>`:''}<div class="cuerpo grande"${s.hora?'':' style="margin-top:0"'}><p>${s.desc||'Descripción por agregar.'}</p>${s.expo?`<p class="firma">${s.expo.replace(/, ([^,]*)$/,' y $1')}</p>`:''}</div></div>`;
return `<div class="papel">${polvo}
<main style="padding:0 var(--m) var(--aire)"><a class="volver rot oro" href="#sesiones">Todas las sesiones</a><article>
${c.length?`<div class="ficha"><div><button class="afiche" aria-label="Ampliar el afiche"><img id="af" src="${I[c[0]]}" alt="Afiche de la sesión ${s.titulo}"></button>${c.length>1?`<div class="tira">${c.map((x,i)=>`<button data-af="${x}" aria-pressed="${!i}" aria-label="Lámina ${i+1}"><img src="${I[x]}" alt=""></button>`).join('')}</div>`:''}</div><div class="lado"><div class="esquinas rot"><span>${s.tipo}</span>${s.seccion!=s.tipo&&s.seccion!=s.tipo+'s'?`<span>${s.seccion}</span>`:''}<span>${fecha(s.fecha)}</span></div>
<div class="lona"><h1 aria-label="${s.titulo}">${tt(T[s.id],innerWidth<900?400:360)}</h1></div>${texto}</div></div>`:`<div class="esquinas rot"><span>${s.tipo}</span>${s.seccion!=s.tipo&&s.seccion!=s.tipo+'s'?`<span>${s.seccion}</span>`:''}<span>${fecha(s.fecha)}</span></div>
<div class="lona"><h1 aria-label="${s.titulo}">${tt(T[s.id],innerWidth<900?400:360)}</h1></div><div class="ficha sola"><div></div>${texto}</div>`}
<div class="medios ${s.html?'':'uno'}"><section><h2 class="gotica">Grabación</h2>${video}</section>${s.html?`<section><h2 class="gotica">Presentación</h2><a class="pres" href="${s.html}" target="_blank" rel="noopener"><img src="${I['p-'+s.prev]}" alt=""><span class="boton">Abrir la presentación</span></a></section>`:''}</div></article>
<div class="vecinas">${ant?`<a href="#sesion-${ant.id}"><span class="rot">Sesión anterior</span><b>${may(ant.titulo)}</b></a>`:''}${sig?`<a class="der" href="#sesion-${sig.id}"><span class="rot">Sesión siguiente</span><b>${may(sig.titulo)}</b></a>`:''}</div></main></div>`}
// lleva cada título al ancho de su caja, como en las láminas
function ajusta(){const lema=$('.lema'),tit=$('.titulo');if(lema){const w=tit.clientWidth*1.012,n=lema.textContent.length-1;lema.style.fontSize=w*.037+'px';lema.style.letterSpacing='0';lema.style.width='max-content';const e=(w-lema.offsetWidth)/n;lema.style.letterSpacing=e+'px';lema.style.marginRight=-e+'px'}document.querySelectorAll('.tt').forEach(t=>{const w=t.parentElement.clientWidth-(t.closest('.losa')?parseFloat(getComputedStyle(t.parentElement).paddingLeft)*2:0);t.style.fontSize='100px';const a=Math.max(...[...t.children].map(e=>e.offsetWidth-(/^e\b/i.test(e.className)?parseFloat(getComputedStyle(e).letterSpacing):0)));t.style.fontSize=Math.min(+t.dataset.max,100*w*(t.closest('.sobre')?.84:t.closest('.losa')?1:t.closest('.lado')?.9:t.closest('.lona')?.92:.95)/a)+'px';if(t.closest('.lona')){const h=t.offsetHeight/(innerHeight*(t.closest('.lado')?.42:t.closest('.proy')?.36:.56));if(h>1)t.style.fontSize=parseFloat(t.style.fontSize)/h+'px'}})}
let an=innerWidth;addEventListener('resize',()=>{if(innerWidth!=an){an=innerWidth;ajusta()}});Promise.allSettled(['League Gothic','Manufacturing Consent','Pinyon Script'].map(f=>document.fonts.load('40px "'+f+'"'))).then(ajusta);
// El logo de la portada se vuelve el de la barra: cada letra interpola sus curvas de Bézier con el avance t del scroll
const H=$('#barra'),V=$('#vivo'),trazos=window.METAMORFOSIS.map(([c])=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('class',c);V.append(p);return p});
const enlaces=[...H.querySelectorAll('nav>*')],rotulo=a=>a.firstElementChild?.matches('.abre')?a.firstElementChild:a,suave=x=>(x=Math.max(0,Math.min(1,x)))*x*(3-2*x),mezcla=(a,b,t)=>a+(b-a)*t;
let t=null,cajas=null,cuadro=0,antes=0;
function mide(){enlaces.forEach(a=>a.style.transform='');const m=$('.marca',H).getBoundingClientRect(),g=$('.titulo'),q=g&&g.getBoundingClientRect(),W=document.documentElement.clientWidth,ancha=W>900;
 // sitio de cada enlace en la portada: los cuatro en fila y centrados; se separan en dos grupos cuando sube el logo
 const r=enlaces.map(a=>a.getBoundingClientRect()),sep=Math.min(40,W*.028);let x=(W-r.reduce((s,q)=>s+q.width,sep*3))/2;const dx=r.map(q=>{const d=ancha?x-q.left:0;x+=q.width+sep;return d})
 cajas={m:{x:m.left,y:m.top,k:m.width/142.1},g:g?{x:q.left,y:q.top+scrollY,k:q.width/204.24}:cajas&&cajas.g||{x:W*.27,y:innerHeight*.25,k:W*.46/204.24},dx,dy:ancha?Math.min(48,innerHeight*.045):0}}
// tachón de marcador sobre la sección activa; cada enlace rota entre los suyos y cada vez se vuelve a trazar
const TACHO={acerca:[5,0,9],sesiones:[7,4],programacion:[1,2],proyectos:[8,6,3]},vez={};let activa=null;
enlaces.map(rotulo).forEach(a=>a.innerHTML=`<span>${a.textContent}</span>`);
function tacha(){let q=vista=='inicio'?'':vista.replace(/^sesion-.*/,'sesiones').replace(/^(proyecto-.*|participar)$/,'proyectos');if(!q){const e=document.getElementById('acerca');if(e&&e.getBoundingClientRect().top<innerHeight*.42)q='acerca'}
 if(q===activa)return;activa=q;enlaces.map(rotulo).forEach(a=>{const id=a.dataset.id||a.hash.slice(1),si=id==q,v=$('svg',a);if(si){a.setAttribute('aria-current',vista=='inicio'?'true':'page');const L=TACHO[id],k=vez[id]=(vez[id]??-1)+1,z=window.TACHONES[L[k%L.length]];if(v)v.remove();
  a.insertAdjacentHTML('beforeend',`<svg class="tachon" viewBox="${z.vb.join(' ')}" preserveAspectRatio="none" aria-hidden="true" style="height:${Math.min(2.5,1.3+z.vb[3]/z.vb[2]*2).toFixed(2)}em"><mask id="tm-${id}-${k}" maskUnits="userSpaceOnUse" x="${z.vb[0]-60}" y="${z.vb[1]-60}" width="${z.vb[2]+120}" height="${z.vb[3]+120}"><path class="guia g0" pathLength="1" d="${z.g}" style="stroke-width:${z.a}"/></mask><path mask="url(#tm-${id}-${k})" d="${z.d}"/></svg>`)}
  else{a.removeAttribute('aria-current');if(v){v.classList.add('sale');setTimeout(()=>v.remove(),260)}}})}
const meta=()=>vista=='inicio'?Math.min(1,Math.max(0,scrollY/(innerHeight*.58))):1;
function pinta(){const{m,g,dx,dy}=cajas,e=t*t*(3-2*t)*.55+t*.45,f=suave((t-.12)/.88),kx=mezcla(g.k*204.24,m.k*142.1,e),X=mezcla(g.x+g.k*102.12,m.x+m.k*71.05,e),Y=mezcla(g.y,m.y,e),alto=mezcla(g.k*63.5,m.k*12.4,e);
 window.METAMORFOSIS.forEach(([,a,b],i)=>{let d='';a.forEach((s,j)=>{const z=b[j];for(let n=0;n<s.length;n+=2){const u=mezcla(s[n]/204.24,z[n]/142.1,f)-.5,v=mezcla(s[n+1]/63.5,z[n+1]/12.4,f);d+=(n==0?'M':n%6==2?'C':' ')+(X+u*kx).toFixed(2)+' '+(Y+v*alto).toFixed(2)}d+='Z'});trazos[i].setAttribute('d',d)});
 const u=suave(t/.62);enlaces.forEach((a,i)=>a.style.transform=`translate(${(dx[i]*(1-u)).toFixed(2)}px,${(dy*(1-u)).toFixed(2)}px)`);
 H.style.setProperty('--fondo',vista=='inicio'?suave((t-.72)/.28):suave(scrollY/90));H.classList.toggle('lista-ya',t>.9);
 const l=$('.lema'),p=$('.pescador');if(l){l.style.opacity=1-suave(t/.15);p.style.opacity=1-suave((t-.15)/.5)}}
function anda(ahora){const dt=Math.min(.05,(ahora-antes)/1000||.016);antes=ahora;const q=meta();t=t+(q-t)*(1-Math.exp(-dt*11));if(Math.abs(q-t)<.0004)t=q;pinta();cuadro=t==q?0:requestAnimationFrame(anda)}
function mueve(){if(!cuadro){antes=performance.now();cuadro=requestAnimationFrame(anda)}}
// al terminar de dibujarse, el trazo queda sin máscara
addEventListener('animationend',e=>{if(e.animationName=='traza-guia')document.querySelectorAll(`[mask="url(#${e.target.closest('mask').id})"]`).forEach(g=>g.removeAttribute('mask'))});
addEventListener('scroll',()=>{mueve();tacha()},{passive:true});addEventListener('resize',()=>{mide();mueve()});document.fonts.ready.then(()=>{mide();mueve()});
const ESPACIOS={inicio,sesiones,programacion,participar};for(const id in PROYECTOS)ESPACIOS[id]=()=>proyecto(id);let vista='',ruta='';
// aparición de los elementos al entrar en pantalla, escalonada por columna
// parte un párrafo en renglones para que cada uno suba desde su propia línea; al terminar vuelve a quedar como estaba
function renglones(p){if(!p.matches('.grande>p,.fila>p,.prox .texto')||p.querySelector('a'))return;const html=p.innerHTML,u=[];
 [...p.childNodes].forEach(n=>{if(n.nodeType==1)return u.push(n);const f=document.createDocumentFragment();n.data.split(/(\s+)/).forEach(w=>{if(!w.trim())return f.append(w);const s=document.createElement('span');s.textContent=w;u.push(s);f.append(s)});n.replaceWith(f)});
 const L=[];let y=null;u.forEach(e=>{const q=e.getBoundingClientRect(),c=q.top+q.height/2;if(y===null||Math.abs(c-y)>q.height*.5){L.push([]);y=c}L[L.length-1].push(e.textContent)});
 p.classList.add('partido');p.replaceChildren(...L.flatMap((l,i)=>{const s=document.createElement('span');s.className='ren';s.style.animationDelay=`calc(var(--d,0s) + ${(i*.075).toFixed(3)}s)`;s.textContent=l.join(' ');return i?[' ',s]:[s]}));
 setTimeout(()=>{p.innerHTML=html;p.classList.remove('partido')},2000+L.length*75)}
const ojo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){ojo.unobserve(e.target);if(e.target.matches('.tt'))for(const i of e.target.children)i.classList.add('ve');else{renglones(e.target);e.target.classList.add('ve')}}}),{rootMargin:'99999px 0px -7% 0px'});
function revela(ya){const cols=innerWidth>1100?4:innerWidth>700?3:2;
 document.querySelectorAll('.tarjeta,.lona .tt>i,.dos .tt>i,.prog .tt>i,.dos>.grande>*,.pie-proy>.grande>*,.contacto>.grande,.datos li,.enc .cerebro,.enc .fila>p,.prox h2,.cita,.prox .texto,.prox>img,.anteriores,.lista li,.ficha:not(.sola)>*:not(.lado),.lado>.esquinas,.ficha .hora,.ficha .rot.oro,.ficha .cuerpo>p,article>.esquinas,.medios section>*,.vecinas,.esquinas.tres,.invita>*').forEach(e=>{if(e.classList.contains('rv'))return;
  const q=[...e.parentElement.children].indexOf(e);e.style.setProperty('--d',(e.matches('.tarjeta')?q%cols*.08:e.matches('.lista li')?Math.min(q,9)*.045:Math.min(q,4)*.1)+'s');e.classList.add('rv');
  if(ya&&e.getBoundingClientRect().top<innerHeight)e.classList.add('ve','ya');else ojo.observe(e.matches('.tt>i')?e.parentElement:e)})}
// desplazamiento con inercia (Lenis, licencia MIT)
const lenis=new Lenis({respectReducedMotion:false,lerp:.07,wheelMultiplier:.9,autoRaf:true}),a_y=y=>{if(lenis){lenis.resize();lenis.scrollTo(y,{immediate:true,force:true})}scrollTo({top:y,behavior:'instant'})};
// si la columna del título cambia de ancho (por ejemplo, al cargar el afiche), el título se vuelve a medir
let anl=0;const cajon=new ResizeObserver(([e])=>{const w=Math.round(e.contentRect.width);if(w!=anl){anl=w;ajusta()}});
// lista de Proyectos: se abre al pasar el cursor, al tocar o con el teclado
const menu=$('.menu',H),abre=$('.abre',menu),hoja=$('.hoja',menu);let cierre=0;
const despliega=si=>{clearTimeout(cierre);menu.classList.toggle('abierto',si);H.classList.toggle('con-hoja',si);abre.setAttribute('aria-expanded',si)};
menu.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse')despliega(true)});
menu.addEventListener('pointerleave',e=>{if(e.pointerType=='mouse')cierre=setTimeout(despliega,220,false)});
abre.addEventListener('click',e=>despliega(e.pointerType=='mouse'||!menu.classList.contains('abierto')));
addEventListener('pointerdown',e=>{if(!menu.contains(e.target))despliega(false)});
menu.addEventListener('focusout',e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget))despliega(false)});
addEventListener('keydown',e=>{if(e.key=='Escape'&&menu.classList.contains('abierto')){despliega(false);abre.focus()}});
hoja.addEventListener('click',()=>despliega(false));
const sitio={};
function monta(h,a,b,v,atras){const cambia=v!=vista;
 if(cambia){const s=D.find(x=>x.id==b);if(s)sem=semestre(s);app.innerHTML=a=='sesion'?detalle(b):ESPACIOS[v]();vista=v;ajusta();cajon.disconnect();anl=0;const la=$('.lado');la&&cajon.observe(la);mide();if(t===null){t=meta();pinta()}document.title=(s?s.titulo+' · ':{sesiones:'Sesiones · ',programacion:'Programación · ',participar:'¿Cómo participar? · '}[v]||(PROYECTOS[v]?PROYECTOS[v].nombre+' · ':''))+'AtarraIA'}
 const e=v=='inicio'&&a!='inicio'&&document.getElementById(a);
 if(cambia)a_y(e?e.getBoundingClientRect().top+scrollY:atras&&sitio[v]||0);else if(lenis)lenis.scrollTo(e||0,{duration:1.3});else scrollTo({top:e?e.offsetTop:0,behavior:'instant'});
 if(cambia)revela(atras);mueve();tacha();hoja.querySelectorAll('a').forEach(x=>x.hash=='#'+v?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'))}
const afiche=id=>vista=='sesiones'?$(`.tarjeta[data-id="${id}"] .marco`):$('.ficha .afiche');
function ir(h,atras){h=(h||'').replace(/^#/,'')||'inicio';const[,a,b]=h.match(/^(sesion)-(.+)$/)||[,h],v=a=='sesion'?h:ESPACIOS[a]?a:'inicio',de=vista;
 if(!de||v==de||!document.startViewTransition){if(de)sitio[de]=scrollY;return monta(h,a,b,v,atras)}
 sitio[de]=scrollY;
 // entre la cuadrícula y una sesión, el afiche viaja de un sitio al otro
 const id=de=='sesiones'&&b||v=='sesiones'&&de.startsWith('sesion-')&&de.slice(7),uno=id&&afiche(id);if(uno)uno.style.viewTransitionName='afiche';
 let dos;const vt=document.startViewTransition(async()=>{monta(h,a,b,v,atras);const im=$('#af');if(im){await Promise.race([im.decode().catch(()=>{}),new Promise(r=>setTimeout(r,400))]);ajusta()}dos=uno&&afiche(id);if(dos){dos.closest('.rv')?.classList.add('ve','ya');dos.style.viewTransitionName='afiche'}});
 vt.finished.finally(()=>{if(dos)dos.style.viewTransitionName=''});vt.ready.catch(()=>{})}
let clic=false;
addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]'),q=e.target.closest('[data-sem]'),f=e.target.closest('[data-af]'),z=e.target.closest('button.afiche'),dl=$('dialog');
 if(a){e.preventDefault();const h=a.getAttribute('href');if(location.hash==h)ir(h);else{clic=true;location.hash=h}}
 else if(q){sem=q.dataset.sem;document.querySelectorAll('[data-sem]').forEach(b=>b.setAttribute('aria-pressed',b==q));$('#sesiones-lista').innerHTML=rejilla();ajusta();revela();lenis&&lenis.resize()}
 else if(f){$('#af').src=I[f.dataset.af];document.querySelectorAll('[data-af]').forEach(b=>b.setAttribute('aria-pressed',b==f))}
 else if(z){dl.innerHTML=`<img src="${$('#af').src}" alt="Afiche ampliado">`;dl.showModal();lenis&&lenis.stop()}else if(e.target.closest('dialog'))dl.close()});$('dialog').addEventListener('close',()=>lenis&&lenis.start());
history.scrollRestoration='manual';addEventListener('hashchange',()=>{const atras=!clic;clic=false;ir(location.hash,atras)});ir(location.hash);

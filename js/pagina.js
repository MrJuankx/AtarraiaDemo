const D=window.DATOS,L=window.LOGOS,I=window.IMGS,T=window.TITULOS,$=(s,e=document)=>e.querySelector(s),app=$('#app');
// idioma: el contenido se escribe en español y, en inglés, cada texto se cambia por su traducción (EN, en js/ingles.js)
let ingles=(()=>{const q=new URLSearchParams(location.search).get('lang');if(q=='en'||q=='es')return q=='en';try{return localStorage.getItem('atarraia-idioma')=='en'}catch{return false}})();
const EN=window.EN,tr=x=>ingles&&EN[x]||x,dib=k=>ingles&&window.TITULOS_EN[k]||window[k];
const MESES=['January','February','March','April','May','June','July','August','September','October','November','December'],DIAS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function traduce(x){const k=x.replace(/\s+/g,' ');if(EN[k]!=null)return EN[k];let m;
 if(m=k.match(/^(?:([A-ZÁÉ][a-zé\u00e1]+) )?(\d+) de ([a-z]+)$/)){const i=MES.indexOf(m[3]);if(i>=0)return (m[1]?DIAS[DIA.indexOf(m[1])]+', ':'')+MESES[i]+' '+m[2]}
 if(m=k.match(/^Lámina (\d+)$/))return 'Slide '+m[1];if(m=k.match(/^Afiche de la sesión (.+)$/))return 'Poster for the session '+(EN[m[1]]||m[1]);return x}
// traduce los textos y las etiquetas de un trozo de HTML
const P=h=>ingles?h.replace(/(>|(?:aria-label|alt|title)=")(\s*)([^<>"\s](?:[^<>"]*[^<>"\s])?)/g,(m,a,e,x)=>a+e+traduce(x)):h;
const MES='enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' '),DIA='Domingo Lunes Martes Miércoles Jueves Viernes Sábado'.split(' ');
const fecha=f=>{const[a,m,d]=f.split('-').map(Number);return `${DIA[new Date(a,m-1,d).getDay()]} ${d} de ${MES[m-1]}`};
const semestre=s=>s.fecha<'2026-08'?'2026-1':'2026-2';let sem='2026-2';

const n=s=>D.indexOf(s)%4+1,rom=k=>['i','ii','iii','iv','v','vi','vii','viii','ix','x','xi','xii','xiii','xiv','xv'][k]+'.';
const may=t=>t.toUpperCase().replace(/CNNS/g,'CNNs').replace(/GANS/g,'GANs').replace(/LLMS/g,'LLMs');
const tt=(lin,max=400)=>`<span class="tt" data-max="${max}" aria-hidden="true">${tr(lin).split('|').map(l=>`<i class="${l[0]}">${/[gE]/i.test(l[0])||l[0]=='e'?may(l.slice(2).split('~')[0]):l.slice(2).split('~')[0]}${l.includes('~')?`<em>${l.split('~')[1]}</em>`:''}</i>`).join('')}</span>`;
const losa=s=>`<span class="losa v${n(s)}" style="background-image:url(${I['losa'+n(s)]})">${tt(T[s.id],230)}</span>`;
const polvo='<div class="polvo"></div>';
function inicio(){return `
<div class="papel inicio">${polvo}<section class="portada">
<div class="centro"><h1 class="titulo" aria-label="AtarraIA">${L.titulo}</h1><p class="lema sube d2">Semillero de redes neuronales</p><div class="pescador sube d3" aria-hidden="true">${L.pescador}</div></div></section>
<section class="carrete" id="acerca" aria-label="Acerca de"><div class="escena"><div class="cielo"></div><div class="pista">
<article class="lamina"><div class="lienzo l1"><img class="flores" src="${I.flores}" alt="" decoding="async"><h2 aria-label="¿Quiénes somos?">${dib('LAMINAS').quienes}</h2><div class="tx"><p class="t">El semillero es un punto de encuentro para las personas interesadas en las redes neuronales, el deep learning, y la inteligencia artificial. Es el esfuerzo de algunos estudiantes de los pregrados de Ciencias de la Computación, Matemáticas e Ingeniería de Sistemas para comprender la gran tecnología que hoy rige nuestro mundo: La inteligencia artificial.</p><p class="t mas">Conoce más en <a href="https://www.instagram.com/reel/DYV-DPmsRu2/" target="_blank" rel="noopener">nuestro Instagram</a></p></div></div></article>
<article class="lamina"><div class="lienzo l2"><canvas class="red" aria-hidden="true"></canvas><h2 aria-label="¿Qué hacemos?">${dib('LAMINAS').hacemos}</h2><p class="t">A través de sesiones teóricas semanales, proyectos estudiantiles, charlas, productos de divulgación, buscamos explorar a fondo la inteligencia artificial, tanto desde la técnica como desde lo social; explorando lo que significa vivir en un mundo donde las máquinas hablan.</p></div></article>
<article class="lamina"><div class="lienzo l3"><div class="dentro"><h2>De todos, para todos</h2><div class="izq"><p class="t">Este es un espacio para todo el público, y todo el público puede enriquecer este espacio.</p><p class="t">Si aún no conoces de redes neuronales, este es el lugar para aprender.</p><p class="t">Si ya sabes al respecto, aquí puedes poner tus conocimientos a correr.</p></div><div class="der"><h3>Requisitos mínimos:</h3><p class="t">Ganas de aprender.</p><h3>Requisitos Recomendados:</h3><p class="t">Álgebra lineal y cálculo diferencial</p></div></div></div></article>
<article class="lamina"><div class="lienzo l4"><div class="foto"><span>foto</span></div><h2>Quienes lo hacen posible</h2></div></article>
</div><div class="paso" role="group" aria-label="Láminas">${['¿Quiénes somos?','¿Qué hacemos?','De todos, para todos','Quienes lo hacen posible'].map((x,i)=>`<button type="button" data-lam="${i}" aria-label="${x}"></button>`).join('')}</div></div></section>
<section class="invita" id="inscripcion"><h2 aria-label="Y tú... ¿qué harás en la era de las máquinas que hablan?"><span class="e" aria-hidden="true">Y tú...</span><span class="e" aria-hidden="true">¿qué harás en la era de las</span>${(ingles?innerWidth>700?['Machines that talk?']:['Machines','that talk?']:innerWidth>700?['Máquinas que hablan?']:['Máquinas','que hablan?']).map(x=>`<span class="capas" aria-hidden="true"><span class="tt" data-max="900"><i class="g">${x.split(' ').map(q=>`<span class="par">${may(q)}<b>${q.toLowerCase()}</b></span>`).join(' ')}</i></span></span>`).join('')}</h2>
<p class="t">Yo haré lo posible por entenderlas. Por eso me <span class="junto">uno a <span class="placa" role="img" aria-label="AtarraIA">${window.LOGOS.marca}</span></span></p><div class="barca" aria-hidden="true">${negro(L.pescador)}</div><div class="redes">${[['Canal de YouTube',...red('YouTube')],['Instagram',...red('Instagram')],['Grupo de WhatsApp','https://chat.whatsapp.com/Dd8RnPsMGdg22x3H3s6vIa',WHATSAPP]].map(([x,u,d])=>`<a class="boton tinta" href="${u}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${x}</a>`).join('')}</div></section></div>`}
const corta=f=>fecha(f).replace(/^\S+ /,'').replace(' de ',' ');
// [número, tema, fecha, tipo, expositor, página de la sesión]. Sin tipo: festivo
const CALENDARIO=[
[1,'Tenemos que hablar: Seminario de Lenguaje y LLMs','7 de septiembre','Teórica','Joan Salazar','tenemos-que-hablar'],
[2,'Tokenización','14 de septiembre','Teórica','Joan Salazar','tokenizacion'],
[3,'Información, entropía y lenguaje','21 de septiembre','Teórica','Juan Camilo Castaño','informacion-entropia-lenguaje'],
[4,'N-gramas','28 de septiembre','Teórica','Santiago Salcedo, Juan Camilo Castaño','n-gramas'],
[5,'El futuro de las matemáticas','5 de octubre','Conversatorio','David Blázquez Sanz, Camilo Arias Abad, Óscar Iván Agudelo','futuro-de-las-matematicas'],
['','Festivo','12 de octubre'],
[7,'Embeddings','26 de octubre','Teórica','Joan Salazar','embeddings'],
[8,'Festivo','2 de noviembre'],
[9,'Redes neuronales','9 de noviembre','Teórica','Joan Salazar','redes-neuronales'],
[10,'Festivo','16 de noviembre'],
[11,'Embeddings II','23 de noviembre','Teórica','Juan Camilo Castaño, Andrés Felipe García','embeddings-geometria'],
[12,'Transformers y atención I','30 de noviembre','Teórica','Santiago Salcedo','atencion-1'],
[13,'Transformers y atención II','7 de diciembre','Teórica','Joan Salazar','atencion-2'],
[14,'Transformers y atención III','14 de diciembre','Teórica','Por definir']];
function cronograma(){const fuera=(u,x)=>`<a href="${u}" target="_blank" rel="noopener">${x}</a>`;return `<div class="papel ses">${polvo}
<main style="padding:clamp(34px,4vw,60px) var(--m) var(--aire)"><div class="enc crono"><h1 aria-label="Cronograma">${dib('CRONOGRAMA')}</h1><div class="fila"><i class="raya"></i><div class="cerebro">${L.cerebro}</div><i class="raya"></i></div>
<h2 class="semestre">2027-1</h2>
<p class="intro">El objetivo de este semestre es entender a profundidad cómo modelar el lenguaje de manera matemática y computacional. En específico, nos enfocaremos en modelos conocidos como LLMs (Grandes Modelos de Lenguaje), los cuales son modelos de lenguaje modernos que se apoyan sobre el paradigma del Deep Learning. No se necesita ningún prerrequisito para asistir, ni tampoco haber asistido el semestre anterior. ${fuera('https://web.stanford.edu/~jurafsky/slp3/','Clic aquí para acceder al texto guía de este semestre')}.</p>
<p class="intro">Las sesiones serán</p><div class="cita"><p class="hora">10:00AM</p><p class="dia">Todos los<br>lunes</p><p class="lugar">Aula 43-110, Universidad Nacional <br>de Colombia, Campus el Volador</p></div>
<p class="intro">El cronograma es tentativo y podrá estar sujeto a cambios según lo consideremos necesario. También puedes consultarlo en la ${fuera('https://docs.google.com/spreadsheets/d/1eosmXTDAsBMHL3bpT-_GoqDiT-bLCEr47ngbs_K0CyA/edit?usp=sharing#gid=333864661','hoja de cálculo del cronograma')}.</p>
<table class="tabla"><thead><tr><th>Sesión</th><th>Fecha</th><th>Tipo</th><th>Expositor</th></tr></thead><tbody>${CALENDARIO.map(([n,tema,f,tipo,ex,id])=>`<tr${tipo?'':' class="festivo"'}><td class="tema"><span class="n">${n}</span>${id?`<a href="#sesion-${id}">${tema}</a>`:`<span>${tema}</span>`}</td><td class="cuando">${f}</td><td class="tipo">${tipo||'—'}</td><td class="quien">${ex||'—'}</td></tr>`).join('')}</tbody></table></div></main></div>`}
// un espacio por proyecto. Sin descripción todavía: texto en null
const PROYECTOS={
'proyecto-rag':{nombre:'RAG',titulo:'g:RAG',texto:['¿Alguna vez has tenido una duda administrativa en la U y no has sabido cómo resolverla? ¿Preguntas por los grupos de WhatsApp y nadie te responde? ¿Buscas la información en las páginas de la U y no la encuentras?','En el semillero estamos diseñando una solución a estos problemas: un RAG, un sistema que tiene el contexto de todas las cosas de la universidad que son de interés para la comunidad, y al cual le puedes hacer preguntas, como a un chatbot. A continuación encuentras a los miembros del semillero que están trabajando en este proyecto:'],
 // nombre, carrera y foto (sin foto van las iniciales)
 equipo:[['Ramon Colmenares','Ciencias de la Computación'],['Gustavo Andrés Bermeo Murcia','Ingeniería de Control','gustavo'],['Nicolas Meza Ortega','Ingeniería de Sistemas'],['Thomas Martinez Velasquez','Ciencias de la Computación','thomas'],['David Duque Díaz','Ingeniería de Sistemas','david'],['Kelineth Fuentes Agualimpia','Ciencias de la Computación','kelineth']]},
'proyecto-electroencefalografo':{nombre:'Electroencefalógrafo',titulo:'g:Electroencefalógrafo',texto:null},
'proyecto-divulgacion':{nombre:'Divulgación',titulo:'g:Divulgación',texto:null},
'proyecto-senas':{nombre:'Señas',titulo:'g:Señas',texto:null}};
function proyecto(id){const p=PROYECTOS[id];return `<main class="papel espacio proy">${polvo}
<div class="lona"><h1 aria-label="${p.nombre}">${tt(p.titulo,560)}</h1></div>
${(p.texto||['Muy pronto contaremos aquí de qué trata este proyecto.']).map(x=>`<p class="intro">${x}</p>`).join('')}${p.equipo?`<ul class="equipo">${p.equipo.map(([n,c,f])=>`<li><div class="cara">${f?`<img src="${I['m-'+f]}" alt="" loading="lazy" decoding="async">`:`<span aria-hidden="true">${n.split(' ').slice(0,2).map(x=>x[0]).join('')}</span>`}<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" pathLength="1"/></svg></div><b>${n}</b><i>${c}</i></li>`).join('')}</ul>`:'<p class="accion"><a class="boton" href="#participar">¿Cómo participar?</a></p>'}</main>`}
function participar(){return `<main class="papel espacio proy">${polvo}
<div class="lona"><h1 aria-label="¿Cómo participar?">${tt('g:¿Cómo|c:participar?',430)}</h1></div>
<div class="contacto"><p class="grande">No se necesita ningún prerrequisito para asistir, solo ganas de aprender.</p>
<ul class="datos"><li><span class="rot oro">Sesiones</span><b>Todos los lunes, 10:00AM</b><i>A partir del próximo semestre</i></li>
<li><span class="rot oro">Lugar</span><b>Universidad Nacional de Colombia</b><i>Sede Medellín</i></li>
<li><a href="https://chat.whatsapp.com/Dd8RnPsMGdg22x3H3s6vIa" target="_blank" rel="noopener"><span class="rot oro">WhatsApp</span><b>Grupo del semillero</b><i>Entrar</i></a></li>
<li><a href="https://www.instagram.com/atarraia_unmed/" target="_blank" rel="noopener"><span class="rot oro">Instagram</span><b>@atarraia_unmed</b><i>Abrir</i></a></li></ul></div></main>`}
// playgrounds: clave (imagen y video), nombre, descripción, enlace y la sesión en la que se usó
const JUEGOS=[['cf','Filtros convolucionales','Explora de forma interactiva cómo los filtros convolucionales transforman imágenes.','https://atarraia.github.io/convolutional-filters-playground/','filtros-convolucionales'],['ff','Redes neuronales feedforward','Visualiza cómo las redes neuronales feedforward transforman el espacio.','https://atarraia.github.io/feedforwardnn-playground/','visualizacion-redes'],['fv','Visualización de características','Recorre el atlas de InceptionV1: qué imagen activa cada canal de la red y qué fotos de ImageNet lo activan más.','https://atarraia.github.io/feature-visualization-playground/','redes-neuronales']];
const juego=([k,,,u])=>`<a class="pres" href="${u}" target="_blank" rel="noopener"><video muted loop playsinline preload="none" poster="${I['j-'+k]}" src="${window.VIDEOS['j-'+k]}"></video><span class="boton">Abrir el playground</span></a>`;
function playgrounds(){return `<div class="papel espacio ses pg">${polvo}
<main style="padding:clamp(34px,4vw,60px) 0 0"><header class="enc"><h1 aria-label="Playgrounds">${window.TITULO_JUEGOS}</h1><div class="fila"><i class="raya"></i><div class="cerebro">${L.cerebro}</div><i class="raya"></i></div><p class="intro">A lo largo de la creación de las sesiones también son desarrolladas experiencias que ayudan a entender de manera didáctica los conceptos vistos, o se crean maneras de interactuar con los resultados de los productos creados. Aquí podrás encontrar distintos patios de juego que han resultado de estos esfuerzos.</p></header>
<div class="catalogo">${JUEGOS.map(j=>`<section>${juego(j)}<h2>${j[1]}</h2><p>${j[2]}</p></section>`).join('')}</div></main></div>`}
function rejilla(){return D.filter(s=>semestre(s)==sem).map(s=>`<a class="tarjeta" href="#sesion-${s.id}" data-id="${s.id}"><div class="marco">${s.canvas.length?`<img loading="lazy" decoding="async" src="${I[s.canvas[0]]}" alt="">`:losa(s)}</div><time class="sob" datetime="${s.fecha}">${fecha(s.fecha)}</time><h3 class="sob">${s.titulo}</h3></a>`).join('')}
function sesiones(){return `<div class="papel ses">${polvo}
<main style="padding:clamp(34px,4vw,60px) var(--m) var(--aire)"><header class="enc"><h1 aria-label="Sesiones">${dib('ENCABEZADO')}</h1><div class="fila"><i class="raya"></i><div class="cerebro">${L.cerebro}</div><i class="raya"></i></div><p class="intro">Semanalmente nos reunimos para aprender sobre deep learning y redes neuronales, en sesiones lideradas por estudiantes que nos cuentan lo que ellos mismos han aprendido en este proceso. Se preparan diapositivas interactivas, demostraciones de código y visualizaciones que son mostradas en las sesiones. Luego estas sesiones son grabadas y publicadas en nuestro <a href="https://www.youtube.com/@AtarraIAredesneuronales" target="_blank" rel="noopener">canal de YouTube</a>. Para cada sesión, un flyer único es preparado. Algunas sesiones también tienen su propio <a href="#playgrounds">playground</a>, una página interactiva para experimentar con lo visto. Aquí puedes encontrar los flyers, diapositivas, grabaciones y playgrounds de todas nuestras sesiones.</p><p class="intro">También encontrarás registros de charlas, eventos y experiencias especiales organizadas por el semillero.</p></header>
<section class="prox"><div class="prox-t"><h2>Próxima sesión</h2><div class="cita"><p class="hora">10:00AM</p><p class="dia">Todos los<br>lunes</p><p class="lugar">A partir del<br>próximo semestre</p></div><p class="texto">Terminamos el semestre de lenguaje y LLMs: de los tokens y los <span style="white-space:nowrap">n-gramas</span> a los embeddings, la atención y los transformers. No se necesita ningún prerrequisito, ni haber asistido antes.</p></div><img decoding="async" src="${I.vf0btx}" alt="Volveremos muy pronto, todos los lunes a partir del próximo semestre"></section>
<div class="anteriores"><h2 class="sob">Sesiones anteriores</h2><div class="sem" role="group" aria-label="Semestre">${['2026-2','2026-1'].map(x=>`<button data-sem="${x}" aria-pressed="${x==sem}">${x}</button>`).join('')}</div></div><div class="rejilla" id="sesiones-lista">${rejilla()}</div></main></div>`}
function detalle(id){const s=D.find(x=>x.id==id);if(!s)return sesiones();const k=D.indexOf(s),sig=D[k-1],ant=D[k+1],c=s.canvas;
const rot=`<div class="esquinas mono"><span>${s.tipo}</span>${![s.tipo,s.tipo+'s',s.tipo+'es'].includes(s.seccion)?`<span>${s.seccion}</span>`:''}<span>${fecha(s.fecha)}</span></div>`,
titulo=`<div class="lona"><h1 aria-label="${s.titulo}">${tt(window.TITULOS_SESION[s.id],innerWidth<900?400:360)}</h1></div>`,
// el enlace de las sesiones virtuales y el nombre de quien expone solo aparecen si existen
texto=`<div class="datos-ses">${s.desc?`<p class="desc">${s.desc}</p>`:''}${s.enlace?`<p class="mono"><a href="${s.enlace}" target="_blank" rel="noopener">${s.enlace.replace(/^https?:\/\//,'')}</a></p>`:''}${s.expo?`<p class="mono">${s.expo.replace(/, ([^,]*)$/,ingles?' and $1':' y $1')}</p>`:''}</div>`,
grab=s.youtube&&`<section><h2>Grabación</h2><div class="video" data-yt="${s.youtube}" style="background-image:url(${I['losa'+[4,1,2,1][n(s)-1]]})"><img class="quieta" alt=""><a href="https://www.youtube.com/watch?v=${s.youtube}" target="_blank" rel="noopener" aria-label="Ver la grabación en YouTube"><span class="boton">Ver en YouTube</span></a></div></section>`,
pres=s.html&&`<section><h2>Presentación</h2><a class="pres" href="${s.html}" target="_blank" rel="noopener"><video muted loop playsinline preload="none" poster="${I['p-'+s.prev]}" src="${window.VIDEOS[s.prev]}"></video><span class="boton">Abrir la presentación</span></a></section>`,
jg=JUEGOS.filter(j=>j[4]==s.id).map(j=>`<section><h2>Playground</h2>${juego(j)}</section>`).join(''),cuantos=!!grab+!!pres+!!jg;
return `<div class="papel">${polvo}
<main style="padding:0 var(--m) var(--aire)"><a class="volver" href="#sesiones" aria-label="Volver a Sesiones"><svg viewBox="0 0 64 30" aria-hidden="true"><path pathLength="1" d="M61 14.2C45 16.6 24 13 4 15.4"/><path pathLength="1" d="M17.5 3.2C13 8 8.6 12 3.6 15.4C9.4 18.4 14.6 22 19 26.8"/></svg></a><article>
${c.length?`<div class="ficha"><div><button class="afiche" aria-label="Ampliar el afiche"><img id="af" src="${I[c[0]]}" alt="Afiche de la sesión ${s.titulo}"></button>${c.length>1?`<div class="tira">${c.map((x,i)=>`<button data-af="${x}" aria-pressed="${!i}" aria-label="Lámina ${i+1}"><img src="${I[x]}" alt=""></button>`).join('')}</div>`:''}</div><div class="lado">${rot}${titulo}${texto}</div></div>`:`<div class="sin-afiche">${rot}${titulo}${texto}</div>`}
${cuantos?`<div class="medios${cuantos>1?'':' uno'}">${grab||''}${pres||''}${jg}</div>`:''}</article>
<div class="vecinas">${ant?`<a href="#sesion-${ant.id}"><span class="rot">Sesión anterior</span><b>${may(tr(ant.titulo))}</b></a>`:''}${sig?`<a class="der" href="#sesion-${sig.id}"><span class="rot">Sesión siguiente</span><b>${may(tr(sig.titulo))}</b></a>`:''}</div></main></div>`}
// lleva cada título al ancho de su caja, como en las láminas
function ajusta(){const lema=$('.lema'),tit=$('.titulo');if(lema){const w=tit.clientWidth*1.012,n=lema.textContent.length-1;lema.style.fontSize=w*.037+'px';lema.style.letterSpacing='0';lema.style.width='max-content';const e=(w-lema.offsetWidth)/n;lema.style.letterSpacing=e+'px';lema.style.marginRight=-e+'px'}document.querySelectorAll('.tt').forEach(t=>{const w=t.parentElement.clientWidth-(t.closest('.losa')?parseFloat(getComputedStyle(t.parentElement).paddingLeft)*2:0);t.style.fontSize='100px';const a=Math.max(...[...t.children].map(e=>e.offsetWidth-(/^e\b/i.test(e.className)?parseFloat(getComputedStyle(e).letterSpacing):0)));t.style.fontSize=Math.min(+t.dataset.max,100*w*(t.closest('.sobre')?.84:t.closest('.losa')?1:t.closest('.lado')?.9:t.closest('.lona')?.92:.95)/a)+'px';if(t.closest('.lona')){const h=t.offsetHeight/(innerHeight*(t.closest('.lado')?.42:t.closest('.proy')?.36:t.closest('.sin-afiche')?.4:.56));if(h>1)t.style.fontSize=parseFloat(t.style.fontSize)/h+'px'}});const pa=[...document.querySelectorAll('.capas>.tt')];if(pa[1]){const m=Math.min(...pa.map(t=>parseFloat(t.style.fontSize)));pa.forEach(t=>t.style.fontSize=m+'px')}}
let an=innerWidth;addEventListener('resize',()=>{if(innerWidth!=an){an=innerWidth;ajusta()}});Promise.allSettled(['League Gothic','Manufacturing Consent','Pinyon Script'].map(f=>document.fonts.load('40px "'+f+'"'))).then(ajusta);
// El logo de la portada se vuelve el de la barra: cada letra interpola sus curvas de Bézier con el avance t del scroll
const H=$('#barra'),V=$('#vivo'),trazos=window.METAMORFOSIS.map(([c])=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('class',c);V.append(p);return p});
const enlaces=[...H.querySelectorAll('nav>*')],rotulo=a=>a.firstElementChild?.matches('.abre')?a.firstElementChild:a,suave=x=>(x=Math.max(0,Math.min(1,x)))*x*(3-2*x),mezcla=(a,b,t)=>a+(b-a)*t;
// celular: tres líneas que abren un menú vertical con los mismos botones; los que tienen lista llevan una flechita
H.insertAdjacentHTML('beforeend',`<div class="panel" id="panel"><a class="sello" href="#inicio" aria-label="AtarraIA, inicio">${L.marca}</a><div class="lineas">${enlaces.filter(a=>!a.matches('.idioma')).map((a,i)=>{const r=rotulo(a),n=`<span class="rp" data-id="${r.dataset.id||a.hash.slice(1)}"><span>${r.textContent}</span></span>`;return `<div class="linea" style="--k:${i}">${r===a?`<a href="${a.hash}">${n}</a>`:`<button type="button" aria-expanded="false" aria-controls="sub-${r.dataset.id}">${n}<svg class="flechita" viewBox="0 0 24 14" aria-hidden="true"><path d="M2 2.5L12 11.5L22 2.5"/></svg></button><div class="sub" id="sub-${r.dataset.id}"><div>${$('.hoja',a).innerHTML}</div></div>`}</div>`}).join('')}<div class="linea" style="--k:5"><button type="button" class="idioma"></button></div></div></div><button type="button" class="rayas" aria-label="Menú" aria-expanded="false" aria-controls="panel"><i></i><i></i><i></i></button>`);
const rayas=$('.rayas',H),panel=$('.panel',H),rotulos=[...enlaces.map(rotulo),...panel.querySelectorAll('.rp')];
function abrePanel(si){if(si==H.classList.contains('con-panel'))return;H.classList.toggle('con-panel',si);rayas.setAttribute('aria-expanded',si);panel.querySelectorAll('.linea>button:not(.idioma)').forEach(b=>pliega(b,false));if(si){panel.scrollTop=0;activa=null;tacha()}}
function pliega(b,si){b.setAttribute('aria-expanded',si);b.parentElement.classList.toggle('suelta',si)}
rayas.addEventListener('click',()=>abrePanel(!H.classList.contains('con-panel')));
panel.addEventListener('click',e=>{const b=e.target.closest('.linea>button');if(b&&b.matches('.idioma'))abrePanel(false);else if(b){const si=b.getAttribute('aria-expanded')!='true';panel.querySelectorAll('.linea>button:not(.idioma)').forEach(o=>pliega(o,o==b&&si))}else if(e.target.closest('a'))abrePanel(false)});
addEventListener('pointerdown',e=>{if(!H.contains(e.target))abrePanel(false)});addEventListener('keydown',e=>{if(e.key=='Escape'&&H.classList.contains('con-panel')){abrePanel(false);rayas.focus()}});
matchMedia('(min-width:901px)').addEventListener('change',()=>abrePanel(false));
let t=null,cajas=null,cuadro=0,antes=0;
function mide(){enlaces.forEach(a=>a.style.transform='');const m=$('.marca',H).getBoundingClientRect(),g=$('.titulo'),q=g&&g.getBoundingClientRect(),W=document.documentElement.clientWidth,ancha=W>900;
 // sitio de cada enlace en la portada: todos en fila y centrados; se separan en dos grupos cuando sube el logo
 const r=enlaces.map(a=>a.getBoundingClientRect()),sep=Math.min(40,W*.028);let x=(W-r.reduce((s,q)=>s+q.width,sep*(r.length-1)))/2;const dx=r.map(q=>{const d=ancha?x-q.left:0;x+=q.width+sep;return d})
 cajas={m:{x:m.left,y:m.top,k:m.width/142.1},g:g?{x:q.left,y:q.top+scrollY,k:q.width/204.24}:cajas&&cajas.g||{x:W*.27,y:innerHeight*.25,k:W*.46/204.24},dx,dy:ancha?Math.min(48,innerHeight*.045):0}}
// tachón de marcador sobre la sección activa; cada enlace rota entre los suyos y cada vez se vuelve a trazar
const TACHO={inicio:[5,0,9],sesiones:[7,4],cronograma:[1,2],proyectos:[8,6,3],mas:[4,7]},vez={};let activa=null;
enlaces.map(rotulo).forEach(a=>a.innerHTML=`<span>${a.textContent}</span>`);
// textos de la barra en el idioma actual, y el botón que lo cambia
const letreros=(()=>{const o=[],w=document.createTreeWalker(H,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode;if(n.data.trim()&&!n.parentElement.closest('.idioma'))o.push([n,n.data.trim()])}return o})(),avisos=[...H.querySelectorAll('[aria-label]')].map(e=>[e,e.getAttribute('aria-label')]);
function rotula(){document.documentElement.lang=ingles?'en':'es';letreros.forEach(([n,x])=>n.data=tr(x));avisos.forEach(([e,x])=>e.setAttribute('aria-label',tr(x)));
 H.querySelectorAll('.idioma').forEach(b=>{const corto=b.closest('nav');(b.firstElementChild||b).textContent=corto?(ingles?'ES':'EN'):(ingles?'Español':'English');b.lang=ingles?'es':'en';b.setAttribute('aria-label',ingles?'Ver la página en español':'View this page in English')})}
rotula();
H.addEventListener('click',e=>{if(!e.target.closest('.idioma'))return;const pasa=()=>{ingles=!ingles;try{localStorage.setItem('atarraia-idioma',ingles?'en':'es')}catch{}
  try{const u=new URL(location.href);ingles?u.searchParams.set('lang','en'):u.searchParams.delete('lang');history.replaceState(history.state,'',u)}catch{}
  const v=vista;rotula();sitio[v]=scrollY;vista='';activa=null;ir(v,true)};document.startViewTransition?document.startViewTransition(pasa):pasa()});
function tacha(){let q=vista=='inicio'?'':vista.replace(/^sesion-.*/,'sesiones').replace(/^(proyecto-.*|participar)$/,'proyectos').replace('playgrounds','mas');if(!q){const e=document.getElementById('acerca');if(e&&e.getBoundingClientRect().top<innerHeight*.42)q='inicio'}
 if(q===activa)return;activa=q;rotulos.forEach((a,n)=>{const id=a.dataset.id||a.hash.slice(1),si=id==q,v=$('svg',a);if(si){a.setAttribute('aria-current',vista=='inicio'?'true':'page');const L=TACHO[id],k=vez[id]=(vez[id]??-1)+1,z=window.TACHONES[L[k%L.length]];if(v)v.remove();
  a.insertAdjacentHTML('beforeend',`<svg class="tachon" viewBox="${z.vb.join(' ')}" preserveAspectRatio="none" aria-hidden="true" style="height:${Math.min(2.5,1.3+z.vb[3]/z.vb[2]*2).toFixed(2)}em"><mask id="tm-${n}-${k}" maskUnits="userSpaceOnUse" x="${z.vb[0]-60}" y="${z.vb[1]-60}" width="${z.vb[2]+120}" height="${z.vb[3]+120}"><path class="guia g0" pathLength="1" d="${z.g}" style="stroke-width:${z.a}"/></mask><path mask="url(#tm-${n}-${k})" d="${z.d}"/></svg>`)}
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
addEventListener('animationend',e=>{if(e.animationName!='traza-guia')return;const m=e.target.closest('mask');m.listos=(m.listos||0)+1;if(m.listos<m.children.length)return;document.querySelectorAll(`[mask="url(#${m.id})"]`).forEach(g=>{g.dataset.mask=g.getAttribute('mask');g.removeAttribute('mask')})});
addEventListener('scroll',()=>{mueve();tacha();lleva();asienta()},{passive:true});let anC=innerWidth;addEventListener('resize',()=>{mide();mueve();if(innerWidth!=anC||innerWidth>900){anC=innerWidth;centra()}lleva()});document.fonts.ready.then(()=>{mide();mueve();centra()});
const ESPACIOS={inicio,sesiones,cronograma,participar,playgrounds};for(const id in PROYECTOS)ESPACIOS[id]=()=>proyecto(id);let vista='',ruta='';
// aparición de los elementos al entrar en pantalla, escalonada por columna
// parte un párrafo en renglones para que cada uno suba desde su propia línea; al terminar vuelve a quedar como estaba
function renglones(p){if(!p.matches('.grande>p,.prox .texto,.lamina .t')||p.querySelector('a'))return;const html=p.innerHTML,u=[];
 [...p.childNodes].forEach(n=>{if(n.nodeType==1)return u.push(n);const f=document.createDocumentFragment();n.data.split(/(\s+)/).forEach(w=>{if(!w.trim())return f.append(w);const s=document.createElement('span');s.textContent=w;u.push(s);f.append(s)});n.replaceWith(f)});
 const L=[];let y=null;u.forEach(e=>{const q=e.getBoundingClientRect(),c=q.top+q.height/2;if(y===null||Math.abs(c-y)>q.height*.5){L.push([]);y=c}L[L.length-1].push(e.textContent)});
 p.classList.add('partido');p.replaceChildren(...L.flatMap((l,i)=>{const s=document.createElement('span');s.className='ren';s.style.animationDelay=`calc(var(--d,0s) + ${(i*.075).toFixed(3)}s)`;s.textContent=l.join(' ');return i?[' ',s]:[s]}));
 setTimeout(()=>{p.innerHTML=html;p.classList.remove('partido')},2000+L.length*75)}
const ojo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){ojo.unobserve(e.target);if(e.target.matches('.tt'))for(const i of e.target.children)i.classList.add('ve');else{renglones(e.target);e.target.classList.add('ve')}}}),{rootMargin:'99999px 0px -7% 0px'});
function revela(ya){const cols=innerWidth>1100?4:innerWidth>700?3:2;
 document.querySelectorAll('.tarjeta,.lona .tt>i,.dos .tt>i,.prog .tt>i,.dos>.grande>*,.equipo li,.proy .accion,.catalogo section,.contacto>.grande,.invita .barca,.datos li,.enc .cerebro,.intro,.semestre,.tabla tbody tr,.prox h2,.cita,.prox .texto,.prox>img,.anteriores,.lista li,.ficha:not(.sola)>*:not(.lado),.lado>.esquinas,.datos-ses>*,.sin-afiche>.esquinas,.medios section>*,.vecinas,.esquinas.tres,.invita>*').forEach(e=>{if(e.classList.contains('rv'))return;
  const q=[...e.parentElement.children].indexOf(e);e.style.setProperty('--d',(e.matches('.tarjeta')?q%cols*.08:e.matches('.lista li')?Math.min(q,9)*.045:Math.min(q,4)*.1)+'s');e.classList.add('rv');
  if(ya&&e.getBoundingClientRect().top<innerHeight)e.classList.add('ve','ya');else ojo.observe(e.matches('.tt>i')?e.parentElement:e)})}
// desplazamiento con inercia (Lenis, licencia MIT)
const LERP=.07,lenis=new Lenis({respectReducedMotion:false,naiveDimensions:true,virtualScroll:e=>engancha(e),lerp:LERP,wheelMultiplier:.9,autoRaf:true}),a_y=y=>{if(lenis){lenis.resize();lenis.scrollTo(y,{immediate:true,force:true})}scrollTo({top:y,behavior:'instant'})};
// si la columna del título cambia de ancho (por ejemplo, al cargar el afiche), el título se vuelve a medir
let anl=0;const cajon=new ResizeObserver(([e])=>{const w=Math.round(e.contentRect.width);if(w!=anl){anl=w;ajusta()}});
// listas de Proyectos y Más: se abren al pasar el cursor, al tocar o con el teclado
H.querySelectorAll('.menu').forEach(menu=>{const abre=$('.abre',menu),hoja=$('.hoja',menu);let cierre=0;
const despliega=si=>{clearTimeout(cierre);menu.classList.toggle('abierto',si);H.classList.toggle('con-hoja',!!$('.menu.abierto',H));abre.setAttribute('aria-expanded',si)};
menu.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse')despliega(true)});
menu.addEventListener('pointerleave',e=>{if(e.pointerType=='mouse')cierre=setTimeout(despliega,H.querySelector('.menu:hover')?0:220,false)});
abre.addEventListener('click',e=>despliega(e.pointerType=='mouse'||!menu.classList.contains('abierto')));
addEventListener('pointerdown',e=>{if(!menu.contains(e.target))despliega(false)});
menu.addEventListener('focusout',e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget))despliega(false)});
addEventListener('keydown',e=>{if(e.key=='Escape'&&menu.classList.contains('abierto')){despliega(false);abre.focus()}});
hoja.addEventListener('click',()=>despliega(false))});
/* Carrusel de «Acerca de»: la escena queda fija y el scroll recorre las láminas sin bloquearse nunca.
   Cada giro de la rueda mueve la pista al instante; al soltar, se asienta en la lámina que sigue. Un giro rápido la atraviesa y sale. */
let iman=0,sentido=1,yAntes=0,reposo=0,dedo=false;
const carrete=()=>{const c=$('.carrete');if(!c)return null;const paso=(c.offsetHeight-$('.escena',c).offsetHeight)/3,ini=c.getBoundingClientRect().top+scrollY;return{c,paso,ini,fin:ini+3*paso}};
const destino=()=>lenis.isScrolling=='smooth'?lenis.targetScroll:scrollY;
const desliza=(y,lerp=.1)=>lenis.scrollTo(y,{lerp,force:true,programmatic:false});
function va(k){const q=carrete();if(q)desliza(q.ini+Math.max(0,Math.min(3,k))*q.paso)}
// lámina en la que termina el movimiento: basta con avanzar un poco para pasar a la siguiente
const cae=(p,s)=>{const k=Math.floor(p),r=p-k;return k+(s>0?r>.12:r>.88)};
function lleva(){const q=carrete();if(!q)return;const p=Math.max(0,Math.min(3,(scrollY-q.ini)/q.paso)),k=Math.min(2,Math.floor(p)),x=k+(p-k)*.6+suave(p-k)*.4,W=q.c.clientWidth,H=innerHeight;
 $('.pista',q.c).style.transform=`translate3d(${(-x*W).toFixed(2)}px,0,0)`;$('.cielo',q.c).style.transform=`translate3d(${(-x*W*.12).toFixed(2)}px,0,0)`;
 const cerca=scrollY>q.ini-H*.35,dentro=scrollY>q.ini-H&&scrollY<q.fin+H;
 // los trazos se dibujan al llegar a la lámina, y otra vez cada vez que se vuelve a ella
 q.c.querySelectorAll('.lamina').forEach((l,i)=>{const d=Math.abs(x-i),v=l.classList.contains('viva');
  if(!v&&cerca&&d<.4){l.querySelectorAll('mask').forEach(m=>m.listos=0);l.querySelectorAll('[data-mask]').forEach(g=>g.setAttribute('mask',g.dataset.mask));l.classList.add('viva');if(i==1)RED.empieza();if(!l.dataset.vista){l.dataset.vista=1;l.querySelectorAll('.t').forEach(renglones)}}
  else if(v&&(d>.97||!dentro))l.classList.remove('viva')});
 const a=Math.round(x);q.c.querySelectorAll('.paso button').forEach((b,i)=>i==a?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
 RED.anda(cerca&&scrollY<q.fin&&x>.04&&x<1.96);
 // el grano no pasa por encima de la foto
 let r='';if(x>2){const f=$('.foto',q.c).getBoundingClientRect(),w=innerWidth,h=innerHeight,v=t=>t.toFixed(1);if(f.bottom>0&&f.top<h&&f.left<w)r=`path(evenodd,"M0 0H${w}V${h}H0ZM${v(f.left)} ${v(f.top)}H${v(f.right)}V${v(f.bottom)}H${v(f.left)}Z")`}
 document.querySelectorAll('.grano').forEach(g=>{if(g.style.clipPath!=r)g.style.clipPath=r})}
// centra en la pantalla lo que se ve de cada lámina (sin contar flores ni red)
function centra(){document.querySelectorAll('.lamina').forEach((l,i)=>{const z=$('.lienzo',l);z.style.translate='';const par=i==2&&innerWidth>900?[...l.querySelectorAll('.izq,.der')]:[];par.forEach(e=>e.style.translate='');
 const caja=es=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;es.forEach(e=>{let r=[e.getBoundingClientRect()];if(e.matches('p,h3')){const g=document.createRange();g.selectNodeContents(e);r=[...g.getClientRects()]}r.forEach(r=>{if(r.width){a=Math.min(a,r.left);b=Math.max(b,r.right);c=Math.min(c,r.top);d=Math.max(d,r.bottom)}})});return[a,b,c,d]};
 const L=l.getBoundingClientRect(),[a,b,c,d]=caja([...l.querySelectorAll(['.trazo path,.t','h2>svg,.t','h2,.t,h3','h2,.foto'][i])]),alto=parseFloat(getComputedStyle(l).paddingTop),pie=parseFloat(getComputedStyle(l).paddingBottom),y=L.top+(alto+L.height-pie)/2-(c+d)/2,x=i==0&&innerWidth>900?L.left+L.width/2-(a+b)/2:0;
 z.style.translate=`${x.toFixed(1)}px ${y.toFixed(1)}px`;
 if(par.length){const[a,b]=caja([...l.querySelectorAll('.izq p,.der p,.der h3')]);par.forEach(e=>e.style.translate=`${(L.left+L.width/2-(a+b)/2).toFixed(1)}px 0`)}})}
let ultima=0,racha=0,resto=0;
function engancha({deltaX,deltaY:d,event:e}){if(e.type!='wheel')return true;lenis.options.lerp=LERP;if(vista!='inicio'||e.ctrlKey||!d||Math.abs(deltaX)>Math.abs(d))return true;
 const ahora=performance.now(),pausa=ahora-ultima,q=carrete(),de=destino(),para=()=>{if(e.cancelable)e.preventDefault();return false};ultima=ahora;racha=pausa<70?racha+1:0;if(pausa>160)resto=0;
 const a=de+d*lenis.options.wheelMultiplier*(racha>4&&Math.abs(d)>50?2.3:1);clearTimeout(iman);   // girando rápido, avanza más
 // al entrar se detiene justo en la primera lámina (o en la última, si se viene de abajo) y absorbe lo que sobre de ese giro, hasta dos pasos de rueda
 const tope=d>0&&de<q.ini-1&&a>q.ini?q.ini:d<0&&de>q.fin+1&&a<q.fin?q.fin:null;
 if(tope!=null){resto=200;desliza(tope);return para()}
 if(resto>0){resto-=Math.abs(d);return para()}
 if(de<q.ini-1||de>q.fin+1||(a<=q.ini&&de<=q.ini+1)||(a>=q.fin&&de>=q.fin-1))return true;
 desliza(a,.1);if(a>q.ini&&a<q.fin)iman=setTimeout(()=>{const p=(destino()-q.ini)/q.paso;if(p>0&&p<3)va(cae(p,d))},180);return para()}
function asienta(){sentido=scrollY>yAntes?1:scrollY<yAntes?-1:sentido;yAntes=scrollY;if(fuera&&!dedo&&frena())return;clearTimeout(reposo);reposo=setTimeout(()=>{const q=carrete();if(!q||dedo||lenis.isScrolling=='smooth')return;const p=(scrollY-q.ini)/q.paso;if(p>.004&&p<2.996&&Math.abs(p-Math.round(p))>.004)va(cae(p,sentido))},110)}
/* Con el dedo: dentro del carrusel cada gesto, vertical u horizontal, mueve una sola lámina y siempre termina en una completa.
   Un impulso que viene de afuera se detiene en la primera lámina (o en la última, si viene de abajo). */
let fuera=0,gesto=null;
const calza=y=>setTimeout(()=>desliza(y,.16));   // después de que Lenis procese el fin del toque
function frena(){const q=carrete();if(!q){fuera=0;return false}const y=fuera>0?q.ini:q.fin;if(fuera>0?scrollY<=y:scrollY>=y)return false;
 fuera=0;const h=document.documentElement;h.style.overflow='hidden';setTimeout(()=>h.style.overflow='',90);if(Math.abs(scrollY-y)<60||scrollY<q.ini||scrollY>q.fin)scrollTo({top:y,behavior:'instant'});else calza(y);return true}
addEventListener('touchstart',e=>{dedo=true;gesto=null;fuera=0;const q=carrete();if(!q)return;if(lenis.isScrolling=='smooth')lenis.scrollTo(scrollY,{immediate:true,force:true});
 if(scrollY<q.ini-2)fuera=1;else if(scrollY>q.fin+2)fuera=-1;else if(e.touches.length==1&&e.target.closest('.escena')){const c=e.touches[0];gesto={x:c.clientX,y:c.clientY,k:Math.max(0,Math.min(3,Math.round((scrollY-q.ini)/q.paso))),d:0,t:e.timeStamp,q}}},{passive:true});
function arrastra(e){const g=gesto;if(!g)return;if(e.touches.length>1){gesto=null;return}const c=e.touches[0],x=g.x-c.clientX,y=g.y-c.clientY;
 if(!g.eje){if(!x&&!y)return;g.eje=Math.abs(x)>Math.abs(y)?'x':'y';if(g.eje=='y'&&(y>0?g.k==3:g.k==0)){gesto=null;return}}   // en los extremos la página sigue de largo
 if(!e.cancelable){gesto=null;return}e.preventDefault();g.d=g.eje=='x'?x/innerWidth:y/(innerHeight*.6);
 scrollTo({top:g.q.ini+Math.max(0,Math.min(3,g.k+Math.max(-1,Math.min(1,g.d))))*g.q.paso,behavior:'instant'})}
for(const n of ['touchend','touchcancel'])addEventListener(n,e=>{if(e.touches.length)return;dedo=false;const g=gesto;gesto=null;
 if(g&&g.eje){const v=Math.abs(g.d)/Math.max(1,e.timeStamp-g.t);const k=g.k+(Math.abs(g.d)>.14||v>.0006&&Math.abs(g.d)>.03?Math.sign(g.d):0);calza(g.q.ini+Math.max(0,Math.min(3,k))*g.q.paso)}else asienta()},{passive:true});
addEventListener('keydown',e=>{if(vista!='inicio'||e.altKey||e.ctrlKey||e.metaKey||$('dialog').open||$('.abierto',H)||H.classList.contains('con-panel'))return;const s=/^(ArrowDown|ArrowRight|PageDown)$/.test(e.key)||e.key==' '&&!e.shiftKey?1:/^(ArrowUp|ArrowLeft|PageUp)$/.test(e.key)||e.key==' '?-1:0;if(!s||e.key==' '&&e.target.closest('a,button'))return;
 const q=carrete(),p=(destino()-q.ini)/q.paso;if(p<-.01||p>3.01||(s>0?p>2.99:p<.01))return;e.preventDefault();va(s>0?Math.floor(p+.02)+1:Math.ceil(p-.02)-1)});
// Red neuronal detrás de «¿Qué hacemos?»: un perceptrón pequeño con pesos fijos. Cada onda es una entrada nueva y el brillo de cada conexión es |peso · activación|
const RED=(()=>{let s=7;const az=()=>(s=(s*16807)%2147483647)/2147483647,capas=[6,5,5,6],X=[0,.35,.655,1],
 Y=[[.05,.22,.41,.6,.8,.96],[.1,.3,.52,.73,.93],[.03,.27,.46,.69,.9],[.02,.2,.39,.62,.83,.97]],
 nodo=capas.map((n,c)=>Y[c].map(y=>({x:X[c]+(c%3?(az()-.5)*.05:(az()-.5)*.008),y,g:az()*6,e:.72+az()*.2}))),
 W=[0,1,2].map(c=>nodo[c].map(()=>nodo[c+1].map(()=>(az()+az()+az()-1.5)*1.7))),curva=W.map(m=>m.map(f=>f.map(()=>[(az()-.5)*.09,(az()-.5)*.09])));
 const onda=t0=>{const a=[nodo[0].map(()=>Math.random()*2-1)];W.forEach((m,c)=>a.push(nodo[c+1].map((_,j)=>Math.tanh(m.reduce((q,f,i)=>q+f[j]*a[c][i],0)))));return{t0,a}};
 const VIAJE=1.15,CADA=1.7,N=26;let cv,cx,w=0,h=0,vivo=false,id=0,t=0,ant=0,ondas=[],prox=.9,puntos=[],esc=1;
 function mide(){const k=Math.min(2,devicePixelRatio||1);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*k;cv.height=h*k;cx.setTransform(k,0,0,k,0,0);esc=Math.max(.8,Math.min(1.5,w/720));const m=16*esc,P=n=>[m+n.x*(w-2*m),m+n.y*(h-2*m)];
  puntos=W.map((M,c)=>M.map((f,i)=>f.map((_,j)=>{const[x0,y0]=P(nodo[c][i]),[x1,y1]=P(nodo[c+1][j]),[u,v]=curva[c][i][j],L=[];for(let n=0;n<=N;n++){const z=n/N,q=1-z,a=q*q*q,b=3*q*q*z,d=3*q*z*z,e=z*z*z;L.push(a*x0+b*(x0+(x1-x0)*.33)+d*(x0+(x1-x0)*.67)+e*x1,a*y0+b*(y0+(y1-y0)*.33+u*h)+d*(y0+(y1-y0)*.67+v*h)+e*y1)}return L})));nodo.flat().forEach(n=>[n.px,n.py]=P(n))}
 const tramo=(L,a,b)=>{a=Math.max(0,a)*N;b=Math.min(1,b)*N;if(b<=a)return;const p=z=>{const i=Math.min(N-1,Math.floor(z)),f=z-i;return[L[2*i]+(L[2*i+2]-L[2*i])*f,L[2*i+1]+(L[2*i+3]-L[2*i+1])*f]};cx.beginPath();cx.moveTo(...p(a));for(let i=Math.floor(a)+1;i<b;i++)cx.lineTo(L[2*i],L[2*i+1]);cx.lineTo(...p(b));cx.stroke()};
 function dibuja(){cx.clearRect(0,0,w,h);cx.strokeStyle=cx.fillStyle='#a9dcf2';cx.lineCap='round';
  // las conexiones se dibujan de izquierda a derecha la primera vez
  cx.lineWidth=1.1*esc;puntos.forEach((M,c)=>M.forEach((f,i)=>f.forEach((L,j)=>{cx.globalAlpha=.13+.15*Math.min(1,Math.abs(W[c][i][j]));tramo(L,0,suave((t-c*.45-i*.04)/.8))})));
  const luz=nodo.map(f=>f.map(()=>0));
  ondas.forEach(({t0,a})=>{const v=(t-t0)/VIAJE;nodo.forEach((f,c)=>f.forEach((_,i)=>{const d=v-c;if(d>-.12)luz[c][i]=Math.max(luz[c][i],Math.abs(a[c][i])*suave((d+.12)/.16)*Math.exp(-Math.max(0,d)*2.6))}));
   puntos.forEach((M,c)=>{const z=v-c;if(z<=0||z>=1.3)return;const cab=z<1?z*z*(3-2*z)*.5+z*.5:1+(z-1);M.forEach((f,i)=>f.forEach((L,j)=>{const q=Math.min(1,Math.abs(W[c][i][j]*a[c][i])*1.25);if(q<.16)return;cx.lineWidth=(.9+1.1*q)*esc;for(let n=0;n<6;n++){cx.globalAlpha=q*.85*((n+1)/6)**2;tramo(L,cab-.3+n*.05,cab-.3+(n+1)*.05)}}))})});
  nodo.forEach((f,c)=>f.forEach((n,i)=>{const sale=suave((t-c*.45+.1)/.5),r=(c%3?4.6:6.2)*esc;if(!sale)return;cx.save();cx.translate(n.px,n.py);cx.rotate(n.g*.12-.35);cx.scale(n.e,1);
   cx.globalAlpha=luz[c][i]*.8;cx.beginPath();cx.arc(0,0,r*.82,0,7);cx.fill();cx.globalAlpha=(c%3?.36:.7)*sale+luz[c][i]*.3;cx.lineWidth=1.5*esc;cx.beginPath();for(let k=0;k<=30;k++){const u=n.g+k/30*7.4*sale,R=r*(1+.13*Math.sin(u*1.7+n.g)-.012*k);k?cx.lineTo(R*Math.cos(u),R*Math.sin(u)):cx.moveTo(R*Math.cos(u),R*Math.sin(u))}cx.stroke();cx.restore()}))}
 function cuadro(ah){if(!vivo||!cv.isConnected){id=0;return}t+=Math.min(.05,(ah-ant)/1000);ant=ah;if(t>=prox){ondas.push(onda(t));prox=t+CADA}ondas=ondas.filter(o=>t-o.t0<VIAJE*4.6);dibuja();id=requestAnimationFrame(cuadro)}
 return{empieza(){t=0;ondas=[];prox=.9},monta(){cv=$('.red');ondas=[];t=0;prox=.9;if(!cv)return;cx=cv.getContext('2d');mide();new ResizeObserver(()=>{if(cv&&cv.isConnected&&cv.clientWidth){mide();dibuja()}}).observe(cv)},anda(si){vivo=si&&!!cv&&$('.lamina:nth-child(2)').classList.contains('viva');if(vivo&&!id){ant=performance.now();id=requestAnimationFrame(cuadro)}}}})();
/* Grabación y presentación en movimiento, solo mientras están a la vista.
   La grabación es el reproductor de YouTube sin sonido: se deja ver cuando ya corre y repite un tramo del medio; si no arranca, queda la miniatura. */
let rollos=null,yts=[];const TRAMO=40,PARTE=.35;
function cintas(){rollos&&rollos.disconnect();yts=[];
 rollos=new IntersectionObserver(es=>es.forEach(({target:e,isIntersecting:si})=>{if(e.matches('video'))return si?e.play().catch(()=>{}):e.pause();const y=yts.find(y=>y.e==e);if(!y)return;y.si=si;if(si&&!y.f)enchufa(y);else y.f&&orden(y,si?'playVideo':'pauseVideo')}),{rootMargin:'120px 0px'});
 document.querySelectorAll('.pres video').forEach(v=>{v.muted=true;rollos.observe(v)});
 document.querySelectorAll('[data-yt]').forEach(e=>{const id=e.dataset.yt,im=$('.quieta',e),pon=k=>im.src=`https://i.ytimg.com/vi/${id}/${k}.jpg`;im.onload=()=>{if(im.naturalWidth<=120&&!im.src.includes('hqdefault'))pon('hqdefault');else im.classList.add('ve')};im.onerror=()=>{if(!im.src.includes('hqdefault'))pon('hqdefault')};pon('maxresdefault');yts.push({e,id});rollos.observe(e)})}
const manda=(y,o)=>y.f.contentWindow&&y.f.contentWindow.postMessage(JSON.stringify({id:y.id,channel:'widget',...o}),'https://www.youtube.com'),orden=(y,func,...args)=>manda(y,{event:'command',func,args});
function enchufa(y){const f=y.f=document.createElement('iframe');f.title=tr('Grabación de la sesión');f.tabIndex=-1;f.allow='autoplay; encrypted-media';f.referrerPolicy='strict-origin-when-cross-origin';
 f.src=`https://www.youtube.com/embed/${y.id}?`+new URLSearchParams({autoplay:1,mute:1,controls:0,playsinline:1,rel:0,disablekb:1,fs:0,iv_load_policy:3,enablejsapi:1,...(/^http/.test(location.origin)?{origin:location.origin}:{})});
 let n=0;f.onload=()=>{const r=setInterval(()=>{if(y.oye||++n>40||!f.isConnected)return clearInterval(r);manda(y,{event:'listening'})},250)};$('.quieta',y.e).after(f)}
addEventListener('message',m=>{if(m.origin!='https://www.youtube.com')return;const y=yts.find(y=>y.f&&y.f.contentWindow==m.source);if(!y)return;let d;try{d=JSON.parse(m.data)}catch{return}y.oye=true;
 if(d.event=='onReady'){orden(y,'mute');orden(y,'playVideo')}
 if(d.event=='onStateChange'&&typeof d.info=='number')y.estado=d.info;
 const i=d.info;if(!i||typeof i!='object')return;if(i.duration)y.largo=i.duration;if(i.playerState!=null)y.estado=i.playerState;
 if(y.largo&&y.ini==null&&y.estado==1){y.ini=y.largo>TRAMO*2?y.largo*PARTE:0;if(y.ini)orden(y,'seekTo',y.ini,true)}
 if(y.ini!=null&&i.currentTime!=null){const t=i.currentTime;if(y.estado==1&&t>=y.ini+.5&&t<y.ini+TRAMO&&!y.listo){y.listo=true;setTimeout(()=>y.f.classList.add('ve'),2600)}
  if(t>y.ini+TRAMO||y.estado===0){orden(y,'seekTo',y.ini,true);if(y.estado===0)orden(y,'playVideo')}}});
// símbolos de Simple Icons (CC0)
const REDES=[['Instagram','https://www.instagram.com/atarraia_unmed/','@atarraia_unmed','M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077'],
['YouTube','https://www.youtube.com/@AtarraIAredesneuronales','@AtarraIAredesneuronales','M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z']];
// pie de página de todas las pestañas; en la portada sigue a la parte amarilla y en las demás trae su propio difuminado
const WHATSAPP='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z',red=n=>{const r=REDES.find(r=>r[0]==n);return [r[1],r[3]]},negro=x=>x.replace(/#fdc224|#8b6500|rgb\(245,197,66\)/g,'#000a1d');
const pie=()=>`<footer class="pie dif"><div class="correos"><h2>Información de contacto:</h2>${['atarraiaredesneuronales@gmail.com','jccastano07@gmail.com'].map(c=>`<a href="mailto:${c}">${c}</a>`).join('')}</div><div class="barca">${negro(L.pescador)}</div><div class="cuentas">${REDES.map(([n,u,c,d])=>`<a href="${u}" target="_blank" rel="noopener" aria-label="${n}: ${c}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg><span>${c}</span></a>`).join('')}</div></footer>`;
const sitio={};
function monta(h,a,b,v,atras){const cambia=v!=vista,dl=$('dialog');
 // al cambiar de página se cierra el afiche ampliado y el scroll queda siempre libre
 if(dl.open)dl.close();lenis.start();
 if(cambia){const s=D.find(x=>x.id==b);if(s)sem=semestre(s);app.innerHTML=P(a=='sesion'?detalle(b):ESPACIOS[v]());if(a!='sesion'&&v!='inicio')app.firstElementChild.insertAdjacentHTML('beforeend',P(pie()));vista=v;ajusta();cajon.disconnect();anl=0;const la=$('.lado');la&&cajon.observe(la);mide();if(t===null){t=meta();pinta()}document.title=(x=>x?tr(x)+' · ':'')(s?s.titulo:{sesiones:'Sesiones',cronograma:'Cronograma',participar:'¿Cómo participar?',playgrounds:'Playgrounds'}[v]||(PROYECTOS[v]?PROYECTOS[v].nombre:''))+'AtarraIA'}
 const e=v=='inicio'&&a!='inicio'&&document.getElementById(a);
 if(cambia)a_y(e?e.getBoundingClientRect().top+scrollY:atras&&sitio[v]||0);else if(lenis)lenis.scrollTo(e||0,{duration:1.3,force:true});else scrollTo({top:e?e.offsetTop:0,behavior:'instant'});
 if(cambia){revela(atras);RED.monta();centra();$('.escena')?.addEventListener('touchmove',arrastra,{passive:false});lleva();cintas()}mueve();tacha();H.querySelectorAll('.hoja a,.sub a').forEach(x=>x.hash=='#'+v?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'))}
const afiche=id=>vista=='sesiones'?$(`.tarjeta[data-id="${id}"] .marco`):$('.ficha .afiche');
function ir(h,atras){h=(h||'').replace(/^#/,'').replace(/^programacion$/,'cronograma')||'inicio';const[,a,b]=h.match(/^(sesion)-(.+)$/)||[,h],v=a=='sesion'?h:ESPACIOS[a]?a:'inicio',de=vista;
 if(!de||v==de||!document.startViewTransition){if(de)sitio[de]=scrollY;return monta(h,a,b,v,atras)}
 sitio[de]=scrollY;
 // entre la cuadrícula y una sesión, el afiche viaja de un sitio al otro
 const id=de=='sesiones'&&b||v=='sesiones'&&de.startsWith('sesion-')&&de.slice(7),uno=id&&afiche(id);if(uno)uno.style.viewTransitionName='afiche';
 let dos;const vt=document.startViewTransition(async()=>{monta(h,a,b,v,atras);const im=$('#af');if(im){await Promise.race([im.decode().catch(()=>{}),new Promise(r=>setTimeout(r,400))]);ajusta()}dos=uno&&afiche(id);if(dos){dos.closest('.rv')?.classList.add('ve','ya');dos.style.viewTransitionName='afiche'}});
 vt.finished.finally(()=>{if(dos)dos.style.viewTransitionName=''});vt.ready.catch(()=>{})}
let clic=false;
addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]'),q=e.target.closest('[data-sem]'),f=e.target.closest('[data-af]'),z=e.target.closest('button.afiche'),lm=e.target.closest('[data-lam]'),dl=$('dialog');
 if(a){e.preventDefault();const h=a.getAttribute('href');if(location.hash==h)ir(h);else{clic=!(a.matches('.volver')&&sitio.sesiones!=null);location.hash=h}}
 else if(q){sem=q.dataset.sem;document.querySelectorAll('[data-sem]').forEach(b=>b.setAttribute('aria-pressed',b==q));$('#sesiones-lista').innerHTML=P(rejilla());ajusta();revela();lenis&&lenis.resize()}
 else if(f){$('#af').src=I[f.dataset.af];document.querySelectorAll('[data-af]').forEach(b=>b.setAttribute('aria-pressed',b==f))}
 else if(lm)va(+lm.dataset.lam)
 else if(z){dl.innerHTML=P(`<img src="${$('#af').src}" alt="Afiche ampliado">`);dl.showModal();lenis&&lenis.stop()}else if(e.target.closest('dialog'))dl.close()});$('dialog').addEventListener('close',()=>lenis&&lenis.start());
history.scrollRestoration='manual';addEventListener('hashchange',()=>{const atras=!clic;clic=false;ir(location.hash,atras)});ir(location.hash);
// el foco solo se señala (con color, sin recuadro) cuando se navega con la tecla Tab
addEventListener('keydown',e=>{if(e.key=='Tab')document.documentElement.classList.add('tab')});addEventListener('pointerdown',()=>document.documentElement.classList.remove('tab'));
// seguro contra bloqueos: si se gira la rueda y la página no se mueve pudiendo hacerlo, se libera el scroll y se avanza
let vigia=0;addEventListener('wheel',e=>{if(e.ctrlKey||vigia||!e.deltaY||$('dialog').open)return;const y=scrollY,s=Math.sign(e.deltaY),q=carrete();if(q&&y>q.ini-innerHeight&&y<q.fin+innerHeight)return;
 vigia=setTimeout(()=>{vigia=0;const m=document.documentElement.scrollHeight-innerHeight;if(scrollY!=y||(s>0?m-y<2:y<2)||$('dialog').open)return;lenis.stop();lenis.start();lenis.resize();lenis.scrollTo(Math.max(0,Math.min(m,y+s*120)),{lerp:LERP,force:true,programmatic:false})},350)},{passive:true,capture:true});

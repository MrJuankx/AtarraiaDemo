const D=window.DATOS,L=window.LOGOS,I=window.IMGS,T=window.TITULOS,$=(s,e=document)=>e.querySelector(s),app=$('#app');
// idioma: el contenido se escribe en español y, en inglés, cada texto se cambia por su traducción (EN, en js/ingles.js)
let ingles=(()=>{const q=new URLSearchParams(location.search).get('lang');if(q=='en'||q=='es')return q=='en';try{return localStorage.getItem('atarraia-idioma')=='en'}catch{return false}})();
if(!window.EN)ingles=false;
const tr=x=>ingles&&window.EN[x]||x,dib=k=>ingles&&window.TITULOS_EN[k]||window[k];
const MESES=['January','February','March','April','May','June','July','August','September','October','November','December'],DIAS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function traduce(x){const k=x.replace(/\s+/g,' ');if(window.EN[k]!=null)return window.EN[k];if(DIA.includes(k))return DIAS[DIA.indexOf(k)];let m;
 if(m=k.match(/^(?:([A-ZÁÉ][a-zé\u00e1]+) )?(\d+) de ([a-z]+)(?: de (\d{4}))?$/)){const i=MES.indexOf(m[3]);if(i>=0)return (m[1]?DIAS[DIA.indexOf(m[1])]+', ':'')+MESES[i]+' '+m[2]+(m[4]?', '+m[4]:'')}
 if(m=k.match(/^Lámina (\d+)$/))return 'Slide '+m[1];if(m=k.match(/^Afiche de la sesión (.+)$/))return 'Poster for the session '+(window.EN[m[1]]||m[1]);return x}
// traduce los textos y las etiquetas de un trozo de HTML
const P=h=>ingles?h.replace(/(>|(?:aria-label|alt|title)=")(\s*)([^<>"\s](?:[^<>"]*[^<>"\s])?)/g,(m,a,e,x)=>a+e+traduce(x)):h;
/* Textos de contenido/textos.txt. Los que trae js/datos.js se ven de una vez; el archivo se vuelve a leer cuando la página ya está lista,
   y así un cambio guardado directamente en GitHub se ve sin correr nada. Si a un texto le falta algo, se queda el que ya estaba */
const TEXTO=(()=>{const base=window.TEXTOS,vivos={},clave='atarraia-textos';
// {nombre: [español, inglés]}: párrafos separados por un renglón en blanco. Igual que en herramientas/actualizar.py
function lee(x){const R={};let q=null,i=0;for(const l of x.replace(/\r/g,'').split('\n')){const m=l.match(/^\[([a-z0-9.-]+)\]\s*$/);if(m){q=R[m[1]]=[[],[]];i=0;continue}if(!q||/^#/.test(l))continue;
  const k=l.match(/^(es|en):(.*)$/);if(k)i=k[1]=='en'?1:0;q[i].push((k?k[2]:l).trim())}
 for(const k in R){const [a,b]=R[k].map(v=>(v.some(y=>/^- /.test(y))?v.filter(Boolean).join('\n'):v.join('\n').trim().split(/\n{2,}/).map(y=>y.replace(/\n/g,' ')).join('\n\n')));R[k]=[a,b||a]}return R}
const crudo=k=>vivos[k]?vivos[k][ingles?1:0]:tr(base[k]||''),segura=x=>x.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
// [texto](dirección); «hoja» es la hoja de cálculo del cronograma
const enlaza=x=>segura(x).replace(/\[([^\]]+)\]\((https?:[^\s)]+|#[\w-]*|hoja)\)/g,(m,t,u)=>u[0]=='#'?`<a href="${u}">${t}</a>`:`<a href="${u=='hoja'?CAL.hoja:u}" target="_blank" rel="noopener">${t}</a>`).replace(/\|/g,'<br>');
function pone(x){const N=lee(x);let cambio=false;for(const k in N){if(!N[k][0]||!(k in base||/^cronograma\.\d{4}-[12]$|^proyecto\./.test(k)))continue;const de=crudo(k);vivos[k]=N[k];if(crudo(k)!=de)cambio=true}return cambio}
return{
 // un texto, listo para la página
 uno:k=>enlaza(crudo(k)),
 // sus párrafos, sus renglones (|) o los elementos de una lista
 parrafos:k=>crudo(k).split('\n\n').filter(Boolean).map(enlaza),partes:k=>crudo(k).split('|').map(segura),
 lista:k=>crudo(k).split('\n').filter(l=>/^- /.test(l)).map(l=>l.slice(2).split('|').map(y=>segura(y.trim()))),
 hay:k=>!!crudo(k),nombres:()=>[...new Set([...Object.keys(base),...Object.keys(vivos)])],
 // lo último que se leyó en este navegador, si la página no ha cambiado desde entonces
 inicia(){try{const [r,x]=JSON.parse(recuerda(clave));if(r==window.RUTA_TEXTOS)pone(x)}catch{}},
 async pide(){const r=window.RUTA_TEXTOS;if(!r)return;try{const q=await fetch(r.split('?')[0],{cache:'no-cache',signal:AbortSignal.timeout(8000)});if(!q.ok)return;const x=await q.text();recuerda(clave,JSON.stringify([r,x]));if(pone(x)){sitio[vista]=scrollY;const v=vista;vista='';ir(v,true)}}catch{}}}})(),tx=TEXTO.uno;
const MES='enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' '),DIA='Domingo Lunes Martes Miércoles Jueves Viernes Sábado'.split(' ');
const fecha=f=>{const[a,m,d]=f.split('-').map(Number);return `${DIA[new Date(a,m-1,d).getDay()]} ${d} de ${MES[m-1]}`};
// qué sesiones ya pasaron: cada una es la «Próxima sesión» hasta tres horas después de empezar (hora de Colombia, UTC-5) y luego
// pasa sola a «Sesiones anteriores». Para ver la página como estará otro día: ?hoy=2027-02-15 o ?hoy=2027-02-15T14:00
const ahora=()=>{const q=new URLSearchParams(location.search).get('hoy');return /^\d{4}-\d\d-\d\d(T\d\d:\d\d)?$/.test(q)?(q+'T00:00').slice(0,16):new Date(Date.now()-5*36e5).toISOString().slice(0,16)};
const termina=s=>{const m=/^(\d+):(\d\d)([AP])M$/.exec(s.hora);return s.fecha+'T'+(m?String(Math.min(23,m[1]%12+(m[3]=='P'?12:0)+3)).padStart(2,'0')+':'+m[2]:'23:59')};
const pasadas=()=>{const a=ahora();return D.filter(s=>termina(s)<a)},proxima=()=>{const a=ahora();return D.filter(s=>termina(s)>=a).at(-1)};
const semestre=s=>s.fecha.slice(0,4)+(s.fecha.slice(5,7)<'08'?'-1':'-2'),semestres=()=>[...new Set(pasadas().map(semestre))];let sem=semestres()[0];

// fondo de las tarjetas sin flyer: se cuenta desde la más antigua, para que no cambie al agregar sesiones
const n=s=>((D.indexOf(s)-D.length+1)%4+4)%4+1,rom=k=>['i','ii','iii','iv','v','vi','vii','viii','ix','x','xi','xii','xiii','xiv','xv'][k]+'.';
const may=t=>t.toUpperCase().replace(/CNNS/g,'CNNs').replace(/GANS/g,'GANs').replace(/LLMS/g,'LLMs');
const tt=(lin,max=400)=>`<span class="tt" data-max="${max}" aria-hidden="true">${tr(lin).split('|').map(l=>`<i class="${l[0]}"><s>${/[gE]/i.test(l[0])||l[0]=='e'?may(l.slice(2).split('~')[0]):l.slice(2).split('~')[0]}${l.includes('~')?`<em>${l.split('~')[1]}</em>`:''}</s></i>`).join('')}</span>`;
const fondoLosa=(k,lin)=>`<span class="losa v${k}" style="background-image:url(${I['losa'+k]})">${tt(lin,230)}</span>`,losa=s=>fondoLosa(n(s),T[s.id]);
// los afiches tienen una copia de 540 px para las tarjetas; el navegador elige según la pantalla
const MINI=window.MINIS||{},fuentes=(k,sizes)=>MINI[k]?`src="${MINI[k]}" srcset="${MINI[k]} 540w, ${I[k]} 1000w" sizes="${sizes}"`:`src="${I[k]}"`;
const polvo='<div class="polvo"></div>';
function inicio(){return `
<div class="papel inicio"><div class="proa"><div class="niebla" aria-hidden="true"></div><section class="portada">
<div class="mandos"><button type="button" id="que-es" aria-expanded="false" title="¿Qué estás viendo?" aria-label="¿Qué estás viendo?"><svg viewBox="0 0 24 24" aria-hidden="true"><circle class="aro" cx="12" cy="12" r="8.6"/><circle cx="12" cy="8.1" r="1.25"/><path d="M12 11.4V16.2"/></svg></button><button type="button" id="ver-titulo" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="lleno" d="M4.5 5h15v3h-6v11.5h-3V8h-6z"/><path class="tacha" pathLength="1" d="M3 20.5L21 3.5"/></svg></button><button type="button" id="ver-grafo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7L13 4.5L18.5 10L15.5 18.5L7 16.5ZM6 7L15.5 18.5M13 4.5L7 16.5M18.5 10L7 16.5"/><circle cx="6" cy="7" r="2.3"/><circle cx="13" cy="4.5" r="1.9"/><circle cx="18.5" cy="10" r="2.3"/><circle cx="15.5" cy="18.5" r="2.3"/><circle cx="7" cy="16.5" r="1.9"/><path class="tacha" pathLength="1" d="M3 21.5L21 2.5"/></svg></button></div>
<div class="centro"><h1 class="titulo" aria-label="AtarraIA">${L.titulo}</h1><p class="lema sube d2">${tx('hogar.lema')}</p><div class="pescador sube d3" aria-hidden="true">${L.pescador}</div></div></section></div>
<section class="carrete" id="acerca" aria-label="Acerca de"><div class="escena"><div class="cielo"></div><div class="pista">
<article class="lamina"><div class="lienzo l1"><h2 aria-label="¿Quiénes somos?">${dib('LAMINAS').quienes}</h2><div class="tx"><p class="t">${tx('hogar.quienes')}</p><p class="t mas">${tx('hogar.quienes.mas')}</p></div></div></article>
<article class="lamina"><div class="lienzo l2"><div class="red" aria-hidden="true"></div><div class="red luces" aria-hidden="true"></div><h2 aria-label="¿Qué hacemos?">${dib('LAMINAS').hacemos}</h2><div class="tx"><p class="t">${tx('hogar.hacemos')}</p><p class="t mas">${tx('hogar.hacemos.mas')}</p></div></div></article>
<article class="lamina"><div class="lienzo l3"><div class="dentro"><h2>${tx('hogar.todos.titulo')}</h2><div class="izq">${TEXTO.parrafos('hogar.todos').map(x=>`<p class="t">${x}</p>`).join('')}</div><div class="der"><h3>${tx('hogar.minimos.titulo')}</h3><p class="t">${tx('hogar.minimos')}</p><h3>${tx('hogar.recomendados.titulo')}</h3><p class="t">${tx('hogar.recomendados')}</p></div></div></div></article>
<article class="lamina"><div class="lienzo l4"><div class="foto"><span>foto</span></div><h2>${tx('hogar.equipo.titulo')}</h2></div></article>
</div><div class="paso" role="group" aria-label="Láminas"><button type="button" class="flecha" data-va="-1" aria-label="Lámina anterior"><svg viewBox="0 0 64 30" aria-hidden="true"><path pathLength="1" d="M61 14.2C45 16.6 24 13 4 15.4"/><path pathLength="1" d="M17.5 3.2C13 8 8.6 12 3.6 15.4C9.4 18.4 14.6 22 19 26.8"/></svg></button>${['¿Quiénes somos?','¿Qué hacemos?',tx('hogar.todos.titulo'),tx('hogar.equipo.titulo')].map((x,i)=>`<button type="button" data-lam="${i}" aria-label="${x}"></button>`).join('')}<button type="button" class="flecha sigue" data-va="1" aria-label="Lámina siguiente"><svg viewBox="0 0 64 30" aria-hidden="true"><path pathLength="1" d="M61 14.2C45 16.6 24 13 4 15.4"/><path pathLength="1" d="M17.5 3.2C13 8 8.6 12 3.6 15.4C9.4 18.4 14.6 22 19 26.8"/></svg></button></div></div></section>
<div class="abajo"><i class="cielo" aria-hidden="true"></i><div class="cerca">${bloqueProxima()}<p class="explora"><a href="#sesiones">${tx('hogar.explora').replace(/<(\/?)a\b[^>]*>/g,'<$1b>')}</a></p></div>${cositas()}</div>
<section class="invita" id="inscripcion"><h2 aria-label="${[...TEXTO.partes('hogar.pregunta'),...TEXTO.partes('hogar.pregunta.grande').map(x=>x.toLowerCase())].join(' ')}">${TEXTO.partes('hogar.pregunta').map(x=>`<span class="e" aria-hidden="true">${x}</span>`).join('')}${(innerWidth>700?[TEXTO.partes('hogar.pregunta.grande').join(' ')]:TEXTO.partes('hogar.pregunta.grande')).map(x=>`<span class="capas" aria-hidden="true"><span class="tt" data-max="900"><i class="g">${x.split(' ').map(q=>`<span class="par">${may(q)}<b>${q.toLowerCase()}</b></span>`).join(' ')}</i></span></span>`).join('')}</h2>
<p class="t">${tx('hogar.respuesta').replace(/((?:\S+ ){0,2})ATARRAIA/,`<span class="junto">$1<span class="placa" role="img" aria-label="AtarraIA">${window.LOGOS.marca}</span></span>`)}</p><div class="barca" aria-hidden="true">${negro(L.pescador)}</div><div class="redes">${['youtube','instagram','whatsapp'].map(k=>[tx('hogar.boton.'+k),tx('enlace.'+k),SIGNO[k]]).map(([x,u,d])=>`<a class="boton tinta" href="${u}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${x}</a>`).join('')}</div></section></div>`}
// miniespacio de la portada: a la izquierda los nombres, a la derecha el playground elegido y debajo su explicación
function cositas(){const J=window.JUEGOS.filter(j=>j[4]);return J.length?`<section class="cositas" id="cositas"><h2>${tx('hogar.playgrounds.titulo')}</h2><div class="elige" role="group" aria-label="Playgrounds">${J.map(j=>`<button type="button" data-juego="${j[0]}" aria-pressed="false"><span>${j[1]}</span></button>`).join('')}</div><div class="mesa"></div><div class="cuentan">${J.map(j=>`<div data-cuenta="${j[0]}"></div>`).join('')}</div></section>`:''}
const corta=f=>fecha(f).replace(/^\S+ /,'').replace(' de ',' ');
// textos de contenido/ con «|» donde cambian de renglón, y palabras con guion que no se parten
const br=x=>tr(x).replace(/\|/g,' <br>'),junta=x=>x.replace(/[^\s<>]+-[^\s<>]+/g,'<span style="white-space:nowrap">$&</span>');
const CAL=window.CALENDARIO;
// filas del cronograma: [número, tema, fecha, tipo, expositor, sesión, fecha escrita]. Las de contenido/cronograma.json son la copia
// guardada; las que se ven salen de la hoja de cálculo de Google, que se lee cada vez que se abre la página
const FILAS=CAL.filas,festivo=f=>f[1]=='Festivo';
const fila=([n,tema,f,tipo,ex,id,dicha])=>`<tr${tema=='Festivo'?' class="festivo"':''}><td class="tema"><span class="n">${n}</span>${id?`<a href="#sesion-${id}">${tema}</a>`:`<span>${tema}</span>`}</td><td class="cuando">${f?`${fecha(f).replace(/^\S+ /,'')} de ${f.slice(0,4)}`:dicha}</td><td class="tipo">${tipo||'—'}</td><td class="quien">${ex||'—'}</td></tr>`,filas=()=>CAL.filas.map(fila).join('');
const HOJA=(()=>{const [,id]=CAL.hoja.match(/\/d\/([\w-]+)/)||[],[,gid]=CAL.hoja.match(/[#&?]gid=(\d+)/)||[],clave='atarraia-hoja',firma=[id,gid,CAL.semestre].join();
// el texto de la hoja lo escribe cualquiera con permiso de edición: entra siempre como texto, nunca como HTML
const limpio=x=>(x||'').replace(/\s+/g,' ').trim().replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]),llano=x=>(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),raiz=x=>llano(x).replace(/[^a-z0-9]/g,'');
// si un tema o un nombre ya está en la página, se usa como está escrito allí (tildes, mayúsculas y, en inglés, su traducción)
const sabidos=new Map();for(const x of [...D.map(s=>s.titulo),...FILAS.flatMap(f=>[f[1],...f[4].split(', ')]),'Festivo','Por definir'])if(raiz(x))sabidos.set(raiz(x),x);
const como=x=>sabidos.get(raiz(x))||limpio(x);
function tabla(csv){const T=[[]];let c='',q=false;for(let i=0;i<csv.length;i++){const k=csv[i];if(q){if(k!='"')c+=k;else if(csv[i+1]=='"'){c+=k;i++}else q=false}else if(k=='"')q=true;else if(k==','){T.at(-1).push(c);c=''}else if(k=='\n'){T.at(-1).push(c);c='';T.push([])}else if(k!='\r')c+=k}T.at(-1).push(c);return T}
// «7 de septiembre», «Viernes, Febrero 13», «2027-02-15» o «15/02/2027»; sin año, es el del semestre
function dia(x){const s=llano(x);let a,m,d,k;if(k=s.match(/(\d{4})-(\d\d?)-(\d\d?)/))[,a,m,d]=k;else if(k=s.match(/(\d\d?)[/.-](\d\d?)(?:[/.-](\d{4}))?/))[,d,m,a]=k;else{m=MES.findIndex(y=>s.includes(y))+1;d=(s.replace(/\d{4}/,'').match(/\d+/)||[])[0];a=(s.match(/\d{4}/)||[])[0]}
 a=a||CAL.semestre.slice(0,4);const f=new Date(Date.UTC(a,m-1,d));return m>0&&d>0&&f.getUTCMonth()==m-1&&f.getUTCDate()==d?f.toISOString().slice(0,10):''}
function lee(csv){const T=tabla(csv),k=T.findIndex(r=>['tema','fecha'].every(x=>r.some(y=>raiz(y)==x)));if(k<0)return null;
 const col=(...xs)=>T[k].findIndex(y=>xs.some(x=>raiz(y).startsWith(x))),C=[col('sesion'),col('tema'),col('fecha'),col('tipo'),col('expo')],R=[];
 for(const r of T.slice(k+1)){const [num,tema,f,tipo,ex]=C.map(i=>i<0?'':r[i]||'');if(!f.trim())continue; // sin fecha: ideas anotadas al final de la hoja
  const iso=dia(f),n=limpio(num).replace(/\.0+$/,'');if(/^festivo/.test(llano(tema||tipo).trim())){R.push([n,'Festivo',iso,'','','',limpio(f)]);continue}
  const t=tema.trim()?como(tema):'Por definir',y=limpio(tipo).toLowerCase(),de=iso?D.filter(s=>s.fecha==iso):[],fija=FILAS.find(x=>x[2]==iso&&x[1]==t);
  R.push([n,t,iso,y&&y[0].toUpperCase()+y.slice(1),ex.trim()?ex.split(',').map(como).filter(Boolean).join(', '):'Por definir',fija?fija[5]:de.length==1?de[0].id:'',limpio(f)])}
 return R.length?R:null}
function pone(csv){let R;try{R=lee(csv)}catch{}if(!R)return false;const prox=vista&&bloqueProxima(),t=vista&&filas();CAL.filas=R;if(!vista)return true;
 const b=$('.tabla:not(.pasado) tbody'),p=$('.prox');if(b&&t!=filas()){b.innerHTML=P(filas());revela(true)}if(p&&prox!=bloqueProxima()){p.outerHTML=P(bloqueProxima());ajusta();revela(true)}lenis.resize();return true}
let leida=0,va=null;
async function trae(){for(const u of [`export?format=csv&gid=${gid}`,`gviz/tq?tqx=out:csv&headers=1&gid=${gid}`])try{const r=await fetch(`https://docs.google.com/spreadsheets/d/${id}/${u}`,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(8000)});if(!r.ok)continue;const csv=await r.text();if(pone(csv)){leida=Date.now();recuerda(clave,JSON.stringify([firma,csv]));return}}catch{}}
return{
 // lo último que se leyó en este navegador se ve de una vez, mientras llega lo nuevo
 inicia(){try{const [f,csv]=JSON.parse(recuerda(clave));if(f==firma)pone(csv)}catch{}},
 // se vuelve a leer al entrar a Cronograma si pasó más de un minuto
 pide(){if(id&&gid&&!va&&Date.now()-leida>6e4)va=trae().finally(()=>va=null)}}})();
// hora, día y lugar en una línea; lo que falte no deja espacio
// el cerebro con una raya a cada lado, debajo de los títulos
const FILA=`<div class="fila"><i class="raya"></i><div class="cerebro">${L.cerebro}</div><i class="raya"></i></div>`;
const cita=x=>`<div class="cita">${x.hora?`<p class="hora">${x.hora}</p>`:''}<p class="dia">${br(x.dia)}</p>${x.lugar?`<p class="lugar">${br(x.lugar)}</p>`:''}</div>`;
// semestres con cronograma: el que va en curso y los pasados, que son los que tienen su texto «cronograma.AÑO-SEMESTRE»
const crono=()=>[CAL.semestre,...TEXTO.nombres().map(k=>k.match(/^cronograma\.(\d{4}-[12])$/)?.[1]).filter(x=>x&&x!=CAL.semestre&&D.some(s=>semestre(s)==x)).sort().reverse()];let cual=CAL.semestre;
// tabla de un semestre pasado: las sesiones que se dieron, por tema y en orden de fecha
function dadas(x){const S=D.filter(s=>semestre(s)==x).reverse();return CAL.temas.map(t=>[t,S.filter(s=>s.seccion==t)]).filter(([,v])=>v.length).map(([t,v])=>`<tbody><tr class="parte"><th colspan="4" scope="rowgroup">${t}</th></tr>${v.map(s=>fila(['',s.titulo,s.fecha,s.tipo,s.expo,s.id])).join('')}</tbody>`).join('')}
function plan(){const ya=cual!=CAL.semestre,cabeza='<thead><tr><th>Sesión</th><th>Fecha</th><th>Tipo</th><th>Expositor</th></tr></thead>',intro=x=>`<p class="intro">${x}</p>`;return ya?TEXTO.parrafos('cronograma.'+cual).map(intro).join('')+`<table class="tabla pasado">${cabeza}${dadas(cual)}</table>`
 :`${intro(CAL.intro+(CAL.guia?` <a href="${CAL.guia[1]}" target="_blank" rel="noopener">${CAL.guia[0]}</a>.`:''))}
${intro(tx('cronograma.horario'))}${cita(CAL)}
${intro(tx('cronograma.nota'))}
<table class="tabla">${cabeza}<tbody>${filas()}</tbody></table>`}
function cronograma(){return `<div class="papel ses">${polvo}
<main style="padding:clamp(34px,4vw,60px) var(--m) var(--aire)"><div class="enc crono"><h1 aria-label="Cronograma">${dib('CRONOGRAMA')}</h1>${FILA}
<div class="semestre" role="group" aria-label="Semestre">${crono().map(x=>`<button type="button" data-plan="${x}" aria-pressed="${x==cual}">${x}</button>`).join('')}</div>
<div id="plan">${plan()}</div></div></main></div>`}
// un espacio por proyecto. Su texto, su equipo y sus videos están en contenido/textos.txt: «proyecto.rag», «proyecto.rag.equipo», «proyecto.divulgacion.videos»
const PROYECTOS={'proyecto-rag':['RAG','g:RAG'],'proyecto-electroencefalografo':['Electroencefalógrafo','g:Electroencefalógrafo'],'proyecto-divulgacion':['Divulgación','g:Divulgación'],'proyecto-senas':['Señas','g:Señas']};
// nombre, carrera, carrera en inglés y foto (sin foto van las iniciales)
const equipo=L=>`<ul class="equipo">${L.map(([n,c,en,f])=>`<li><div class="cara">${f&&I['m-'+f]?`<img src="${I['m-'+f]}" alt="" loading="lazy" decoding="async">`:`<span aria-hidden="true">${n.split(' ').slice(0,2).map(x=>x[0]).join('')}</span>`}<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" pathLength="1"/></svg></div><b>${n}</b><i>${ingles&&en||c||''}</i></li>`).join('')}</ul>`;
// código o dirección del video, fecha, título y título en inglés. Aquí queda la miniatura quieta: varios reproductores a la vez pesan mucho
const videos=L=>`<div class="catalogo videos">${L.map(([u,f,t,en])=>[u.match(/(?:^|v=|be\/|live\/|embed\/|shorts\/)([\w-]{11})(?![\w-])/)?.[1],f,ingles&&en||t]).filter(v=>v[0]&&v[2]).map(([y,f,t],i)=>`<section><div class="video" data-yt="${y}" data-quieto style="background-image:url(${I['losa'+(i%4+1)]})"><img class="quieta" alt=""><a href="https://www.youtube.com/watch?v=${y}" target="_blank" rel="noopener" aria-label="${t}"><span class="boton">Ver en YouTube</span></a></div><h2>${t}</h2>${/^\d{4}-\d\d-\d\d$/.test(f)?`<p><time datetime="${f}">${fecha(f).replace(/^\S+ /,'')} de ${f.slice(0,4)}</time></p>`:''}</section>`).join('')}</div>`;
function proyecto(id){const [nombre,titulo]=PROYECTOS[id],k=id.replace('-','.'),E=TEXTO.lista(k+'.equipo'),V=TEXTO.lista(k+'.videos');return `<main class="papel espacio proy">${polvo}
<div class="lona"><h1 aria-label="${nombre}">${tt(titulo,560)}</h1></div><div class="cinta">${FILA}</div>
${TEXTO.parrafos(k).map(x=>`<p class="intro">${x}</p>`).join('')}${E.length?equipo(E):''}${V.length?videos(V):''}${E.length||V.length?'':'<p class="accion"><a class="boton" href="#participar">¿Cómo participar?</a></p>'}</main>`}
const par=k=>TEXTO.partes(k).map((x,i)=>i?`<i>${x}</i>`:`<b>${x}</b>`).join('');
// el nombre de una cuenta es el final de su dirección
const cuenta=k=>'@'+tx('enlace.'+k).replace(/\/+$/,'').split('/').pop().replace(/^@/,'');
function participar(){return `<main class="papel espacio proy">${polvo}
<div class="lona"><h1 aria-label="¿Cómo participar?">${tt('g:¿Cómo|c:participar?',430)}</h1></div>
<div class="contacto"><p class="grande">${tx('participar.intro')}</p>
<ul class="datos"><li><span class="rot oro">Sesiones</span><b>${tr(CAL.dia).replace('|',' ')}, ${CAL.hora}</b>${CAL.inicio?`<i>${CAL.inicio}</i>`:''}</li>
<li><span class="rot oro">Lugar</span>${par('participar.lugar')}</li>
<li><a href="${tx('enlace.whatsapp')}" target="_blank" rel="noopener"><span class="rot oro">WhatsApp</span>${par('participar.whatsapp')}</a></li>
<li><a href="${tx('enlace.instagram')}" target="_blank" rel="noopener"><span class="rot oro">Instagram</span><b>${cuenta('instagram')}</b><i>Abrir</i></a></li></ul></div></main>`}
const JUEGOS=window.JUEGOS;
// muestra de unas diapositivas o de un playground: el video, si lo hay, o solo la imagen
const muestra=(img,vid)=>window.VIDEOS[vid]?`<video muted loop playsinline preload="none" poster="${I[img]}" src="${window.VIDEOS[vid]}"></video>`:I[img]?`<img src="${I[img]}" alt="" loading="lazy" decoding="async">`:'';
// los playgrounds propios viven en playgrounds/<clave>/: se abren en su página y, los que llevan "hogar", también corren dentro de la portada
const CASA=window.CASA||'',propio=u=>!/^https?:/.test(u),abreJuego=u=>propio(u)?CASA+u+(ingles?'?lang=en':''):u;
const juego=([k,,,u])=>`<a class="pres" href="${abreJuego(u)}" target="_blank" rel="noopener">${muestra('j-'+k,'j-'+k)}<span class="boton">Abrir el playground</span></a>`;
function playgrounds(){return `<div class="papel espacio ses pg">${polvo}
<main style="padding:clamp(34px,4vw,60px) 0 0"><header class="enc"><h1 aria-label="Playgrounds">${window.TITULO_JUEGOS}</h1>${FILA}${TEXTO.parrafos('playgrounds.intro').map(x=>`<p class="intro">${x}</p>`).join('')}</header>
<div class="catalogo">${JUEGOS.map(j=>`<section>${juego(j)}<h2>${j[1]}</h2><p>${j[2]}</p></section>`).join('')}</div></main></div>`}
// un flyer horizontal llena la tarjeta vertical y muestra la parte elegida en «encuadre»
const encuadre=s=>s.encuadre?` style="height:100%;object-fit:cover;object-position:${s.encuadre} 50%"`:'';
// lo que puede tener una sesión, además del flyer: nombre en el filtro, símbolo y cómo se sabe
const COSAS={grabacion:['Grabación','<circle cx="12" cy="12" r="9.2"/><path d="M9.8 8.1L16 12L9.8 15.9Z"/>',s=>s.youtube],diapositivas:['Diapositivas','<path d="M3 4.5H21V16H3ZM12 16V20.5M7.5 20.5H16.5"/>',s=>s.html],playground:['Playground','<path d="M3 7H10.4M15.6 7H21M3 17H6.4M11.6 17H21"/><circle cx="13" cy="7" r="2.6"/><circle cx="9" cy="17" r="2.6"/>',s=>s.juegos.length]};
const signo=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${COSAS[k][1]}</svg>`,tiene=(s,k)=>!k||COSAS[k][2](s);
// semestre elegido (o «todas») y cosa elegida en el filtro
let cosa='';const elegidas=(x=sem,k=cosa)=>pasadas().filter(s=>(x=='todas'||semestre(s)==x)&&tiene(s,k));
function rejilla(){return elegidas().map(s=>{const t=Object.keys(COSAS).filter(k=>tiene(s,k));return `<a class="tarjeta" href="#sesion-${s.id}" data-id="${s.id}"><div class="marco">${s.canvas.length?`<img loading="lazy" decoding="async" ${fuentes(s.canvas[0],'(max-width:700px) 40vw,(max-width:1100px) 32vw,25vw')}${encuadre(s)} alt="">`:losa(s)}</div><time class="sob" datetime="${s.fecha}">${sem=='todas'?`${fecha(s.fecha).replace(/^\S+ /,'')} de ${s.fecha.slice(0,4)}`:fecha(s.fecha)}</time><h3 class="sob">${s.titulo}</h3>${t.length?`<ul class="tiene">${t.map(k=>`<li title="${COSAS[k][0]}"${k==cosa?' class="es"':''}>${signo(k)}<span>${COSAS[k][0]}</span></li>`).join('')}</ul>`:''}</a>`}).join('')}
// botones de semestre y de filtro: no se puede elegir una combinación que no tenga sesiones
const mandos=()=>`<div class="sem" role="group" aria-label="Semestre">${[...semestres(),'todas'].map(x=>`<button type="button" data-sem="${x}" aria-pressed="${x==sem}"${elegidas(x).length?'':' disabled'}>${x=='todas'?'Todas':x}</button>`).join('')}</div><div class="filtro" role="group" aria-label="Mostrar solo las sesiones que tienen">${Object.keys(COSAS).map(k=>`<button type="button" data-cosa="${k}" aria-pressed="${k==cosa}"${elegidas(sem,k).length?'':' disabled'}>${signo(k)}<span>${COSAS[k][0]}</span></button>`).join('')}</div>`;
// la sesión que viene o, si no hay ninguna programada, el aviso de contenido/receso.json: «semana» si el cronograma va en curso
// (con la fecha de su siguiente fila) y «semestre» si no
function bloqueProxima(){const s=proxima(),R=window.RECESO.semestre,hoy=ahora().slice(0,10),filas=CAL.filas.filter(f=>f[2]&&!festivo(f)).sort((a,b)=>a[2]<b[2]?-1:1),sigue=filas.some(f=>f[2]<hoy)&&filas.find(f=>f[2]>=hoy),tam='(max-width:900px) 60vw,27vw';const mide=k=>`width="540" height="${(window.ALTOS||{})[k]||675}"`;let x=R,af=`<img ${mide(R.flyer)} decoding="async" ${fuentes(R.flyer,tam)} alt="${R.alt}">`;
if(s){x={hora:s.hora,dia:fecha(s.fecha).replace(' ','|'),lugar:tr(s.lugar).replace(', ',',|'),texto:s.desc};af=`<a href="#sesion-${s.id}" data-id="${s.id}" aria-label="${s.titulo}">${s.canvas.length?`<img ${mide(s.canvas[0])} decoding="async" ${fuentes(s.canvas[0],tam)}${encuadre(s)} alt="Afiche de la sesión ${s.titulo}">`:losa(s)}</a>`}
else if(sigue){const S=window.RECESO.semana;x={hora:CAL.hora,dia:fecha(sigue[2]).replace(' ','|'),lugar:CAL.lugar,texto:S.texto};af=`<div class="hueco">${fondoLosa(1,S.tarjeta)}</div>`}
return `<section class="prox"><div class="prox-t"><h2>${tx('sesiones.proxima')}</h2>${cita(x)}${x.texto?`<p class="texto">${junta(tr(x.texto))}</p>`:''}</div>${af}</section>`}
function sesiones(){return `<div class="papel ses">${polvo}
<main style="padding:clamp(34px,4vw,60px) var(--m) var(--aire)"><header class="enc"><h1 aria-label="Sesiones">${dib('ENCABEZADO')}</h1>${FILA}${TEXTO.parrafos('sesiones.intro').map(x=>`<p class="intro">${x}</p>`).join('')}</header>
${bloqueProxima()}
<div class="anteriores"><h2 class="sob">${tx('sesiones.anteriores')}</h2>${mandos()}</div><div class="rejilla" id="sesiones-lista">${rejilla()}</div></main></div>`}
function detalle(id){const s=D.find(x=>x.id==id);if(!s)return sesiones();const k=D.indexOf(s),sig=D[k-1],ant=D[k+1],c=s.canvas;
const rot=`<div class="esquinas mono"><span>${s.tipo}</span>${![s.tipo,s.tipo+'s',s.tipo+'es'].includes(s.seccion)?`<span>${s.seccion}</span>`:''}<span>${fecha(s.fecha)} de ${s.fecha.slice(0,4)}</span></div>`,
titulo=`<div class="lona"><h1 aria-label="${s.titulo}">${tt(window.TITULOS_SESION[s.id],innerWidth<900?400:360)}</h1></div>`,
// el enlace de las sesiones virtuales y el nombre de quien expone solo aparecen si existen
texto=`<div class="datos-ses">${s.desc?`<p class="desc">${s.desc}</p>`:''}${s.enlace?`<p class="mono"><a href="${s.enlace}" target="_blank" rel="noopener">${s.enlace.replace(/^https?:\/\//,'')}</a></p>`:''}${s.expo?`<p class="mono">${s.expo.replace(/, ([^,]*)$/,ingles?' and $1':' y $1')}</p>`:''}</div>`,
grab=s.youtube&&`<section><h2>Grabación</h2><div class="video" data-yt="${s.youtube}" style="background-image:url(${I['losa'+[4,1,2,1][n(s)-1]]})"><img class="quieta" alt=""><a href="https://www.youtube.com/watch?v=${s.youtube}" target="_blank" rel="noopener" aria-label="Ver la grabación en YouTube"><span class="boton">Ver en YouTube</span></a></div></section>`,
pres=s.html&&`<section><h2>Presentación</h2><a class="pres"${s.prev?'':` style="background-image:url(${I['losa'+n(s)]})"`} href="${s.html}" target="_blank" rel="noopener">${muestra('p-'+s.prev,s.prev)}<span class="boton">Abrir la presentación</span></a></section>`,
jg=s.juegos.map(k=>JUEGOS.find(j=>j[0]==k)).map(j=>`<section><h2>Playground</h2>${juego(j)}</section>`).join(''),cuantos=!!grab+!!pres+!!jg;
return `<div class="papel">${polvo}
<main style="padding:0 var(--m) var(--aire)"><a class="volver" href="#sesiones" aria-label="Volver a Sesiones"><svg viewBox="0 0 64 30" aria-hidden="true"><path pathLength="1" d="M61 14.2C45 16.6 24 13 4 15.4"/><path pathLength="1" d="M17.5 3.2C13 8 8.6 12 3.6 15.4C9.4 18.4 14.6 22 19 26.8"/></svg></a><article>
${c.length?`<div class="ficha"><div>${rot.replace('esquinas','esquinas arriba')}<button class="afiche" aria-label="Ampliar el afiche"><img id="af" src="${I[c[0]]}" alt="Afiche de la sesión ${s.titulo}"></button>${c.length>1?`<div class="tira">${c.map((x,i)=>`<button data-af="${x}" aria-pressed="${!i}" aria-label="Lámina ${i+1}"><img loading="lazy" decoding="async" src="${MINI[x]||I[x]}" alt=""></button>`).join('')}</div>`:''}</div><div class="lado">${rot}${titulo}${texto}</div></div>`:`<div class="sin-afiche">${rot}${titulo}${texto}</div>`}
${cuantos?`<div class="medios${cuantos>1?'':' uno'}">${grab||''}${pres||''}${jg}</div>`:''}</article>
<div class="vecinas">${ant?`<a href="#sesion-${ant.id}"><span class="rot">Sesión anterior</span><b>${may(tr(ant.titulo))}</b></a>`:''}${sig?`<a class="der" href="#sesion-${sig.id}"><span class="rot">Sesión siguiente</span><b>${may(tr(sig.titulo))}</b></a>`:''}</div></main></div>`}
// lleva cada título al ancho de su caja, como en las láminas
// (se mide todo junto y se escribe todo junto: así el navegador acomoda la página dos veces y no una por título)
function ajusta(){const lema=$('.lema'),tit=$('.titulo');if(lema){const w=tit.clientWidth*1.012,n=lema.textContent.length-1;lema.style.fontSize=w*.037+'px';lema.style.letterSpacing='0';lema.style.width='max-content';const e=(w-lema.offsetWidth)/n;lema.style.letterSpacing=e+'px';lema.style.marginRight=-e+'px'}
 const T=[...document.querySelectorAll('.tt')].map(t=>{const en=s=>!!t.closest(s);return{t,losa:en('.losa'),lona:en('.lona'),f:en('.sobre')?.84:en('.losa')?1:en('.lado')?.9:en('.lona')?.92:.95,tope:en('.lado')?.42:en('.proy')?.36:en('.sin-afiche')?.4:.56,q:0}});
 for(const o of T)o.w=o.t.parentElement.clientWidth-(o.losa?parseFloat(getComputedStyle(o.t.parentElement).paddingLeft)*2:0);
 for(const o of T)o.t.style.fontSize='100px';
 for(const o of T)o.q=Math.min(+o.t.dataset.max,100*o.w*o.f/Math.max(...[...o.t.children].map(e=>e.offsetWidth-(/^e\b/i.test(e.className)?parseFloat(getComputedStyle(e).letterSpacing):0))));
 for(const o of T)o.t.style.fontSize=o.q+'px';
 const altas=T.filter(o=>o.lona);for(const o of altas)o.h=o.t.offsetHeight/(innerHeight*o.tope);for(const o of altas)if(o.h>1)o.t.style.fontSize=(o.q/=o.h)+'px';
 const pa=T.filter(o=>o.t.parentElement.matches('.capas'));if(pa[1]){const m=Math.min(...pa.map(o=>o.q));for(const o of pa)o.t.style.fontSize=m+'px'}}
let an=innerWidth;addEventListener('resize',()=>{if(innerWidth!=an){an=innerWidth;ajusta()}});Promise.allSettled(['League Gothic','Manufacturing Consent','Pinyon Script'].map(f=>document.fonts.load('40px "'+f+'"'))).then(ajusta);
// El logo de la portada se vuelve el de la barra: cada letra interpola sus curvas de Bézier con el avance t del scroll
const H=$('#barra'),V=$('#vivo'),trazos=window.METAMORFOSIS.map(([c])=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('class',c);V.firstElementChild.append(p);return p});
const enlaces=[...H.querySelectorAll('nav>*')],rotulo=a=>a.firstElementChild?.matches('.abre')?a.firstElementChild:a,suave=x=>(x=Math.max(0,Math.min(1,x)))*x*(3-2*x),mezcla=(a,b,t)=>a+(b-a)*t;
// celular: tres líneas que abren un menú vertical con los mismos botones; los que tienen lista llevan una flechita
H.insertAdjacentHTML('beforeend',`<div class="panel" id="panel"><a class="sello" href="#inicio" aria-label="AtarraIA, inicio">${L.marca}</a><div class="lineas">${enlaces.filter(a=>!a.matches('.idioma')).map((a,i)=>{const r=rotulo(a),n=`<span class="rp" data-id="${r.dataset.id||a.hash.slice(1)}"><span>${r.textContent}</span></span>`;return `<div class="linea" style="--k:${i}">${r===a?`<a href="${a.hash}">${n}</a>`:`<button type="button" aria-expanded="false" aria-controls="sub-${r.dataset.id}">${n}<svg class="flechita" viewBox="0 0 24 14" aria-hidden="true"><path d="M2 2.5L12 11.5L22 2.5"/></svg></button><div class="sub" id="sub-${r.dataset.id}"><div>${$('.hoja',a).innerHTML}</div></div>`}</div>`}).join('')}<div class="linea" style="--k:6"><button type="button" class="idioma"></button></div></div></div><button type="button" class="rayas" aria-label="Menú" aria-expanded="false" aria-controls="panel"><i></i><i></i><i></i></button>`);
const rayas=$('.rayas',H),panel=$('.panel',H),rotulos=[...enlaces.map(rotulo),...panel.querySelectorAll('.rp')];
function abrePanel(si){if(si==H.classList.contains('con-panel'))return;H.classList.toggle('con-panel',si);rayas.setAttribute('aria-expanded',si);panel.querySelectorAll('.linea>button:not(.idioma)').forEach(b=>pliega(b,false));if(si){panel.scrollTop=0;activa=null;tacha()}}
function pliega(b,si){b.setAttribute('aria-expanded',si);b.parentElement.classList.toggle('suelta',si)}
rayas.addEventListener('click',()=>abrePanel(!H.classList.contains('con-panel')));
panel.addEventListener('click',e=>{const b=e.target.closest('.linea>button');if(b&&b.matches('.idioma'))abrePanel(false);else if(b){const si=b.getAttribute('aria-expanded')!='true';panel.querySelectorAll('.linea>button:not(.idioma)').forEach(o=>pliega(o,o==b&&si))}else if(e.target.closest('a'))abrePanel(false)});
addEventListener('pointerdown',e=>{if(!H.contains(e.target))abrePanel(false)});addEventListener('keydown',e=>{if(e.key=='Escape'&&H.classList.contains('con-panel')){abrePanel(false);rayas.focus()}});
matchMedia('(min-width:901px)').addEventListener('change',()=>{abrePanel(false);activa=null;tacha()});
let t=null,altura=innerHeight,arriba=0,cajas=null,cuadro=0,antes=0,tp=null;const velo=$('.velo',H),ancho=matchMedia('(min-width:901px)'),TACTIL=matchMedia('(max-width:900px),(hover:none) and (pointer:coarse)');
// el fondo del menú va aparte, detrás del logo: así no lo tapa cuando el menú sube para abrir una lista
H.before(velo);
// dónde va la página: se lee una sola vez por movimiento, porque preguntarlo obliga al navegador a acomodarla
const leeY=()=>arriba=scrollY;
function mide(){tp=null;altura=innerHeight;leeY();velo.style.height=H.offsetHeight+42+'px';enlaces.forEach(a=>a.style.transform='');const m=$('.marca',H).getBoundingClientRect(),g=$('.titulo'),q=g&&g.getBoundingClientRect(),W=document.documentElement.clientWidth,ancha=W>900;
 // sitio de cada enlace en la portada: todos en fila y centrados; se separan en dos grupos cuando sube el logo
 const r=enlaces.map(a=>a.getBoundingClientRect()),sep=Math.min(40,W*.028),aire=enlaces.map(a=>parseFloat(getComputedStyle(a).marginLeft)||0);let x=(W-r.reduce((s,q,i)=>s+q.width+aire[i],sep*(r.length-1)))/2;const dx=r.map((q,i)=>{x+=aire[i];const d=ancha?x-q.left:0;x+=q.width+sep;return d})
 cajas={m:{x:m.left,y:m.top,k:m.width/142.1},g:g?{x:q.left,y:q.top+scrollY,k:q.width/204.24}:cajas&&cajas.g||{x:W*.27,y:innerHeight*.25,k:W*.46/204.24},dx,dy:ancha?Math.min(48,innerHeight*.045):0};prepara()}
// tachón de marcador sobre la sección activa; cada enlace rota entre los suyos y cada vez se vuelve a trazar
const TACHO={inicio:[5,0,9],sesiones:[7,4],cronograma:[1,2],proyectos:[8,6,3],participar:[1,2],mas:[4,7]},vez={};let activa=null;
enlaces.map(rotulo).forEach(a=>a.innerHTML=`<span>${a.textContent}</span>`);
// textos de la barra en el idioma actual, y el botón que lo cambia
const letreros=(()=>{const o=[],w=document.createTreeWalker(H,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode;if(n.data.trim()&&!n.parentElement.closest('.idioma'))o.push([n,n.data.trim()])}return o})(),avisos=[...H.querySelectorAll('[aria-label]')].map(e=>[e,e.getAttribute('aria-label')]);
function rotula(){document.documentElement.lang=ingles?'en':'es';letreros.forEach(([n,x])=>n.data=tr(x));avisos.forEach(([e,x])=>e.setAttribute('aria-label',tr(x)));
 H.querySelectorAll('.idioma').forEach(b=>{const corto=b.closest('nav');(b.firstElementChild||b).textContent=corto?(ingles?'ES':'EN'):(ingles?'Español':'English');b.lang=ingles?'es':'en';b.setAttribute('aria-label',ingles?'Ver la página en español':'View this page in English')})}
rotula();
// la traducción solo se descarga cuando hace falta: al acercarse al botón o al tocarlo
let baja=null;const traeIngles=()=>window.EN?Promise.resolve():baja||(baja=new Promise((si,no)=>{const s=document.createElement('script');s.src=window.RUTA_INGLES;s.onload=si;s.onerror=()=>{baja=null;no()};document.head.append(s)}));
for(const n of ['pointerover','focusin'])H.addEventListener(n,e=>{if(e.target.closest('.idioma'))traeIngles().catch(()=>{})});
H.addEventListener('click',async e=>{if(!e.target.closest('.idioma'))return;try{await traeIngles()}catch{return}const pasa=()=>{ingles=!ingles;try{localStorage.setItem('atarraia-idioma',ingles?'en':'es')}catch{}
  try{const u=new URL(location.href);ingles?u.searchParams.set('lang','en'):u.searchParams.delete('lang');history.replaceState(history.state,'',u)}catch{}
  const v=vista;rotula();sitio[v]=scrollY;vista='';activa=null;ir(v,true)};if(!document.startViewTransition)return pasa();const vt=document.startViewTransition(pasa);for(const q of [vt.ready,vt.finished])q.catch(()=>{})});
// (los botones que no se ven, los del menú cerrado del celular o los de computador en el celular, se marcan pero no se dibujan)
const seVe=a=>a.closest('.panel')?H.classList.contains('con-panel'):ancho.matches;
function tacha(){let q=vista=='inicio'?'':vista.replace(/^sesion-.*/,'sesiones').replace(/^proyecto-.*/,'proyectos').replace('playgrounds','mas');if(!q&&Q&&Q.ini-arriba<altura*.42)q='inicio';
 if(q===activa)return;activa=q;rotulos.forEach((a,n)=>{const id=a.dataset.id||a.hash.slice(1),si=id==q,v=$('svg',a);if(si){a.setAttribute('aria-current',vista=='inicio'?'true':'page');if(!seVe(a))return v&&v.remove();const L=TACHO[id],k=vez[id]=(vez[id]??-1)+1,z=window.TACHONES[L[k%L.length]];if(v)v.remove();
  a.insertAdjacentHTML('beforeend',`<svg class="tachon" viewBox="${z.vb.join(' ')}" preserveAspectRatio="none" aria-hidden="true" style="height:${Math.min(2.5,1.3+z.vb[3]/z.vb[2]*2).toFixed(2)}em"><mask id="tm-${n}-${k}" maskUnits="userSpaceOnUse" x="${z.vb[0]-60}" y="${z.vb[1]-60}" width="${z.vb[2]+120}" height="${z.vb[3]+120}"><path class="guia g0" pathLength="1" d="${z.g}" style="stroke-width:${z.a}"/></mask><path mask="url(#tm-${n}-${k})" d="${z.d}"/></svg>`)}
  else{a.removeAttribute('aria-current');if(v){v.classList.add('sale');setTimeout(()=>v.remove(),260)}}})}
const meta=()=>vista=='inicio'?Math.min(1,Math.max(0,arriba/(altura*.58))):1;
// las curvas de cada letra, en un solo arreglo por letra: el camino se arma sin crear objetos
const LETRAS=window.METAMORFOSIS.map(([,a,b])=>a.map((s,j)=>({n:s.length,a:Float32Array.from(s,(v,i)=>v/(i%2?63.5:204.24)),b:Float32Array.from(b[j],(v,i)=>v/(i%2?12.4:142.1))})));
let veloA=-1;function pintaVelo(){const v=Math.round((vista=='inicio'?suave((t-.72)/.28):suave(arriba/90))*100)/100;if(v!=veloA)velo.style.opacity=veloA=v}
/* Mientras el logo viaja, las letras se dibujan en un lienzo que ya está listo en la tarjeta gráfica: el navegador no tiene que volver a acomodar ni a pintar la página en cada cuadro.
   Cuando se detiene, vuelven a ser el dibujo vectorial, en el mismo sitio */
const lz=document.createElement('canvas'),lx=lz.getContext('2d');lz.width=lz.height=1;V.append(lz);let enLienzo=false,calmado=0,tintas=null,sucio=null;const BORDE=6;
function prepara(){const{m,g}=cajas;if(vista!='inicio'&&lz.width<2)return;const k=lz.k=Math.min(3,devicePixelRatio||1),w=Math.ceil(Math.max(g.k*204.24,m.k*142.1)*k)+2*BORDE+2,h=Math.ceil(Math.max(g.k*63.5,m.k*12.4)*k)+2*BORDE+2;
 if(lz.width!=w||lz.height!=h){lz.width=w;lz.height=h;sucio=null}lz.style.width=w/k+'px';lz.style.height=h/k+'px'}
function limpia(){if(sucio){lx.setTransform(1,0,0,1,0,0);lx.clearRect(...sucio);sucio=null}}
function letras(){const{m,g}=cajas,e=t*t*(3-2*t)*.55+t*.45,f=suave((t-.12)/.88),kx=mezcla(g.k*204.24,m.k*142.1,e),X=mezcla(g.x+g.k*102.12,m.x+m.k*71.05,e)-kx/2,Y=mezcla(g.y,m.y,e),alto=mezcla(g.k*63.5,m.k*12.4,e);
 // el lienzo mide lo que el título grande y se mueve de a píxeles enteros: así las letras quedan igual de nítidas
 if(enLienzo){const k=lz.k,x=Math.floor(X*k)-BORDE,y=Math.floor(Y*k)-BORDE;tintas??=trazos.map(p=>getComputedStyle(p).fill);limpia();lz.style.transform=`translate(${x/k}px,${y/k}px)`;lx.setTransform(kx*k,0,0,alto*k,X*k-x,Y*k-y);
  LETRAS.forEach((l,i)=>{lx.fillStyle=tintas[i];lx.beginPath();for(const{n,a,b}of l){const v=j=>a[j]+(b[j]-a[j])*f;lx.moveTo(v(0),v(1));for(let j=2;j<n;j+=6)lx.bezierCurveTo(v(j),v(j+1),v(j+2),v(j+3),v(j+4),v(j+5));lx.closePath()}lx.fill()});sucio=[0,0,Math.ceil(kx*k)+2*BORDE+2,Math.ceil(alto*k)+2*BORDE+2];return}
 LETRAS.forEach((l,i)=>{let d='';for(const{n,a,b}of l){for(let k=0;k<n;k+=2)d+=(k==0?'M':k%6==2?'C':' ')+Math.round((X+(a[k]+(b[k]-a[k])*f)*kx)*20)/20+' '+Math.round((Y+(a[k+1]+(b[k+1]-a[k+1])*f)*alto)*20)/20;d+='Z'}trazos[i].setAttribute('d',d)})}
function viaja(){clearTimeout(calmado);calmado=0;if(enLienzo||lz.width<2||document.body.matches('.con-letras,.sin-letras'))return;enLienzo=true;V.classList.add('anda');H.classList.add('anda')}
function asienta(){clearTimeout(calmado);calmado=0;if(!enLienzo)return;enLienzo=false;letras();limpia();V.classList.remove('anda');H.classList.remove('anda');
 // fuera de la portada el lienzo no hace falta: se devuelve su memoria
 if(vista!='inicio')lz.width=lz.height=1}window.ASIENTA=asienta;
let lema=null,barca=null;
function pinta(){pintaVelo();if(t===tp)return;tp=t;const{dx,dy}=cajas;letras();
 if(ancho.matches){const u=1-suave(t/.62);enlaces.forEach((a,i)=>a.style.transform=u?`translate(${(dx[i]*u).toFixed(2)}px,${(dy*u).toFixed(2)}px)`:'')}
 H.classList.toggle('lista-ya',t>.9);const quieto=solo&&vista=='inicio'&&t<.6;V.classList.toggle('oculto',quieto);H.classList.toggle('tenue',quieto);
 if(!lema?.isConnected){lema=$('.lema');barca=$('.pescador')}if(lema){const a=1-suave(t/.15),b=1-suave((t-.15)/.5);if(lema.o!==a)lema.style.opacity=lema.o=a;if(barca.o!==b)barca.style.opacity=barca.o=b}}
function anda(ahora){viaja();if(window.GRAFO&&GRAFO.listo)GRAFO.espera();const dt=Math.min(.1,(ahora-antes)/1000||.016);antes=ahora;const q=meta();t=t+(q-t)*(1-Math.exp(-dt*11));if(Math.abs(q-t)<.0004)t=q;pinta();if(t==q){cuadro=0;calmado=setTimeout(asienta,160)}else cuadro=requestAnimationFrame(anda)}
function mueve(){if(t!==null&&t===tp&&meta()===t)return pintaVelo();if(!cuadro){antes=performance.now();cuadro=requestAnimationFrame(anda)}}
addEventListener('animationend',e=>{if(e.animationName=='sube2')e.target.classList.remove('sube')});
// al terminar de dibujarse, el trazo queda sin máscara
addEventListener('animationend',e=>{if(e.animationName!='traza-guia')return;const m=e.target.closest('mask');m.listos=(m.listos||0)+1;if(m.listos<m.children.length)return;document.querySelectorAll(`[mask="url(#${m.id})"]`).forEach(g=>{g.dataset.mask=g.getAttribute('mask');g.removeAttribute('mask')})});
addEventListener('scroll',()=>{movida=performance.now();leeY();mueve();tacha()},{passive:true});let anC=innerWidth;addEventListener('resize',()=>{const w=innerWidth!=anC;if(!w&&TACTIL.matches)return;anC=innerWidth;tantea();mide();mueve();centra();if(Q){frena();Q.pista.scrollLeft=marcada*Q.pista.clientWidth}});document.fonts.ready.then(()=>{tantea();mide();mueve();centra()});
const ESPACIOS={__proto__:null,inicio,sesiones,cronograma,participar,playgrounds};for(const id in PROYECTOS)ESPACIOS[id]=()=>proyecto(id);let vista='',ruta='';
// aparición de los elementos al entrar en pantalla, escalonada por columna
// parte un párrafo en renglones para que cada uno suba desde su propia línea; al terminar vuelve a quedar como estaba
function renglones(p){if(!p.matches('.grande>p,.prox .texto')||p.querySelector('a'))return;const html=p.innerHTML,u=[],g=document.createRange();
 p.childNodes.forEach(n=>{if(n.nodeType==1)return u.push([n.getBoundingClientRect(),n.textContent]);if(n.nodeType==3)for(const m of n.data.matchAll(/\S+/g)){g.setStart(n,m.index);g.setEnd(n,m.index+m[0].length);u.push([g.getBoundingClientRect(),m[0]])}});
 const L=[];let y=null;u.forEach(([q,x])=>{const c=q.top+q.height/2;if(y===null||Math.abs(c-y)>q.height*.5){L.push([]);y=c}L[L.length-1].push(x)});
 p.classList.add('partido');p.replaceChildren(...L.flatMap((l,i)=>{const s=document.createElement('span');s.className='ren';s.style.animationDelay=`calc(var(--d,0s) + ${(i*.075).toFixed(3)}s)`;const b=document.createElement('s');b.textContent=l.join(' ');b.style.animationDelay=s.style.animationDelay;s.append(b);return i?[' ',s]:[s]}));
 setTimeout(()=>{p.innerHTML=html;p.classList.remove('partido')},2000+L.length*75)}
const ojo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){ojo.unobserve(e.target);if(e.target.matches('.tt')){for(const i of e.target.children)i.classList.add('ve');setTimeout(()=>{for(const i of e.target.children)i.classList.add('ya')},2600)}else{renglones(e.target);e.target.classList.add('ve')}}}),{rootMargin:'99999px 0px -7% 0px'});
// Luz del flyer: pinta detrás de «Próxima sesión» una luz con los colores del flyer que esté puesto (o de su fondo, si no hay flyer).
// Se calcula una sola vez por flyer, en un lienzo muy pequeño; al dibujar la página no usa filtros ni máscaras
// lo pesado (armar los trazos, cargar un playground, calcular la luz) espera a que la página deje de moverse; si no para, igual se hace al rato
let movida=-1e9;const moviendo=()=>performance.now()-movida<140,calma=(f,tope=1200)=>{const ini=performance.now();(function q(){const a=performance.now(),falta=Math.min(140-(a-movida),tope-(a-ini));falta>0?setTimeout(q,falta+4):window.requestIdleCallback?requestIdleCallback(()=>f(),{timeout:250}):setTimeout(f,30)})()};
const LUZ=(()=>{const AN=88,AL=56,hechas=new Map();
// desenfoque suave: tres promedios seguidos a lo ancho y a lo alto (muy parecido a uno gaussiano y mucho más rápido)
function difumina(p){const o=new Float32Array(Math.max(AN,AL));for(let k=0;k<3;k++)for(const [n,m,pn,pm] of [[AN,AL,3,AN*3],[AL,AN,AN*3,3]])for(let f=0;f<m;f++)for(const r of [3,2,3]){const b=f*pm+k;let v=0;
 for(let i=0;i<n;i++)o[i]=p[b+i*pn];for(let i=-r;i<=r;i++)v+=o[Math.max(0,i)];for(let i=0;i<n;i++){p[b+i*pn]=v/(2*r+1);v+=o[Math.min(n-1,i+r+1)]-o[Math.max(0,i-r)]}}}
const respiro=()=>new Promise(si=>calma(si));
async function pinta(im){const lz=document.createElement('canvas'),c=lz.getContext('2d',{willReadFrequently:true});lz.width=AN;lz.height=AL;
 // el flyer ocupa todo el lienzo; de uno horizontal, la parte que se ve
 const w=im.naturalWidth,h=im.naturalHeight,rec=Math.min(w,h*.8),x0=(w-rec)*(parseFloat(im.style.objectPosition)||0)/100;c.drawImage(im,x0,0,rec,h,0,0,AN,AL);
 const d=c.getImageData(0,0,AN,AL),D=d.data,p=new Float32Array(AN*AL*3),peso=new Float32Array(AN*AL*3);
 // los colores vivos pesan más que los blancos y grises, para que las letras del flyer no vuelvan gris la luz
 for(let i=0;i<AN*AL;i++){const j=i*4,u=.008+((Math.max(D[j],D[j+1],D[j+2])-Math.min(D[j],D[j+1],D[j+2]))/255)**1.6;for(let k=0;k<3;k++){p[i*3+k]=D[j+k]*u;peso[i*3+k]=u}}
 await respiro();difumina(p);await respiro();difumina(peso);await respiro();for(let i=0;i<p.length;i++)p[i]/=peso[i];
 // más color y nunca tan clara que estorbe a las letras blancas: un flyer blanco también da una luz oscura
 for(let i=0;i<AN*AL;i++){const L=.3*p[i*3]+.59*p[i*3+1]+.11*p[i*3+2],q=[0,1,2].map(k=>Math.max(0,L+(p[i*3+k]-L)*1.5)),M=Math.max(1,.3*q[0]+.59*q[1]+.11*q[2]),tope=74*(1-Math.exp(-M/52));
  const x=(i%AN+.5)/AN*2-1,y=((i/AN|0)+.5)/AL*2-1,r=Math.min(1,Math.hypot(x,y)),a=r<.3?1:.5+.5*Math.cos(Math.PI*(r-.3)/.7);
  for(let k=0;k<3;k++)D[i*4+k]=q[k]*tope/M;D[i*4+3]=255*a}
 c.putImageData(d,0,0);return{url:lz.toDataURL(),tinta:D.slice()}}
// Neblina: cada bastantes segundos, un pedazo de la luz elegido al azar se enciende apenas y se apaga, con sus mismos colores.
// Se pinta una vez, muy pequeña, y solo se animan su opacidad y su posición; si no se ve, no hace nada
const azar=(a,b)=>a+Math.random()*(b-a),suaviza=x=>(x=Math.min(1,Math.max(0,x)))*x*(3-2*x);
function nubes(){const g=Float32Array.from({length:1024},Math.random),v=(x,y)=>{const X=Math.floor(x),Y=Math.floor(y),a=suaviza(x-X),b=suaviza(y-Y),q=(i,j)=>g[(j&31)*32+(i&31)];return(q(X,Y)*(1-a)+q(X+1,Y)*a)*(1-b)+(q(X,Y+1)*(1-a)+q(X+1,Y+1)*a)*b};return(x,y)=>v(x,y)*.6+v(x*2.1+7,y*2.1+3)*.28+v(x*4.3+1,y*4.3+9)*.12}
function neblina(b,caja,halo,T){const n=document.createElement('canvas'),c=n.getContext('2d');n.className='neblina';n.width=AN;n.height=AL;let reloj=0,viva=null,ve=false,ux=9,uy=9;
 const espera=(a,z)=>{clearTimeout(reloj);reloj=setTimeout(brota,azar(a,z))};
 function brota(){reloj=0;if(!b.isConnected)return ojos.disconnect();if(!ve)return;if(document.hidden)return espera(6e3,12e3);if(moviendo()||document.body.matches('.pesca'))return espera(400,1200);
  const r=halo.getBoundingClientRect(),f=caja.getBoundingClientRect();if(!r.width)return espera(6e3,12e3);let x,y;
  // un sitio con color, que se vea en la pantalla, que no quede detrás del flyer ni junto al anterior
  for(let k=0;k<60;k++){x=azar(.1,.9);y=azar(.1,.9);const j=((y*AL|0)*AN+(x*AN|0))*4,X=r.left+x*r.width,Y=r.top+y*r.height;
   if(T[j+3]>90&&Math.max(T[j],T[j+1],T[j+2])>14&&X>0&&X<innerWidth&&Y>60&&Y<innerHeight&&!(X>f.left&&X<f.right&&Y>f.top&&Y<f.bottom)&&Math.hypot(x-ux,y-uy)>.22)break}
  ux=x;uy=y;const ruido=nubes(),R=azar(.17,.27)*Math.min(r.width,1.5*r.height),an=azar(0,Math.PI),co=Math.cos(an),se=Math.sin(an),d=c.createImageData(AN,AL),D=d.data;
  for(let j=0;j<AL;j++)for(let i=0;i<AN;i++){const o=(j*AN+i)*4,X=((i+.5)/AN-x)*r.width/R,Y=((j+.5)/AL-y)*r.height/R,h=Math.hypot((X*co+Y*se)/1.45,Y*co-X*se);if(h>1.6)continue;
   const a=suaviza((1.05-h+(ruido(X*1.5+16,Y*1.5+16)-.5)*1.5)*.8),M=Math.max(1,.3*T[o]+.59*T[o+1]+.11*T[o+2]),g=Math.min(3,Math.min(112,M*1.55+20)/M);
   D[o]=T[o]*g;D[o+1]=T[o+1]*g;D[o+2]=T[o+2]*g;D[o+3]=T[o+3]*a}
  // solo está en la página mientras se ve: guardada no ocupa memoria de la tarjeta gráfica
  c.putImageData(d,0,0);halo.append(n);const dx=azar(-2.2,2.2),dy=azar(-2.5,2.5);
  viva=n.animate([{opacity:0,transform:`translate(${-dx}%,${-dy}%)`,easing:'cubic-bezier(.45,0,.55,1)'},{opacity:.6,offset:.45,easing:'cubic-bezier(.45,0,.55,1)'},{opacity:0,transform:`translate(${dx}%,${dy}%)`}],azar(8e3,11e3));
  viva.onfinish=()=>{viva=null;n.remove();if(ve)espera(9e3,2e4)}}
 const ojos=new IntersectionObserver(e=>{ve=e.at(-1).isIntersecting;if(!ve){clearTimeout(reloj);reloj=0}else if(!viva&&!reloj)espera(4e3,9e3)});ojos.observe(caja)}
return()=>document.querySelectorAll('.prox:not([data-luz])').forEach(b=>{b.dataset.luz='';const caja=$(':scope>img,:scope>a,:scope>.hueco',b);if(!caja)return;
 let im=caja.matches('img')?caja:$('img',caja);if(!im){const u=$('.losa',caja)?.style.backgroundImage.match(/url\(["']?(.+?)["']?\)/);if(!u)return;im=new Image;im.src=u[1]}
 const pon=async()=>{if(!b.isConnected)return;const k=im.src+(im.style.objectPosition||'');if(!hechas.has(k))hechas.set(k,pinta(im));let luz;try{luz=await hechas.get(k)}catch{return}if(!b.isConnected)return;
  const halo=document.createElement('div'),l=new Image;halo.className='halo';halo.setAttribute('aria-hidden','true');l.className='luz';l.alt='';l.src=luz.url;halo.append(l);b.append(halo);neblina(b,caja,halo,luz.tinta);new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();l.decode().catch(()=>{}).then(()=>l.classList.add('ve'))}},{rootMargin:'0px 0px -25% 0px'}).observe(caja)};
 const va=()=>calma(pon);im.complete&&im.naturalWidth?va():im.addEventListener('load',va,{once:true})})})();
function revela(ya){LUZ();const cols=innerWidth>1100?4:innerWidth>700?3:2;
 document.querySelectorAll('.tarjeta,.lona .tt>i,.dos .tt>i,.prog .tt>i,.dos>.grande>*,.equipo li,.proy .accion,.catalogo section,.contacto>.grande,.invita .barca,.datos li,.fila .cerebro,.intro,.semestre,.tabla tbody tr,.prox h2,.cita,.prox .texto,.prox>img,.prox>a,.hueco,.anteriores,.lista li,.ficha:not(.sola)>*:not(.lado),.lado>.esquinas,.datos-ses>*,.sin-afiche>.esquinas,.medios section>*,.vecinas,.cositas>*,.explora,.esquinas.tres,.invita>*').forEach(e=>{if(e.classList.contains('rv'))return;
  const q=[...e.parentElement.children].indexOf(e);e.style.setProperty('--d',(e.matches('.tarjeta')?q%cols*.08:e.matches('.lista li')?Math.min(q,9)*.045:Math.min(q,4)*.1)+'s');e.classList.add('rv');
  if(ya&&e.getBoundingClientRect().top<innerHeight)e.classList.add('ve','ya');else ojo.observe(e.matches('.tt>i')?e.parentElement:e)})}
// desplazamiento con inercia (Lenis, licencia MIT)
const LERP=.07,lenis=new Lenis({respectReducedMotion:false,naiveDimensions:true,virtualScroll:e=>deLado(e),lerp:LERP,wheelMultiplier:.9,autoRaf:false}),a_y=y=>{if(lenis){lenis.resize();lenis.scrollTo(y,{immediate:true,force:true})}scrollTo({top:y,behavior:'instant'})};
// el reloj de Lenis solo corre mientras hay movimiento: en reposo la página no gasta nada
{let id=0,quedan=0;const late=()=>{quedan=20;if(!id){lenis.time=0;id=requestAnimationFrame(function q(ah){lenis.raf(ah);id=lenis.isScrolling=='smooth'||--quedan>0?requestAnimationFrame(q):0})}},va=lenis.scrollTo.bind(lenis);lenis.scrollTo=(...a)=>{const o=va(...a);late();return o};addEventListener('wheel',late,{passive:true});
 // con el dedo manda el navegador: Lenis no lo escucha, para que la página nunca espere por él; solo se detiene lo que venga andando
 const V=lenis.virtualScroll;for(const[n,f]of[['touchstart',V.onTouchStart],['touchmove',V.onTouchMove],['touchend',V.onTouchEnd]])removeEventListener(n,f);if(!matchMedia('(any-hover:hover)').matches)removeEventListener('wheel',V.onWheel);
 addEventListener('touchstart',()=>{if(lenis.isScrolling=='smooth')lenis.reset()},{passive:true})}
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
/* Trazos: cada uno se pinta en un lienzo siguiendo su guía, y por cuadro solo se toca el pedacito nuevo.
   Al terminar, el lienzo se quita y queda el dibujo vectorial. */
const TRAZO=(()=>{const vivos=new Map(),lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);return c};let id=0,S=null,sx=null;
 const planas=new Map(),aplana=d=>{if(planas.has(d))return planas.get(d);const v=d.match(/-?[\d.]+/g).map(Number),P=[v[0],v[1],0];let l=0;for(let i=2;i+5<v.length;i+=6){const x0=v[i-2],y0=v[i-1],n=Math.max(2,Math.min(10,Math.ceil(Math.hypot(v[i+4]-x0,v[i+5]-y0)/7)));for(let k=1;k<=n;k++){const t=k/n,q=1-t,a=q*q*q,b=3*q*q*t,c=3*q*t*t,e=t*t*t,x=a*x0+b*v[i]+c*v[i+2]+e*v[i+4],y=a*y0+b*v[i+1]+c*v[i+3]+e*v[i+5],j=P.length;l+=Math.hypot(x-P[j-3],y-P[j-2]);P.push(x,y,l)}}const o={P,l};planas.set(d,o);return o};
 // misma aceleración que cubic-bezier(.4,.1,.4,1)
 const ritmo=u=>{if(u<=0)return 0;if(u>=1)return 1;let a=0,b=1,t=u;for(let i=0;i<14;i++){t=(a+b)/2;const q=1-t;3*q*q*t*.4+3*q*t*t*.4+t*t*t<u?a=t:b=t}const q=1-t;return 3*q*q*t*.1+3*q*t*t+t*t*t};
 // separa las piezas (dibujo + guías) y retira las máscaras del documento
 function lee(svg){if(svg._tz)return svg._tz;const z=svg._tz={piezas:[],sobre:[]};svg.querySelectorAll('[mask]').forEach(g=>{const m=svg.querySelector('#'+g.getAttribute('mask').slice(5,-1)),G=[...m.querySelectorAll('.guia')];
   if(!G.length)return z.sobre.push({m,g});g.removeAttribute('mask');m.remove();if($('.mini',g))return;g.style.visibility='hidden';
   z.piezas.push({g,guias:G.map(e=>({...aplana(e.getAttribute('d')),w:parseFloat(e.style.strokeWidth),t0:parseFloat(e.style.getPropertyValue('--t0')),t:parseFloat(e.style.getPropertyValue('--t'))}))})});return z}
 const quita=svg=>{const a=vivos.get(svg);if(a){a.c.remove();vivos.delete(svg)}},muestra=(svg,si)=>lee(svg).piezas.forEach(p=>p.g.style.visibility=si?'':'hidden');
 const escala=(svg,r)=>r.width/svg.viewBox.baseVal.width*Math.min(devicePixelRatio||1,2);
 // lo pesado: el dibujo completo de cada pieza, en un lienzo suelto. Se puede hacer antes, con la página quieta, y sirve para una sola pasada
 function arma(svg,k){const z=lee(svg);if(z.listo&&Math.abs(z.listo.k-k)<1e-6)return z.listo;const B=[1e9,1e9,-1e9,-1e9],pz=z.piezas.map(p=>{const b=p.g.getBBox(),x=b.x-2,y=b.y-2,X=b.x+b.width+2,Y=b.y+b.height+2;B[0]=Math.min(B[0],x);B[1]=Math.min(B[1],y);B[2]=Math.max(B[2],X);B[3]=Math.max(B[3],Y);return{p,x,y,X,Y}});
  const c=lienzo(Math.ceil((B[2]-B[0])*k),Math.ceil((B[3]-B[1])*k));c.className='lienzo-trazo';
  // letras que quedan por delante del trazo: ahí se recorta
  let R=null;if(z.sobre.length){R=lienzo(c.width,c.height);const x=R.getContext('2d');x.setTransform(k,0,0,k,-B[0]*k,-B[1]*k);z.sobre.forEach(({m,g})=>{m.querySelectorAll('path').forEach(q=>{const d=new Path2D(q.getAttribute('d')),a=q.getAttribute('stroke-width');if(a){x.lineWidth=+a;x.lineJoin='round';x.stroke(d)}else x.fill(d)});x.globalCompositeOperation='source-in';const L=new Path2D;g.querySelectorAll('.letras path').forEach(q=>L.addPath(new Path2D(q.getAttribute('d'))));x.fill(L)})}
  const piezas=pz.map(({p,x,y,X,Y})=>{const ox=Math.floor((x-B[0])*k),oy=Math.floor((y-B[1])*k),w=Math.ceil((X-x)*k)+1,h=Math.ceil((Y-y)*k)+1,A=lienzo(w,h),a=A.getContext('2d');a.setTransform(k,0,0,k,-B[0]*k-ox,-B[1]*k-oy);
   p.g.querySelectorAll('path').forEach(q=>{a.fillStyle=getComputedStyle(q).fill;a.fill(new Path2D(q.getAttribute('d')),'evenodd')});if(R){a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='destination-out';a.drawImage(R,-ox,-oy)}
   const M=lienzo(w,h),m=M.getContext('2d');m.setTransform(k,0,0,k,-B[0]*k-ox,-B[1]*k-oy);m.lineCap=m.lineJoin='round';return{ox,oy,w,h,A,M,m,on:false,guias:p.guias.map(g=>({...g,s:0,i:0}))}});
  return z.listo={c,x:c.getContext('2d'),k,B,piezas,ini:0}}
 function dibuja(svg){const z=lee(svg);if(!z.piezas.length)return;quita(svg);const r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;if(!r.width)return muestra(svg,true);muestra(svg,false);
  const a=arma(svg,escala(svg,r)),{c,k,B}=a,e=r.width/vb.width;z.listo=null;c.style.cssText=`width:${(c.width/k*e).toFixed(2)}px;height:${(c.height/k*e).toFixed(2)}px`;svg.after(c);const o=(c.offsetParent||document.body).getBoundingClientRect();c.style.left=(r.left-o.left+(B[0]-vb.x)*e).toFixed(2)+'px';c.style.top=(r.top-o.top+(B[1]-vb.y)*e).toFixed(2)+'px';
  vivos.set(svg,a);if(!id)id=requestAnimationFrame(cuadro)}
 // varios trazos: los que ya están armados salen de una vez; los demás, de a uno por cuadro, para no trabar la página
 const cola=new Set();let turno=0;const sigue=()=>{turno=0;for(const s of cola){cola.delete(s);if(s.isConnected)dibuja(s);break}if(cola.size)turno=requestAnimationFrame(sigue)};
 function pide(L){for(const s of L){if(lee(s).listo)dibuja(s);else cola.add(s)}if(cola.size&&!turno)turno=requestAnimationFrame(sigue)}
 // deja armados los trazos que van a salir después, de a uno y sin afán
 function alista(L){for(const s of L)calma(()=>{if(!s.isConnected||vivos.has(s)||cola.has(s))return;const z=lee(s),r=z.piezas.length&&s.getBoundingClientRect();if(r.width)arma(s,escala(s,r))},4e3)}
 function cuadro(ah){id=0;for(const[svg,a]of vivos){if(!a.c.isConnected){vivos.delete(svg);continue}if(!a.ini)a.ini=ah;const t=(ah-a.ini)/1000,{k,B}=a;let falta=false;
   for(const p of a.piezas){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const g of p.guias){if(g.s>=g.l)continue;falta=true;const s=ritmo((t-g.t0)/g.t)*g.l;if(s<=g.s)continue;const P=g.P;p.m.lineWidth=g.w;p.m.beginPath();const pt=v=>{while(g.i+5<P.length&&P[g.i+5]<v)g.i+=3;const i=g.i,q=Math.min(1,(v-P[i+2])/((P[i+5]-P[i+2])||1)),x=P[i]+(P[i+3]-P[i])*q,y=P[i+1]+(P[i+4]-P[i+1])*q;x0=Math.min(x0,x-g.w);y0=Math.min(y0,y-g.w);x1=Math.max(x1,x+g.w);y1=Math.max(y1,y+g.w);return[x,y]};
     p.m.moveTo(...pt(g.s));const de=g.i;const fin=pt(s);for(let i=de+3;i<=g.i;i+=3)p.m.lineTo(P[i],P[i+1]),x0=Math.min(x0,P[i]-g.w),y0=Math.min(y0,P[i+1]-g.w),x1=Math.max(x1,P[i]+g.w),y1=Math.max(y1,P[i+1]+g.w);p.m.lineTo(...fin);p.m.stroke();g.s=s;p.on=true}
    if(x1<x0)continue;const X=Math.max(p.ox,Math.floor((x0-B[0])*k)),Y=Math.max(p.oy,Math.floor((y0-B[1])*k)),w=Math.min(p.ox+p.w,Math.ceil((x1-B[0])*k))-X,h=Math.min(p.oy+p.h,Math.ceil((y1-B[1])*k))-Y;if(w<=0||h<=0)continue;
    if(!S||S.width<w||S.height<h){S=lienzo(Math.max(w,S?S.width:0),Math.max(h,S?S.height:0));sx=S.getContext('2d')}a.x.clearRect(X,Y,w,h);
    for(const q of a.piezas){if(!q.on||q.ox>=X+w||q.oy>=Y+h||q.ox+q.w<=X||q.oy+q.h<=Y)continue;sx.globalCompositeOperation='source-over';sx.clearRect(0,0,w,h);sx.drawImage(q.M,q.ox-X,q.oy-Y);sx.globalCompositeOperation='source-in';sx.drawImage(q.A,q.ox-X,q.oy-Y);a.x.drawImage(S,0,0,w,h,X,Y,w,h)}}
   if(!falta){quita(svg);muestra(svg,true)}}
  if(vivos.size)id=requestAnimationFrame(cuadro);else S=sx=null}
 addEventListener('resize',()=>[...vivos.keys()].forEach(s=>{quita(s);muestra(s,true)}));
 return{lee,dibuja,pide,alista,oculta(svg){cola.delete(svg);quita(svg);muestra(svg,false)}}})();
/* Letras de los títulos dibujados: mientras suben, cada una va en su propia capa, así solo se mueven y no se vuelven a pintar */
function suben(svg){const L=[...svg.querySelectorAll('.letras')].filter(g=>!g.closest('[mask]')).flatMap(g=>[...g.querySelectorAll('path')]);if(!L.length)return;const vb=svg.viewBox.baseVal,b=L.map(p=>p.getBBox()),y0=Math.min(...b.map(q=>q.y))-3,y1=Math.max(...b.map(q=>q.y+q.height))+3,al=y1-y0,caja=document.createElement('div');caja.className='suben';
 caja.style.cssText=`left:0;width:100%;top:${((y0-vb.y)/vb.height*100).toFixed(3)}%;height:${(al/vb.height*100).toFixed(3)}%`;
 caja.innerHTML=L.map((p,i)=>`<svg viewBox="${(b[i].x-2).toFixed(1)} ${y0.toFixed(1)} ${(b[i].width+4).toFixed(1)} ${al.toFixed(1)}" style="--i:${i};left:${((b[i].x-2-vb.x)/vb.width*100).toFixed(3)}%;width:${((b[i].width+4)/vb.width*100).toFixed(3)}%"><path d="${p.getAttribute('d')}"/></svg>`).join('');
 svg.classList.add('subiendo');svg.after(caja);setTimeout(()=>{svg.classList.remove('subiendo');caja.remove()},1700+L.length*55)}
/* Carrusel de «Acerca de».
   La página baja de largo. Las láminas se pasan con las flechas, con las rayitas, con ← y → del teclado o deslizando de lado (dedo o panel táctil), con el desplazamiento propio del navegador. */
let Q=null,marcada=-1,rumbo=null,cuadroC=0;
// posición del carrusel en la página: se toma una vez y se guarda, para no preguntarla en cada cuadro
function tantea(){const c=$('.carrete');if(!c)return Q=null;const r=c.getBoundingClientRect(),ini=r.top+scrollY;return Q={c,pista:$('.pista',c),ini,alto:r.height}}
new ResizeObserver(()=>{if(Q)tantea()}).observe(document.body);
function marca(k){if(k==marcada||!Q)return;marcada=k;Q.c.querySelectorAll('[data-lam]').forEach((b,i)=>i==k?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));Q.c.querySelectorAll('[data-va]').forEach(b=>b.setAttribute('aria-disabled',k+ +b.dataset.va<0||k+ +b.dataset.va>3))}
function frena(){cancelAnimationFrame(cuadroC);rumbo=null;if(Q)Q.pista.style.scrollSnapType=''}
// el paso de una lámina a otra se anima aquí y no con «behavior: smooth», que algunos equipos apagan; oprimir varias veces seguidas avanza varias láminas sin esperar
function va(k){if(!Q)return;const p=Q.pista,w=p.clientWidth,de=p.scrollLeft;k=Math.max(0,Math.min(3,k));cancelAnimationFrame(cuadroC);rumbo=k;marca(k);p.style.scrollSnapType='none';let t0=0;
 cuadroC=requestAnimationFrame(function q(ah){t0||=ah;const u=Math.min(1,(ah-t0)/850);p.scrollLeft=de+(k*w-de)*(1-(1-u)**4);if(u<1)cuadroC=requestAnimationFrame(q);else frena()})}
const pasa=d=>va((rumbo??marcada)+d);
// los trazos se dibujan al llegar a la lámina, y otra vez cada vez que se vuelve a ella
// (si el logo de la portada todavía va subiendo, esperan a que llegue)
const trazosDe=l=>l?l.querySelectorAll('svg.con-trazo'):[],tras=(f,n=0)=>{cuadro&&Math.abs(meta()-t)>.03&&n<30?requestAnimationFrame(()=>tras(f,n+1)):f()};
const vigila=new IntersectionObserver(es=>es.forEach(({target:l,intersectionRatio:x})=>{const v=l.classList.contains('viva');if(!v&&x>.25){l.classList.add('viva');if($('.luces',l))RED.anda(true);tras(()=>{if(l.matches('.viva')){TRAZO.pide(trazosDe(l));TRAZO.alista(trazosDe(l.nextElementSibling))}})}else if(v&&x<.03){l.classList.remove('viva');if($('.luces',l))RED.anda(false);trazosDe(l).forEach(TRAZO.oculta);if(Q&&l==Q.pista.children[marcada])TRAZO.alista(trazosDe(l))}}),{threshold:[0,.03,.25,.5]});
function montaCarrusel(){marcada=-1;frena();vigila.disconnect();if(!tantea())return;const p=Q.pista;p.scrollLeft=0;marca(0);p.addEventListener('scroll',()=>{if(rumbo==null)marca(Math.round(p.scrollLeft/p.clientWidth))},{passive:true});
 p.addEventListener('touchstart',()=>{if(rumbo!=null)frena()},{passive:true});p.addEventListener('wheel',ladea,{passive:false});
 RED($('.red'));centra();document.querySelectorAll('.lamina,.paso').forEach(l=>vigila.observe(l));traeGrafo().then(()=>Q&&Q.pista==p&&TRAZO.alista(trazosDe(p.children[0])))}
// centra en la pantalla lo que se ve de cada lámina (sin contar la red)
function centra(){document.querySelectorAll('.lamina').forEach((l,i)=>{const z=$('.lienzo',l);z.style.translate='';const par=i==2&&innerWidth>900?[...l.querySelectorAll('.izq,.der')]:[];par.forEach(e=>e.style.translate='');
 const caja=es=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;es.forEach(e=>{let r=[e.getBoundingClientRect()];if(e.matches('p,h3')){const g=document.createRange();g.selectNodeContents(e);r=[...g.getClientRects()]}r.forEach(r=>{if(r.width){a=Math.min(a,r.left);b=Math.max(b,r.right);c=Math.min(c,r.top);d=Math.max(d,r.bottom)}})});return[a,b,c,d]};
 const L=l.getBoundingClientRect(),[a,b,c,d]=caja([...l.querySelectorAll(['.trazo path,.t','h2>svg,.t','h2,.t,h3','h2,.foto'][i])]),alto=parseFloat(getComputedStyle(l).paddingTop),pie=parseFloat(getComputedStyle(l).paddingBottom),y=L.top+(alto+L.height-pie)/2-(c+d)/2,x=i==0&&innerWidth>900?L.left+L.width/2-(a+b)/2:0;
 z.style.translate=`${x.toFixed(1)}px ${y.toFixed(1)}px`;
 if(par.length){const[a,b]=caja([...l.querySelectorAll('.izq p,.der p,.der h3')]);par.forEach(e=>e.style.translate=`${(L.left+L.width/2-(a+b)/2).toFixed(1)}px 0`)}})}
// de lado (panel táctil, Mayús + rueda), cada gesto pasa una lámina: lo que queda de su inercia no cuenta, salvo que venga otro impulso
const ladea=(()=>{let suma=0,vez=0,previo=0,paso=0;
 return e=>{const d=e.deltaX||(e.shiftKey?e.deltaY:0),a=Math.abs(d),ah=e.timeStamp;if(e.ctrlKey||!d||e.deltaX&&a<=Math.abs(e.deltaY))return;e.preventDefault();
 if(ah-vez>140||paso&&ah-paso>420&&a>previo*1.6&&a>16)suma=paso=0;vez=ah;previo=a;if(paso)return;suma+=d;if(Math.abs(suma)>40){paso=ah;pasa(Math.sign(suma))}}})();
// Lenis solo atiende la rueda de arriba abajo
const deLado=({deltaX,deltaY,event:e})=>e.type!='wheel'||Math.abs(deltaX)<=Math.abs(deltaY);
addEventListener('keydown',e=>{const s={ArrowLeft:-1,ArrowRight:1}[e.key];if(!s||!Q||vista!='inicio'||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||$('dialog').open||$('.abierto',H)||H.classList.contains('con-panel')||e.target.closest('.mesa,input,textarea'))return;
 const y=scrollY+innerHeight/2-Q.ini;if(y<0||y>Q.alto)return;e.preventDefault();pasa(s)});
// Red neuronal detrás de «¿Qué hacemos?»: un perceptrón pequeño con pesos fijos, dibujado una sola vez.
// Las luces que la recorren son elementos diminutos con una animación de transform y opacity: las mueve la tarjeta gráfica, sin volver a dibujar nada
const RED=(()=>{let s=7;const az=()=>(s=(s*16807)%2147483647)/2147483647,capas=[6,5,5,6],X=[0,.35,.655,1],
 Y=[[.05,.22,.41,.6,.8,.96],[.1,.3,.52,.73,.93],[.03,.27,.46,.69,.9],[.02,.2,.39,.62,.83,.97]],
 nodo=capas.map((n,c)=>Y[c].map(y=>({x:X[c]+(c%3?(az()-.5)*.05:(az()-.5)*.008),y,g:az()*6,e:.72+az()*.2}))),
 W=[0,1,2].map(c=>nodo[c].map(()=>nodo[c+1].map(()=>(az()+az()+az()-1.5)*1.7))),curva=W.map(m=>m.map(f=>f.map(()=>[(az()-.5)*.09,(az()-.5)*.09])));
 function dibuja(caja){const w=caja.clientWidth,h=caja.clientHeight,k=Math.min(2,devicePixelRatio||1),cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true}),esc=Math.max(.8,Math.min(1.5,w/720)),m=16*esc,P=n=>[m+n.x*(w-2*m),m+n.y*(h-2*m)];if(!w)return;cv.width=w*k;cv.height=h*k;cx.scale(k,k);cx.strokeStyle=cx.fillStyle='#a9dcf2';cx.lineCap='round';cx.lineWidth=1.1*esc;
  W.forEach((M,c)=>M.forEach((f,i)=>f.forEach((p,j)=>{const[x0,y0]=P(nodo[c][i]),[x1,y1]=P(nodo[c+1][j]),[u,v]=curva[c][i][j];cx.globalAlpha=.16+.3*Math.min(1,Math.abs(p))**1.5;cx.beginPath();cx.moveTo(x0,y0);cx.bezierCurveTo(x0+(x1-x0)*.33,y0+(y1-y0)*.33+u*h,x0+(x1-x0)*.67,y0+(y1-y0)*.67+v*h,x1,y1);cx.stroke()})));
  nodo.forEach((f,c)=>f.forEach(n=>{const r=(c%3?4.6:6.2)*esc;cx.save();cx.translate(...P(n));cx.rotate(n.g*.12-.35);cx.scale(n.e,1);cx.globalAlpha=c%3?.45:.75;cx.lineWidth=1.5*esc;cx.beginPath();for(let k=0;k<=30;k++){const u=n.g+k/30*7.4,R=r*(1+.13*Math.sin(u*1.7+n.g)-.012*k);cx.lineTo(R*Math.cos(u),R*Math.sin(u))}cx.stroke();cx.restore()}));
  // más tenue en el centro, donde va el texto
  const g=cx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(.35,'#0009');g.addColorStop(.78,'#000');cx.globalAlpha=1;cx.globalCompositeOperation='destination-in';cx.translate(w*.5,h*.52);cx.scale(w*.48,h*.62);cx.fillStyle=g;cx.fillRect(-9,-9,18,18);
  // queda como una imagen de fondo: un lienzo ocuparía siempre su propia capa en la tarjeta gráfica
  cv.toBlob(b=>{const u=URL.createObjectURL(b),im=new Image;im.src=u;im.decode().catch(()=>{}).then(()=>{if(caja.url)URL.revokeObjectURL(caja.url);caja.style.backgroundImage=`url(${caja.url=u})`})})}
 // las luces solo existen mientras la lámina está a la vista
 let luces=[],si=false,de=null;
 const apaga=()=>{luces.forEach(a=>a.cancel());luces=[];de?.nextElementSibling.replaceChildren()};
 function enciende(cv){const caja=cv.nextElementSibling,w=cv.clientWidth,h=cv.clientHeight,esc=Math.max(.8,Math.min(1.5,w/720)),m=16*esc,P=n=>[m+n.x*(w-2*m),m+n.y*(h-2*m)],n=w<500?10:12;apaga();if(!w||!si)return;s=41;
  luces=Array.from({length:n},(_,q)=>{const e=document.createElement('i'),K=[],L=e.style;L.width=L.height=34*esc+'px';L.margin=`${-17*esc}px`;let i=q%6;
   const pon=(x,y,o,t,z)=>{const r=Math.hypot((x/w-.5)/.48,(y/h-.52)/.62),v=.5+.5*Math.min(1,Math.max(0,(r-.35)/.43));K.push({transform:`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${z.toFixed(2)})`,opacity:+(o*v).toFixed(2),offset:+t.toFixed(4)})};
   // cada luz entra por la izquierda y sigue, capa por capa, una de las conexiones más fuertes; crece al pasar por cada neurona
   for(let c=0;c<3;c++){let j=0,mejor=-1;W[c][i].forEach((p,k)=>{const v=Math.abs(p)+az()*.9;if(v>mejor){mejor=v;j=k}});const[x0,y0]=P(nodo[c][i]),[x1,y1]=P(nodo[c+1][j]),[u,v]=curva[c][i][j],B=(t,a,b,d,f)=>(1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*d+t**3*f;
    if(!c)pon(x0,y0,0,0,.3);for(let k=c?1:0;k<=9;k++){const t=k/9,f=t*t*(3-2*t)*.6+t*.4;pon(B(f,x0,x0+(x1-x0)*.33,x0+(x1-x0)*.67,x1),B(f,y0,y0+(y1-y0)*.33+u*h,y0+(y1-y0)*.67+v*h,y1),1,.05+(c+t)*.27,.55+.45*Math.abs(2*t-1)**6)}i=j;if(c==2)pon(x1,y1,0,.94,1.25)}
   K.push({...K.at(-1),offset:1});caja.append(e);const a=e.animate(K,{duration:4600+az()*1800,delay:q*330,iterations:Infinity,fill:'both'});return a})}
 // se dibuja con la página quieta, o de una vez si la lámina ya se está viendo
 const ojo=new ResizeObserver(()=>{if(de&&de.clientWidth!=ancho){ancho=de.clientWidth;const c=de;si?dibuja(c):calma(()=>c==de&&dibuja(c));enciende(c)}});let ancho=0;
 const red=cv=>{apaga();ojo.disconnect();si=false;de=cv;ancho=0;if(cv)ojo.observe(cv)};
 red.anda=v=>{if(v==si)return;si=v;if(de)v?enciende(de):apaga()};return red})();
/* Grafo de la portada: se carga cuando la página ya está lista. Botones: título sí/no, y grafo amarillo / de colores / apagado (se recuerdan en este navegador) */
const recuerda=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{return null}};
let solo=recuerda('atarraia-ver-titulo')=='no',modo=+recuerda('atarraia-grafo')||0,cargaG=null;
const traeGrafo=()=>cargaG||(cargaG=new Promise(si=>{const pide=()=>{const e=document.createElement('script'),f=$('#fuente-grafo');if(f){e.textContent=f.textContent;document.body.append(e);si()}else{e.src=window.RUTA_GRAFO;e.onload=e.onerror=si;document.body.append(e)}},ya=()=>calma(pide,4e3);document.readyState=='complete'?ya():addEventListener('load',ya)}));
function aplicaPortada(){const p=$('.portada');if(!p)return;const a=$('#ver-titulo'),b=$('#ver-grafo'),pon=(e,x)=>{e.title=tr(x);e.setAttribute('aria-label',tr(x))};p.classList.toggle('sola',solo);p.dataset.modo=modo;a.setAttribute('aria-pressed',solo);pon(a,solo?'Mostrar el título':'Ocultar el título');pon(b,['Poner colores al grafo','Ocultar el grafo','Mostrar el grafo'][modo]);
 tp=null;if(t!==null)pinta();const G=window.GRAFO;if(G&&G.listo){G.solo(solo);solo||G.mira(null);G.colorea(modo==1);G.enciende(modo<2)}}
// la nubecita y el pescador van después del grafo, también con la página desocupada
let cargaP=null;const traePescador=()=>cargaP||(cargaP=new Promise(si=>calma(()=>{const e=document.createElement('script'),f=$('#fuente-pescador');if(f)e.textContent=f.textContent;else{e.src=window.RUTA_PESCADOR;e.onload=si}document.body.append(e);if(f)si()},6e3)));
function montaPortada(){aplicaPortada();lupa($('.portada'));traeGrafo().then(traePescador).then(()=>{const p=$('.portada');if(p)window.PESCA?.pon(p)});traeGrafo().then(()=>{const G=window.GRAFO,p=$('.portada');if(!p||!G)return;if(!G.listo)return p.classList.add('sin-grafo');if(G.lienzo.parentNode!=p){G.pon(p);aplicaPortada()}})}
/* botón «i»: una nota corta sobre el grafo. Va suelta en el body para quedar por encima del título */
let nota=null;function cierraNota(foco){if(!nota)return;const n=nota,b=$('#que-es');nota=null;n.classList.remove('ve');setTimeout(()=>n.remove(),500);if(b){b.setAttribute('aria-expanded','false');foco&&b.focus()}}
function abreNota(b){const n=nota=document.createElement('div'),dedo=TACTIL.matches;n.className='nota';n.tabIndex=-1;n.ancho=innerWidth;n.setAttribute('role','dialog');n.setAttribute('aria-label',tr('¿Qué estás viendo?'));
 n.innerHTML=P(`<h2>¿Qué estás viendo?</h2><p>${tx('hogar.grafo')}</p><p><span>${solo?dedo?'Toca un punto para ver su número.':'Pasa el mouse por un punto para ver su número.':dedo?'Oculta el título con el botón T y toca un punto para ver su número.':'Oculta el título con el botón T y pasa el mouse por un punto para ver su número.'}</span> <span>${dedo?'Arrastra de lado para girar y pellizca para acercarte.':'Arrastra para girar y haz doble clic para acercarte.'}</span></p><p><a href="https://colah.github.io/posts/2014-10-Visualizing-MNIST/" target="_blank" rel="noopener">Idea de Christopher Olah</a></p>`);
 document.body.append(n);// encima de los botones o, si no cabe (celular acostado), a su lado
 const r=b.closest('.mandos').getBoundingClientRect(),W=document.documentElement.clientWidth,h=n.offsetHeight,lado=r.top-h<22&&r.left-n.offsetWidth>22;n.style.right=Math.max(12,W-(lado?r.left-10:r.right))+'px';n.style.top=Math.max(scrollY+12,scrollY+(lado?r.bottom:r.top-10)-h)+'px';n.offsetWidth;n.classList.add('ve');b.setAttribute('aria-expanded','true');n.focus({preventScroll:true});window.GRAFO&&GRAFO.listo&&GRAFO.mira(null)}
addEventListener('pointerdown',e=>{if(nota&&!nota.contains(e.target)&&!e.target.closest('#que-es'))cierraNota()});addEventListener('keydown',e=>{if(e.key=='Escape')cierraNota(true)});addEventListener('resize',()=>{if(nota&&innerWidth!=nota.ancho)cierraNota()});
/* zoom: pellizcar con dos dedos (y moverlos para desplazarlo), Ctrl + rueda o doble clic */
let suelta=null;function lupa(p){const G=e=>{const q=window.GRAFO;return q&&q.listo&&modo<2&&!e.target.closest('a,button')?q:null},dos=({touches:[a,b]})=>({d:Math.hypot(a.pageX-b.pageX,a.pageY-b.pageY)||1,x:(a.pageX+b.pageX)/2,y:(a.pageY+b.pageY)/2});let de=null;
 p.addEventListener('touchstart',e=>{de=e.touches.length==2&&G(e)?dos(e):null;if(de)suelta()},{passive:true});
 p.addEventListener('touchmove',e=>{if(!de||e.touches.length!=2)return;if(e.cancelable)e.preventDefault();const a=dos(e);GRAFO.desliza(a.x-de.x,a.y-de.y);GRAFO.acerca(a.d/de.d,a.x,a.y);de=a},{passive:false});
 for(const n of ['touchend','touchcancel'])p.addEventListener(n,()=>{de=null},{passive:true});
 p.addEventListener('gesturestart',e=>e.preventDefault());
 p.addEventListener('wheel',e=>{const q=e.ctrlKey&&G(e);if(!q)return;e.preventDefault();q.acerca(Math.exp(-Math.max(-35,Math.min(35,e.deltaY))*.012),e.pageX,e.pageY)},{passive:false});
 p.addEventListener('dblclick',e=>{const q=G(e);if(q)q.acerca(q.zoom>1.3?1/q.zoom:2.4,e.pageX,e.pageY)})}
/* arrastrar gira el grafo (con el dedo, de lado; hacia arriba y abajo la página sigue bajando); con el título oculto, acercarse a un punto muestra su dígito */
{let g=null,cola=0,ult=null;suelta=()=>{g=null;GRAFO.suelta(true);GRAFO.mira(null)};const libre=e=>{const G=window.GRAFO;return G&&G.listo&&modo<2&&vista=='inicio'&&e.target.closest?.('.portada')&&!e.target.closest('a,button')?G:null};
app.addEventListener('pointerdown',e=>{const G=libre(e);if(!G||e.button)return;g={id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:e.timeStamp,dedo:e.pointerType=='touch',n:0};G.toma();if(!g.dedo){e.preventDefault();G.mira(null);$('.portada').classList.add('girando')}});
addEventListener('pointermove',e=>{const G=window.GRAFO;if(g&&e.pointerId==g.id){const dx=e.clientX-g.x,dy=e.clientY-g.y;G.gira(dx,g.dedo?0:dy,e.timeStamp-g.t);g.x=e.clientX;g.y=e.clientY;g.t=e.timeStamp;g.n+=Math.abs(dx)+Math.abs(dy);return}
 if(e.pointerType!='mouse'||vista!='inicio'||!solo)return;ult=e;if(!cola)cola=requestAnimationFrame(()=>{cola=0;const G=window.GRAFO;if(!G||!G.listo||g)return;const f=solo&&libre(ult)&&!ult.target.closest('.titulo,.lema,.pescador');f?G.mira(ult.pageX,ult.pageY,16):G.mira(null)})},{passive:true});
for(const n of ['pointerup','pointercancel'])addEventListener(n,e=>{if(!g||e.pointerId!=g.id)return;const G=window.GRAFO,q=g;g=null;G.suelta(e.timeStamp-q.t>90);$('.portada')?.classList.remove('girando');if(n=='pointerup'&&q.n<8&&q.dedo&&solo)G.mira(e.pageX,e.pageY,34)})}
/* Playgrounds de la portada: cada uno se carga cuando este espacio está por verse y solo corre mientras está a la vista */
let mesa=null;const juegosJs=new Map(),traeJuego=j=>juegosJs.get(j[0])||juegosJs.set(j[0],new Promise((si,no)=>{const e=document.createElement('script');e.src=(window.JUEGOS_DE||'')+j[3]+'juego.js?v='+j[5];e.onload=()=>si(window.PLAYGROUNDS[j[0]]);e.onerror=()=>{juegosJs.delete(j[0]);no()};document.head.append(e)})).get(j[0]);
function pon(k){const M=mesa;if(!M||M.k==k)return;M.k=k;M.caja.querySelectorAll('[data-juego]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.juego==k));M.caja.querySelectorAll('[data-cuenta]').forEach(e=>e.classList.toggle('si',e.dataset.cuenta==k));
 const viejo=M.vivo,base=$('.mesa',M.caja),hoja=document.createElement('div');M.vivo=null;hoja.className='puesto';base.append(hoja);if(viejo){viejo.hoja.classList.remove('si');viejo.api?.mira(false);setTimeout(()=>{viejo.api?.quita();viejo.hoja.remove()},380)}
 const yo=M.vivo={hoja,api:null};traeJuego(M.J.find(j=>j[0]==k)).then(p=>{if(M.vivo!=yo)return;yo.api=p.monta(hoja,{ingles});yo.api.mira(M.ve&&!document.hidden)},()=>{if(M.vivo==yo)hoja.innerHTML=`<p>${tr('No se pudo cargar. Revisa tu conexión y vuelve a intentarlo.')}</p>`});hoja.offsetWidth;hoja.classList.add('si')}
function montaCositas(){if(mesa){mesa.ojos.forEach(o=>o.disconnect());mesa.vivo?.api?.quita();mesa=null}const caja=$('.cositas');if(!caja)return;const M=mesa={caja,J:window.JUEGOS.filter(j=>j[4]),ve:false,ojos:[]};
 // antes de que se vea, trae los tres programas (son livianos: los datos los pide cada uno al abrirse) y escribe las explicaciones
 const cerca=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;cerca.disconnect();calma(()=>{if(mesa!=M)return;M.J.forEach(j=>traeJuego(j).then(p=>{const d=$(`[data-cuenta="${j[0]}"]`,caja);d.innerHTML=p.explica[ingles?'en':'es'].map(x=>`<p>${x}</p>`).join('')+`<p class="mono"><a href="${abreJuego(j[3])}" target="_blank" rel="noopener">${tr('Abrir en grande')}</a></p>`},()=>{}));pon(M.J[0][0])})},{rootMargin:'900px 0px'});
 const vista=new IntersectionObserver(([e])=>{M.ve=e.isIntersecting;M.vivo?.api?.mira(M.ve&&!document.hidden)},{threshold:.15});cerca.observe(caja);vista.observe($('.mesa',caja));M.ojos=[cerca,vista]}
document.addEventListener('visibilitychange',()=>mesa?.vivo?.api?.mira(mesa.ve&&!document.hidden));
/* Grabación y presentación en movimiento, solo mientras están a la vista.
   La grabación es el reproductor de YouTube sin sonido: se deja ver cuando ya corre y repite un tramo del medio; si no arranca, queda la miniatura. */
const LIGERO=(navigator.deviceMemory||8)<=2||navigator.connection?.saveData;   // equipos con muy poca memoria: solo la miniatura
let rollos=null,yts=[];const TRAMO=40,PARTE=.35;
function cintas(){rollos&&rollos.disconnect();yts=[];
 rollos=new IntersectionObserver(es=>es.forEach(({target:e,intersectionRatio:x})=>{const si=x>=.3;if(e.matches('video'))return si?e.play().catch(()=>{}):e.pause();const y=yts.find(y=>y.e==e);if(!y)return;y.si=si;clearTimeout(y.esp);if(si&&!y.f){if(!LIGERO)y.esp=setTimeout(()=>y.si&&y.e.isConnected&&enchufa(y),450)}else y.f&&orden(y,si?'playVideo':'pauseVideo')}),{threshold:.35});
 document.querySelectorAll('.pres video').forEach(v=>{v.muted=true;rollos.observe(v)});
 document.querySelectorAll('[data-yt]').forEach(e=>{const id=e.dataset.yt,im=$('.quieta',e),pon=k=>im.src=`https://i.ytimg.com/vi/${id}/${k}.jpg`;im.onload=()=>{if(im.naturalWidth<=120&&!im.src.includes('hqdefault'))pon('hqdefault');else im.classList.add('ve')};im.onerror=()=>{if(!im.src.includes('hqdefault'))pon('hqdefault')};pon('maxresdefault');if(!e.hasAttribute('data-quieto')){yts.push({e,id});rollos.observe(e)}})}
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
const SIGNO={instagram:'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077',
youtube:'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
whatsapp:'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z'};
// pie de página de todas las pestañas; en la portada sigue a la parte amarilla y en las demás trae su propio difuminado
const negro=x=>x.replace(/#fdc224|#8b6500|rgb\(245,197,66\)/g,'#000a1d');
const pie=()=>`<footer class="pie dif"><div class="correos"><h2>${tx('contacto.titulo')}</h2>${TEXTO.lista('contacto.correos').map(([c])=>`<a href="mailto:${c}">${c}</a>`).join('')}</div><div class="barca">${negro(L.pescador)}</div><div class="cuentas">${[['Instagram','instagram'],['YouTube','youtube']].map(([n,k])=>`<a href="${tx('enlace.'+k)}" target="_blank" rel="noopener" aria-label="${n}: ${cuenta(k)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${SIGNO[k]}"/></svg><span>${cuenta(k)}</span></a>`).join('')}</div></footer>`;
const sitio={};
function monta(h,a,b,v,atras){cierraNota();const cambia=v!=vista,dl=$('dialog');
 // al cambiar de página se cierra el afiche ampliado y el scroll queda siempre libre
 if(dl.open)dl.close();lenis.start();
 if(cambia){const s=D.find(x=>x.id==b);if(s&&sem!='todas'&&semestres().includes(semestre(s)))sem=semestre(s);app.innerHTML=P(a=='sesion'?detalle(b):ESPACIOS[v]());if(a!='sesion'&&v!='inicio')app.firstElementChild.insertAdjacentHTML('beforeend',P(pie()));vista=v;app.querySelectorAll('svg:has(.guia)').forEach(x=>{x.classList.add('con-trazo');TRAZO.lee(x)});ajusta();cajon.disconnect();anl=0;const la=$('.lado');la&&cajon.observe(la);tantea();mide();if(t===null){t=meta();pinta()}app.querySelectorAll('.enc h1>svg').forEach(x=>{suben(x);TRAZO.dibuja(x)});document.title=(x=>x?tr(x)+' · ':'')(s?s.titulo:{sesiones:'Sesiones',cronograma:'Cronograma',participar:'¿Cómo participar?',playgrounds:'Playgrounds'}[v]||(PROYECTOS[v]?PROYECTOS[v][0]:''))+'AtarraIA'}
 const e=v=='inicio'&&a!='inicio'&&document.getElementById(a);
 if(cambia)a_y(e?e.getBoundingClientRect().top+scrollY:atras&&sitio[v]||0);else if(lenis)lenis.scrollTo(e||0,{duration:1.3,force:true});else scrollTo({top:e?e.offsetTop:0,behavior:'instant'});
 if(cambia){revela(atras);montaCarrusel();cintas();montaCositas();if(v=='cronograma')HOJA.pide();if(v=='inicio')montaPortada();else if(window.GRAFO&&GRAFO.listo)GRAFO.mira(null)}leeY();mueve();tacha();H.querySelectorAll('.hoja a,.sub a').forEach(x=>x.hash=='#'+v?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'))}
const afiche=id=>vista=='sesiones'||vista=='inicio'?$(`.tarjeta[data-id="${id}"] .marco,.prox>a[data-id="${id}"]`):$('.ficha .afiche');
// secciones de versiones anteriores de la página: sus enlaces siguen sirviendo
const ANTES={__proto__:null,programacion:'cronograma',semestre:'cronograma',presentaciones:'sesiones',sobre:'acerca',requisitos:'acerca',info:'participar'};
function ir(h,atras){h=(h||'').replace(/^#/,'')||'inicio';h=ANTES[h]||h;const[,a,b]=h.match(/^(sesion)-(.+)$/)||[,h],v=a=='sesion'?h:ESPACIOS[a]?a:'inicio',de=vista;
 if(!de||v==de||!document.startViewTransition){if(de)sitio[de]=scrollY;return monta(h,a,b,v,atras)}
 sitio[de]=scrollY;
 // entre la cuadrícula y una sesión, el afiche viaja de un sitio al otro
 const lista=x=>x=='sesiones'||x=='inicio',id=lista(de)&&b||lista(v)&&de.startsWith('sesion-')&&de.slice(7),uno=id&&afiche(id);if(uno)uno.style.viewTransitionName='afiche';
 let dos;const vt=document.startViewTransition(async()=>{monta(h,a,b,v,atras);const im=$('#af');if(im){await Promise.race([im.decode().catch(()=>{}),new Promise(r=>setTimeout(r,400))]);ajusta()}dos=uno&&afiche(id);if(dos){dos.closest('.rv')?.classList.add('ve','ya');dos.style.viewTransitionName='afiche'}});
 vt.finished.catch(()=>{}).then(()=>{if(dos)dos.style.viewTransitionName=''});vt.ready.catch(()=>{})}
let clic=false;
addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]'),q=e.target.closest('[data-sem]'),pl=e.target.closest('[data-plan]'),co=e.target.closest('[data-cosa]'),f=e.target.closest('[data-af]'),z=e.target.closest('button.afiche'),lm=e.target.closest('[data-lam],[data-va]'),dl=$('dialog');
 if(a){e.preventDefault();const h=a.getAttribute('href');if(location.hash==h)ir(h);else{clic=!(a.matches('.volver')&&sitio.sesiones!=null);location.hash=h}}
 else if(q||co){if(q)sem=q.dataset.sem;else cosa=cosa==co.dataset.cosa?'':co.dataset.cosa;const nuevo=document.createElement('div');nuevo.innerHTML=mandos();$('.anteriores').querySelectorAll('button').forEach((b,i)=>{const n=nuevo.querySelectorAll('button')[i];b.setAttribute('aria-pressed',n.getAttribute('aria-pressed'));b.disabled=n.disabled});
  $('#sesiones-lista').innerHTML=P(rejilla());ajusta();revela();lenis.resize()}
 else if(pl){cual=pl.dataset.plan;document.querySelectorAll('[data-plan]').forEach(b=>b.setAttribute('aria-pressed',b==pl));$('#plan').innerHTML=P(plan());revela();lenis.resize()}
 else if(f){$('#af').src=I[f.dataset.af];document.querySelectorAll('[data-af]').forEach(b=>b.setAttribute('aria-pressed',b==f))}
 else if(e.target.closest('#ver-titulo')){solo=!solo;recuerda('atarraia-ver-titulo',solo?'no':'si');aplicaPortada()}
 else if(e.target.closest('#que-es'))nota?cierraNota():abreNota(e.target.closest('#que-es'))
 else if(e.target.closest('#ver-grafo')){modo=(modo+1)%3;recuerda('atarraia-grafo',modo);aplicaPortada()}
 else if(lm)lm.dataset.va?pasa(+lm.dataset.va):va(+lm.dataset.lam)
 else if(e.target.closest('[data-juego]'))pon(e.target.closest('[data-juego]').dataset.juego)
 else if(z){dl.innerHTML=P(`<img src="${$('#af').src}" alt="Afiche ampliado">`);dl.showModal();lenis&&lenis.stop()}else if(e.target.closest('dialog'))dl.close()});$('dialog').addEventListener('close',()=>lenis&&lenis.start());
history.scrollRestoration='manual';addEventListener('hashchange',()=>{const atras=!clic;clic=false;ir(location.hash,atras)});TEXTO.inicia();HOJA.inicia();ir(location.hash);setTimeout(()=>HOJA.pide(),location.hash=='#cronograma'?0:1500);
(f=>document.readyState=='complete'?f():addEventListener('load',f))(()=>setTimeout(()=>TEXTO.pide(),400));
// el foco solo se señala (con color, sin recuadro) cuando se navega con la tecla Tab
addEventListener('keydown',e=>{if(e.key=='Tab')document.documentElement.classList.add('tab')});addEventListener('pointerdown',()=>document.documentElement.classList.remove('tab'));
// seguro contra bloqueos: si se gira la rueda y la página no se mueve pudiendo hacerlo, se libera el scroll y se avanza
let vigia=0;addEventListener('wheel',e=>{if(e.ctrlKey||vigia||Math.abs(e.deltaY)<=Math.abs(e.deltaX)||$('dialog').open)return;const y=scrollY,s=Math.sign(e.deltaY);
 vigia=setTimeout(()=>{vigia=0;if(e.defaultPrevented)return;const m=document.documentElement.scrollHeight-innerHeight;if(scrollY!=y||(s>0?m-y<2:y<2)||$('dialog').open)return;lenis.stop();lenis.start();lenis.resize();lenis.scrollTo(Math.max(0,Math.min(m,y+s*120)),{lerp:LERP,force:true,programmatic:false})},350)},{passive:true,capture:true});

// Pinta detrás de «Próxima sesión» una luz con los colores de su flyer
(()=>{const AN=176,AL=112;
// desenfoque gaussiano sencillo, primero a lo ancho y luego a lo alto
function difumina(p,s){const r=Math.ceil(s*2.6),k=[];let t=0;for(let i=-r;i<=r;i++){const v=Math.exp(-i*i/(2*s*s));k.push(v);t+=v}
 for(const [dx,dy] of [[1,0],[0,1]]){const o=p.slice();for(let y=0;y<AL;y++)for(let x=0;x<AN;x++)for(let c=0;c<3;c++){let v=0;for(let i=-r;i<=r;i++){const X=Math.min(AN-1,Math.max(0,x+i*dx)),Y=Math.min(AL-1,Math.max(0,y+i*dy));v+=o[(Y*AN+X)*3+c]*k[i+r]}p[(y*AN+x)*3+c]=v/t}}}
function pinta(luz,im){const c=luz.getContext('2d',{willReadFrequently:true});luz.width=AN;luz.height=AL;
 // el flyer ocupa todo el lienzo; de uno horizontal, la parte que se ve en la tarjeta
 const w=im.naturalWidth,h=im.naturalHeight,rec=Math.min(w,h*.8),x0=(w-rec)*(parseFloat(im.style.objectPosition)||0)/100;c.drawImage(im,x0,0,rec,h,0,0,AN,AL);
 const d=c.getImageData(0,0,AN,AL),p=new Float32Array(AN*AL*3),peso=new Float32Array(AN*AL*3);
 // los colores vivos pesan más que los blancos y grises, para que las letras del flyer no vuelvan gris la luz
 for(let i=0;i<AN*AL;i++){const q=d.data.subarray(i*4,i*4+3),u=.008+((Math.max(...q)-Math.min(...q))/255)**1.6;for(let k=0;k<3;k++){p[i*3+k]=q[k]*u;peso[i*3+k]=u}}
 difumina(p,6);difumina(peso,6);for(let i=0;i<p.length;i++)p[i]/=peso[i];
 // más color y nunca tan clara que estorbe a las letras blancas: un flyer blanco también da una luz oscura
 for(let i=0;i<AN*AL;i++){const L=.3*p[i*3]+.59*p[i*3+1]+.11*p[i*3+2],q=[0,1,2].map(k=>Math.max(0,L+(p[i*3+k]-L)*1.5)),M=Math.max(1,.3*q[0]+.59*q[1]+.11*q[2]),tope=74*(1-Math.exp(-M/52));
  const x=(i%AN+.5)/AN*2-1,y=((i/AN|0)+.5)/AL*2-1,r=Math.min(1,Math.hypot(x,y)),a=r<.3?1:.5+.5*Math.cos(Math.PI*(r-.3)/.7);
  for(let k=0;k<3;k++)d.data[i*4+k]=q[k]*tope/M;d.data[i*4+3]=255*a}
 c.putImageData(d,0,0)}
function pon(){document.querySelectorAll('.prox:not([data-luz])').forEach(b=>{b.dataset.luz='';const caja=b.querySelector(':scope>img,:scope>a,:scope>.hueco'),im=caja&&(caja.matches('img')?caja:caja.querySelector('img'));if(!im)return;
 const luz=document.createElement('canvas');luz.className='luz';luz.setAttribute('aria-hidden','true');
 const mide=()=>{const cel=innerWidth<=900,W=b.clientWidth,x=caja.offsetLeft,w=caja.offsetWidth,h=caja.offsetHeight,t=b.querySelector('.prox-t'),iz=cel?0:t.offsetLeft,an=cel?W*2.2:(x+w-iz)*1.9,al=cel?h*2.3:h*2;
  luz.style.cssText=`width:${an}px;height:${al}px;left:${x+w/2-an*(cel?.5:.62)}px;top:${caja.offsetTop+h/2-al/2}px`};
 const va=()=>{pinta(luz,im);b.prepend(luz);mide();new ResizeObserver(mide).observe(b);new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){luz.classList.add('ve');o.disconnect()}},{rootMargin:'0px 0px -25% 0px'}).observe(caja)};
 im.complete&&im.naturalWidth?va():im.addEventListener('load',va,{once:true})})}
new MutationObserver(pon).observe(document.getElementById('app'),{childList:true,subtree:true})})();

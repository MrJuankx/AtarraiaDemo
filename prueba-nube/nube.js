/* Página de prueba: la nubecita de la portada y el pescador que lanza la atarraya. Cuatro propuestas sobre el mismo motor.
   Todo está en las unidades del logo (su viewBox: 277 515 1445 970). La red es una simulación física en 3D (malla de hilos que no
   se estiran, con peso en el borde, aire y agua); el pescador es la silueta del logo cortada en piezas y articulada. */
window.PESCA=(()=>{
const LOGO={"nodos":[[1170.7,548.7,0],[952.7,800.0,0],[1064.9,948.0,0],[1411.3,724.0,1],[1297.0,1007.7,0],[1441.2,1047.4,0],[1688.8,888.3,0],[1525.7,568.3,0],[1183.5,702.2,0],[1441.2,1205.7,0],[1607.2,1069.2,0],[862,783,0]],"aristas":[[3,10,1,[[0.0599,1.4],[0.9417,13.6],[0.9345,-14.7],[0.0629,-9.9]]],[3,4,1,[[0.0814,6.3],[0.9741,15.5],[0.9666,-11.8],[0.0794,-5.8]]],[3,6,1,[[0.0666,-6.3],[0.947,15.4],[0.9313,-9.7],[0.0575,-15.5]]],[3,7,1,[[0.9115,-8.6],[0.1175,-3.7],[0.107,7.0],[0.9076,15.6]]],[0,3,1,[[0.0276,18.3],[0.9322,5.1],[0.9303,-5.7],[0.0514,-8.8]]],[1,3,1,[[0.0267,12.7],[0.9553,7.0],[0.9532,-7.1],[0.029,-14.6]]],[6,7,0,[[0.9165,-6.9],[0.0606,-1.5],[0.0519,17.8],[0.9307,13.6]]],[6,10,0,[[0.1026,3.1],[0.9111,8.0],[0.9057,-16.5],[0.0978,-16.8]]],[5,10,0,[[0.0796,-15.6],[0.9059,-6.5],[0.907,9.3],[0.0785,6.7]]],[9,10,0,[[0.0711,19.0],[0.904,15.7],[0.8981,-8.6],[0.0776,-1.1]]],[5,9,0,[[0.1332,12.5],[0.9275,13.2],[0.9265,-6.9],[0.1211,-8.2]]],[4,5,0,[[0.1433,8.8],[0.8479,3.1],[0.9052,-17.6],[0.1092,-9.7]]],[2,4,0,[[0.933,12.0],[0.087,1.6],[0.0419,-20.2],[0.9307,-11.2]]],[1,2,0,[[0.1142,9.4],[0.8991,5.8],[0.9194,-8.6],[0.0987,-10.4]]],[0,1,0,[[0.0721,4.8],[0.9405,10.1],[0.9382,-7.5],[0.0522,-17.5]]],[1,8,0,[[0.9205,-16.3],[0.907,12.4],[0.0895,5.0],[0.0849,-6.8]]],[0,8,0,[[0.1474,4.9],[0.8848,19.4],[0.8501,-11.1],[0.1318,-7.9]]],[7,8,0,[[0.941,14.0],[0.0685,-5.5],[0.0493,-18.8],[0.9451,-15.1]]],[0,7,0,[[0.0506,20.5],[0.9389,5.9],[0.9363,-10.9],[0.0343,-11.0]]],[0,11,0,[[0.0757,-2.3],[0.9533,9.3],[0.9408,-14.4],[0.0917,-16.9]]],[1,11,0,[[0.8469,10.8],[0.0127,19.5],[0.0814,-6.5],[0.8761,-13.4]]],[4,8,0,[[0.9503,-19.7],[0.0687,1.3],[0.0524,15.6],[0.9351,10.4]]],[4,6,0,[[0.9555,-11.3],[0.9461,5.6],[0.0391,0.8],[0.0312,-18.5]]],[1,4,0,[[0.0674,-0.3],[0.9519,7.0],[0.9604,-10.9],[0.041,-17.2]]]],"cuerpo":[["M",575.75,719.94],["L",576.95,734.88],["C",576.95,734.88,581.33,770.39,550.73,775.84],["L",546.98,787.01],["C",546.98,787.01,576.68,788.8,601.02,800.79],["C",625.36,812.78,659.36,827.28,659.36,827.28],["L",679.94,833.0],["L",728.22,814.93],["L",788.09,799.19],["L",807.59,781.98],["L",833.62,775.61],["C",833.62,775.61,855.19,773.61,861.99,784.34],["L",795.99,816.23],["L",747.72,840.7],["C",747.72,840.7,727.32,850.0,711.39,858.77],["C",695.47,867.54,685.62,875.24,670.41,875.59],["C",655.2,875.95,649.47,870.94,649.47,870.94],["L",621.02,857.52],["L",586.84,840.7],["C",586.84,840.7,578.47,888.41,577.53,895.1],["C",576.99,898.94,576.28,908.7,572.34,921.23],["C",568.41,933.76,558.92,960.24,558.92,960.24],["L",553.73,971.34],["L",553.2,1027.35],["L",552.66,1044.17],["C",552.66,1044.17,553.49,1069.96,554.45,1077.28],["C",555.72,1086.98,561.61,1105.73,561.61,1105.73],["L",567.87,1123.09],["C",567.87,1123.09,577.94,1144.0,579.5,1155.3],["C",580.18,1160.23,582.19,1248.18,582.19,1248.18],["C",582.19,1248.18,577.35,1252.3,567.51,1253.37],["C",557.67,1254.45,556.01,1253.82,556.01,1253.82],["L",541.56,1341.06],["C",541.56,1341.06,541.03,1349.11,542.46,1355.74],["C",543.89,1362.36,546.04,1362.54,546.04,1362.54],["L",596.86,1365.94],["C",596.86,1365.94,605.2,1367.52,607.48,1371.16],["C",609.83,1374.92,605.81,1377.03,605.81,1377.03],["L",504.34,1375.6],["L",499.43,1375.36],["C",499.43,1375.36,511.04,1358.06,513.72,1353.41],["C",516.41,1348.76,513.05,1254.97,513.05,1254.97],["L",486.54,1254.3],["C",486.54,1254.3,478.65,1263.21,474.35,1269.3],["C",470.06,1275.38,467.19,1288.98,458.78,1294.89],["C",450.37,1300.8,428.72,1278.61,422.46,1273.06],["C",416.19,1267.51,416.01,1266.79,410.29,1259.1],["C",404.56,1251.4,370.92,1306.16,370.92,1306.16],["L",358.93,1332.47],["L",354.81,1349.29],["C",354.81,1349.29,358.22,1369.53,362.5,1382.76],["C",363.22,1384.95,364.15,1386.81,364.15,1386.81],["L",331.9,1386.7],["L",317.59,1330.14],["C",317.59,1330.14,308.79,1315.22,323.11,1305.37],["C",323.11,1305.37,327.79,1306.34,338.35,1298.65],["C",348.9,1290.95,349.98,1285.76,349.98,1285.76],["L",365.9,1253.55],["L",400.98,1193.6],["L",424.78,1148.15],["L",438.02,1100.72],["L",445.72,1064.57],["L",450.19,1032.72],["C",450.19,1032.72,458.16,1001.58,466.12,990.31],["C",474.86,977.92,478.46,971.84,480.08,957.38],["C",482.28,937.74,478.11,923.15,478.11,923.15],["C",478.11,923.15,442.22,923.97,405.81,917.29],["C",405.42,917.22,385.05,913.53,404.56,886.15],["C",404.56,886.15,417.98,871.3,434.27,856.45],["L",459.82,823.25],["C",466.49,812.36,476.82,797.08,498.51,792.02],["C",498.51,792.02,503.88,790.06,502.09,767.69],["C",491.86,771.87,474.98,772.35,473.15,766.61],["C",480.25,757.73,476.23,748.27,483.39,738.85],["L",469.4,694.3],["C",472.16,680.0,484.08,668.88,494.35,663.08],["C",502.75,658.34,517.6,653.75,533.82,657.26],["L",564.71,689.39],["C",575.93,691.78,583.1,690.09,592.57,691.58],["C",594.67,701.09,586.21,715.73,575.75,719.94],["Z"]],"casco":[["M",281.79,1383.02],["C",277.61,1398.59,300.39,1428.54,324.83,1459.37],["C",336.41,1464.91,622.96,1470.83,1170.48,1477.13],["C",1391.41,1484.98,1527.39,1483.35,1548.47,1455.03],["C",1608.17,1389.11,1673.27,1318.33,1694.55,1286.88],["C",1694.55,1286.88,1402.25,1321.81,1255.6,1333.38],["C",1074.19,1347.7,772.2,1363.1,609.9,1371.37],["C",501.89,1376.88,281.79,1383.02,281.79,1383.02],["Z"]],"lazo":[["M",819.05,802.03],["C",819.05,802.03,802.5,900.95,779.77,965.57],["C",757.04,1030.19,738.71,1069.8,678.37,1093.45],["C",638.03,1109.26,622.91,1108.57,559.4,1108.67],["L",572.1,1141.1],["C",672.93,1141.94,730.95,1103.4,762.3,1051.9],["C",805.48,980.99,846.37,811.13,846.37,811.13],["C",846.37,811.13,881.27,816.43,889.12,801.66],["C",894.29,791.92,898.83,778.17,897.63,768.45],["C",895.81,753.54,868.44,750.74,846.74,761.03],["C",820.37,773.53,819.05,802.03,819.05,802.03],["Z"]],"sombra":[["M",809.7,804.97],["L",559.4,1117.04],["L",604.18,1118.41],["C",604.18,1118.41,675.99,1016.68,716.79,968.11],["C",756.77,920.51,840.62,809.53,840.62,809.53],["L",809.7,804.97],["Z"]]};
const TAU=Math.PI*2,{sin,cos,abs,min,max,hypot,sqrt,exp,atan2,PI}=Math;
const ORO='#fdc224',CLARO='#ffd67b',OCRE='#8b6500',NOCHE='#000a1d',AZUL='#243e70';
const lim=(x,a=0,b=1)=>x<a?a:x>b?b:x,mz=(a,b,t)=>a+(b-a)*t,sv=x=>(x=lim(x),x*x*(3-2*x)),svv=x=>(x=lim(x),x*x*x*(x*(6*x-15)+10)),tramo=(t,a,b)=>sv((t-a)/(b-a)),pulso=(t,a,b,c,d)=>tramo(t,a,b)*(1-tramo(t,c,d));
const azar=s=>()=>(s=s*16807%2147483647)/2147483647;
const mezclaColor=(a,b,t)=>{const f=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),x=f(a),y=f(b);return `rgb(${x.map((v,i)=>Math.round(mz(v,y[i],t)))})`};
const MAR=1436,PROF=.3; // nivel del agua, y cuánto baja en pantalla lo que está más cerca (vista un poco desde arriba)

/* ---------- interpolación suave entre poses (cúbica monótona: pasa por cada pose sin frenarse ni pasarse) */
function curva(K){const n=K.length,x=K.map(k=>k[0]),y=K.map(k=>k[1]),d=[],m=[];for(let i=0;i<n-1;i++)d[i]=(y[i+1]-y[i])/(x[i+1]-x[i]);m[0]=m[n-1]=0;for(let i=1;i<n-1;i++){if(d[i-1]*d[i]<=0)m[i]=0;else{const a=x[i]-x[i-1],b=x[i+1]-x[i],w1=2*b+a,w2=b+2*a;m[i]=(w1+w2)/(w1/d[i-1]+w2/d[i])}}
 return t=>{if(t<=x[0])return y[0];if(t>=x[n-1])return y[n-1];let i=0;while(t>x[i+1])i++;const h=x[i+1]-x[i],s=(t-x[i])/h,s2=s*s,s3=s2*s;return (2*s3-3*s2+1)*y[i]+(s3-2*s2+s)*h*m[i]+(3*s2-2*s3)*y[i+1]+(s3-s2)*h*m[i+1]}}

/* ---------- el pescador */
const S=[548,820],E=[674,854],MA=[866,785],S2=[508,822],E2=[421,897],MB=[548,912],CADERA=[515,1075],CUELLO=[520,790];
const C=LOGO.cuerpo;
// torso, cabeza y piernas, sin brazos: donde estaban va el hombro
const TORSO=[...C.slice(0,4),['C',570,788,583,805,585,824],['L',587,841],...C.slice(19,66),['C',469,888,462,842,481,807],['C',488,797,499,795,500,790],...C.slice(71)];
const BRAZO=[['M',547,787],...C.slice(4,7),['C',700,838,700,868,670,876],...C.slice(16,19),['L',562,850],['C',535,862,512,836,517,812],['C',521,795,533,788,547,787],['Z']];
const ANTE=[['M',680,833],...C.slice(7,13),...C.slice(13,16),['C',645,874,646,834,680,833],['Z']];
const PUNO=[['M',846,811],['C',846,811,881,816,889,802],['C',894,792,899,778,898,768],['C',896,754,868,751,847,761],['C',832,768,824,782,822,797],['Z']];
const BRAZO2=[['M',499,792],['C',477,797,466,812,460,823],['L',434,856],['C',434,856,418,871,405,886],['C',385,914,405,917,406,917],['C',425,922,440,910,448,898],['L',528,846],['C',545,826,532,790,499,792],['Z']];
const ANTE2=[['M',406,917],['C',442,924,478,923,478,923],['L',546,926],['C',566,924,566,900,547,898],['L',424,876],['C',398,874,384,908,406,917],['Z']];
const pose={giro:0,cx:0,cy:0,cabeza:0,mx:866,my:785,bx:548,by:912};
const q=[0,0];
function dobla(x,y){ // cintura, rodillas y cuello: cada punto de la silueta se mueve con un peso suave
 if(y<812){const w=sv((812-y)/42),c=cos(pose.cabeza*w),s=sin(pose.cabeza*w),dx=x-CUELLO[0],dy=y-CUELLO[1];x=CUELLO[0]+dx*c-dy*s;y=CUELLO[1]+dx*s+dy*c}
 const w=sv((1135-y)/230),a=pose.giro*w,c=cos(a),s=sin(a),dx=x-CADERA[0],dy=y-CADERA[1],p=sv((1372-y)/270);
 q[0]=CADERA[0]+dx*c-dy*s+pose.cx*p;q[1]=CADERA[1]+dx*s+dy*c+pose.cy*p;return q}
const igual=(x,y)=>{q[0]=x;q[1]=y;return q};
function camino(c,P,f=igual){for(const s of P){if(s[0]=='Z')c.closePath();else if(s[0]=='C'){f(s[1],s[2]);const a=q[0],b=q[1];f(s[3],s[4]);const d=q[0],e=q[1];f(s[5],s[6]);c.bezierCurveTo(a,b,d,e,q[0],q[1])}else{f(s[1],s[2]);s[0]=='M'?c.moveTo(q[0],q[1]):c.lineTo(q[0],q[1])}}}
const hueso=(A,B,a,b)=>{const g=atan2(b[1]-a[1],b[0]-a[0])-atan2(B[1]-A[1],B[0]-A[0]),c=cos(g),s=sin(g);return(x,y)=>{x-=A[0];y-=A[1];q[0]=a[0]+x*c-y*s;q[1]=a[1]+x*s+y*c;return q}};
const D=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),L1=D(S,E),L2=D(E,MA),L3=D(S2,E2),L4=D(E2,MB);
function codo(h,m,a,b,lado){let dx=m[0]-h[0],dy=m[1]-h[1],d=hypot(dx,dy)||1;const r=lim(d,abs(a-b)+4,a+b-1);dx/=d;dy/=d;const M=[h[0]+dx*r,h[1]+dy*r],x=(a*a-b*b+r*r)/(2*r),y=sqrt(max(0,a*a-x*x))*lado;return[[h[0]+dx*x-dy*y,h[1]+dy*x+dx*y],M]}
// deja en `mano` la mano de adelante, ya con la pose
const mano=[866,785],mano2=[548,912];let piezas=null;
function articula(){const h=[...dobla(S[0],S[1])],h2=[...dobla(S2[0],S2[1])],[e,m]=codo(h,[pose.mx,pose.my],L1,L2,lim((pose.mx-h[0])/120,-1,1)),[e2,m2]=codo(h2,[pose.bx,pose.by],L3,L4,lim((pose.bx-h2[0]+60)/100,-1,1));
 mano[0]=m[0];mano[1]=m[1];mano2[0]=m2[0];mano2[1]=m2[1];piezas=[hueso(S,E,h,e),hueso(E,MA,e,m),hueso(S2,E2,h2,e2),hueso(E2,MB,e2,m2)]}
function pescador(c,col,exacto){c.fillStyle=col;c.beginPath();if(exacto){camino(c,C);c.fill();return}
 camino(c,TORSO,dobla);c.fill();for(const [P,f] of [[BRAZO2,piezas[2]],[ANTE2,piezas[3]],[BRAZO,piezas[0]],[ANTE,piezas[1]],[PUNO,piezas[1]]]){c.beginPath();camino(c,P,f);c.fill()}}

/* ---------- la atarraya: malla de rombos; el centro va atado a la cuerda y el borde lleva los plomos */
const n=26,m=8,RR=372,N=1+n*m,px=new Float64Array(N),py=new Float64Array(N),pz=new Float64Array(N),ax=new Float64Array(N),ay=new Float64Array(N),az=new Float64Array(N),vx=new Float64Array(N),vy=new Float64Array(N),vz=new Float64Array(N),anillo=new Uint8Array(N),ang=new Float64Array(N),mojado=new Uint8Array(N);
const id=(i,j)=>1+(i-1)*n+((j%n)+n)%n,hilos=[];
for(let i=1;i<=m;i++)for(let j=0;j<n;j++){anillo[id(i,j)]=i;ang[id(i,j)]=(j+(i%2)/2)*TAU/n}
{const pt=k=>{const r=RR*anillo[k]/m;return[r*cos(ang[k]),r*sin(ang[k])]},une=(a,b)=>hilos.push([a,b,D(pt(a),pt(b))]);for(let j=0;j<n;j++)une(0,id(1,j));for(let i=1;i<m;i++)for(let j=0;j<n;j++){une(id(i,j),id(i+1,j));une(id(i,j),id(i+1,i%2?j+1:j-1))}for(let j=0;j<n;j++)une(id(m,j),id(m,j+1))}
const HA=Int16Array.from(hilos,h=>h[0]),HB=Int16Array.from(hilos,h=>h[1]),HL=Float64Array.from(hilos,h=>h[2]),NH=hilos.length;
const cubierta=x=>1383-96*lim((x-282)/1413)**1.7; // borde de la barca
const red={peso:1,freno:0,empuje:0,largo:1e4,ata:false,barca:true,cierra:0,panza:0,agua:0,ejeX:0,ejeY:0,ejeZ:0};
function pasoRed(h){const g=1100;
 // eje de la red: del centro al promedio del borde
 let bx=0,by=0,bz=0;for(let j=0;j<n;j++){const k=id(m,j);bx+=px[k];by+=py[k];bz+=pz[k]}bx/=n;by/=n;bz/=n;red.ejeX=bx;red.ejeY=by;red.ejeZ=bz;
 for(let k=0;k<N;k++){const w=anillo[k]/m;let r;if(py[k]>MAR&&!red.barca){vy[k]+=(35+300*w*w)*red.peso*h;r=4.2-1.4*w;if(!mojado[k]){mojado[k]=1;if(anillo[k]==m)salpica(px[k],pz[k],hypot(vx[k],vy[k]))}}else{vy[k]+=g*h;vx[k]+=red.empuje*w*h;r=.22+.3*(1-w)+red.freno;if(py[k]<MAR-14&&mojado[k]){mojado[k]=0;if(anillo[k]>=m-1)gotea(k)}}
  if(red.cierra&&k){const f=anillo[k]/m,X=mz(px[0],bx,f),Z=mz(pz[0],bz,f),K=26*red.cierra*w;vx[k]-=(px[k]-X)*K*h;vz[k]-=(pz[k]-Z)*K*h;r+=2.2*red.cierra}
  const e=exp(-r*h);vx[k]*=e;vy[k]*=e;vz[k]*=e;ax[k]=px[k];ay[k]=py[k];az[k]=pz[k];px[k]+=vx[k]*h;py[k]+=vy[k]*h;pz[k]+=vz[k]*h}
 for(let it=0;it<9;it++){
  if(red.ata){const dx=px[0]-guia[0],dy=py[0]-guia[1],dz=pz[0],d=hypot(dx,dy,dz);if(d>red.largo){const s=red.largo/d;px[0]=guia[0]+dx*s;py[0]=guia[1]+dy*s;pz[0]=dz*s}}
  for(let i=0;i<NH;i++){const a=HA[i],b=HB[i],dx=px[b]-px[a],dy=py[b]-py[a],dz=pz[b]-pz[a],d2=dx*dx+dy*dy+dz*dz,L=HL[i];if(d2>L*L){const d=sqrt(d2),wa=a?.5:(red.ata?.06:.5),s=(d-L)/d;px[a]+=dx*s*wa;py[a]+=dy*s*wa;pz[a]+=dz*s*wa;px[b]-=dx*s*(1-wa);py[b]-=dy*s*(1-wa);pz[b]-=dz*s*(1-wa)}}}
 if(red.panza){ // la malla se abre alrededor de su eje, como una bolsa llena
  let ux=bx-px[0],uy=by-py[0],uz=bz-pz[0],l=hypot(ux,uy,uz)||1;ux/=l;uy/=l;uz/=l;const z=sqrt(max(1e-4,ux*ux+uy*uy)),ex=-uy/z,ey=ux/z,fx=-ey*uz,fy=ex*uz,fz=ey*ux-ex*uy,u=(hecho==1?.022:hecho==2?mz(.022,.1,tramo(t,T.jala,T.jala+1)):.1)*min(1,red.panza*2);
  for(let k=1;k<N;k++){const f=anillo[k]/m,b=red.panza*74*sin(PI*lim((f-.12)/.92))**.8,c=cos(ang[k])*b,s=sin(ang[k])*b,dx=px[k]-px[0],dy=py[k]-py[0],dz=pz[k]-pz[0],a=dx*ux+dy*uy+dz*uz;px[k]+=(ex*c+fx*s-dx+a*ux)*u;py[k]+=(ey*c+fy*s-dy+a*uy)*u;pz[k]+=(fz*s-dz+a*uz)*u}}
 if(red.barca)for(let k=0;k<N;k++){const f=1352+pz[k]*.02;if(py[k]>f&&px[k]>420){py[k]=f;px[k]=mz(px[k],ax[k],.6);pz[k]=mz(pz[k],az[k],.6)}}
 for(let k=0;k<N;k++){vx[k]=(px[k]-ax[k])/h;vy[k]=(py[k]-ay[k])/h;vz[k]=(pz[k]-az[k])/h}}
// el lanzamiento: el giro del pescador abre la red en un disco que vuela; un resorte suave la guía hacia ese disco y el resto es física
let vuelo=null;
function lanza(o){vuelo={...o,t:0,x:guia[0],y:guia[1],a:(()=>{let c=0,s=0;for(let j=0;j<n;j++){const k=id(m,j),g=atan2(pz[k]-pz[0],px[k]-px[0])-ang[k];c+=cos(g);s+=sin(g)}return atan2(s,c)})()};mojado.fill(0);red.barca=false}
function vuela(h){const o=vuelo;o.t+=h;const u=o.t,x=o.x+o.V[0]*u,y=o.y+o.V[1]*u+550*u*u,ab=svv(u/o.abre),f=mz(o.fi[0],o.fi[1],sv(u/o.dura)),r=RR*mz(.12,1.02,ab),g=o.a+o.gira*u,cf=cos(f),sf=sin(f),K=o.K*mz(1,.3,sv((u-o.abre)/.5)),V=2*sqrt(K)*.62,sube=130*sin(PI*min(1,.12+ab*.62));
 for(let k=0;k<N;k++){if(mojado[k])continue;const w=anillo[k]/m,c=cos(ang[k]+g)*r*w,s=sin(ang[k]+g)*r*w,l=sube*(1-w)**1.5,X=x+c-l*.55,Y=y+s*sf-l*cf+o.cae*c*ab,Z=s*cf+l*sf*.5,wv=o.gira*ab;
  vx[k]+=((X-px[k])*K+(o.V[0]-s*wv-vx[k])*V)*h;vy[k]+=((Y-py[k])*K+(o.V[1]+1100*u+c*sf*wv-vy[k])*V-1100+1100)*h;vz[k]+=((Z-pz[k])*K+(c*cf*wv-vz[k])*V)*h}}
const guia=[866,785];

/* ---------- salpicaduras: gotas con peso y aros en el agua */
const gotas=[],aros=[];let suerte=azar(7);
function salpica(x,z,v){const u=min(1,v/900);for(let i=0;i<3;i++)gotas.push({x:x+(suerte()-.5)*20,y:MAR-2,z,vx:(suerte()-.5)*260,vy:-(170+suerte()*430)*u,vz:(suerte()-.5)*80,r:2.4+suerte()*4.4,v:0});if(suerte()<.3)aro(x,z,.35+suerte()*.25)}
function gotea(k){if(suerte()<.5)gotas.push({x:px[k],y:py[k],z:pz[k],vx:vx[k]*.2,vy:20,vz:0,r:2+suerte()*2.6,v:0})}
const aro=(x,z,f)=>{aros.push({x,z,f,t:0});if(aros.length>40)aros.shift()};
function pasoAgua(h){for(let i=gotas.length;i--;){const g=gotas[i];g.vy+=1100*h;g.x+=g.vx*h;g.y+=g.vy*h;g.z+=g.vz*h;g.v+=h;if(g.y>MAR&&g.vy>0){if(suerte()<.12)aro(g.x,g.z,.12);gotas.splice(i,1)}}for(let i=aros.length;i--;){const a=aros[i];a.t+=h;if(a.t>3.2)aros.splice(i,1)}}

/* ---------- pececitos */
const peces=[];
function siembra(P=5){const r=azar(41);peces.length=0;for(let i=0;i<P;i++)peces.push({i,a:r()*TAU,r:120+r()*190,w:(.5+r()*.35),z:-60+r()*40,t:64+r()*22,f:r()*TAU,modo:0,x:2050,y:MAR+90,vx:0,vy:0,g:0,k:.42+.11*i%.5,l:(r()-.5)})}
function pasoPeces(h,t){for(const p of peces){p.f+=h*(p.modo==1?26:9);
 if(p.modo==0){p.a+=p.w*h;const e=hecho==1?tramo(t,T.jala-.95,T.jala-.3):0,x=mz(CENTRO.x,(px[0]+red.ejeX)/2,e)+cos(p.a)*p.r*1.25*(1-.82*e),y=mz(MAR+CENTRO.y,(py[0]+red.ejeY)/2+PROF*pz[0]-30,e)+sin(p.a*1.3+p.i)*34+p.i*13;const g=atan2(y-p.y,x-p.x);if(hypot(x-p.x,y-p.y)>.01)p.g=giraA(p.g,g,h*8);p.x=x;p.y=y}
 else if(p.modo==1){const f=.37+.07*p.i,d=[-26,24,-6,30,-28][p.i%5]*red.panza;const X=mz(px[0],red.ejeX,f)+d,Y=mz(py[0],red.ejeY,f)+PROF*mz(pz[0],red.ejeZ,f);const e=1-exp(-h*p.pega);p.pega=min(60,p.pega+h*26);p.x+=(X-p.x)*e;p.y+=(Y-p.y)*e;p.g=giraA(p.g,-PI/2+.55*(p.i%2?1:-1)+.32*sin(t*(11+p.i)+p.i*2)*(.55+.45*sin(t*1.7+p.i)),h*9)}
 else if(p.modo==2){p.vy+=1100*h;p.x+=p.vx*h;p.y+=p.vy*h;p.g=giraA(p.g,atan2(p.vy,p.vx),h*10);if(p.y>1392&&p.vy>0){p.modo=3;barca.vg+=.012;barca.vy+=7}}
 else if(p.modo==4){p.vy+=1100*h;p.x+=p.vx*h;p.y+=p.vy*h;p.g=giraA(p.g,atan2(p.vy,p.vx),h*14);if(p.y>MAR+20&&p.vy>0){salpica(p.x,60,520);salpica(p.x,60,420);aro(p.x,60,.5);p.modo=3}}}}
const giraA=(a,b,k)=>{let d=(b-a)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return a+d*min(1,k)};
const ANCHO=[.02,.13,.185,.19,.165,.12,.07,.032];
// un pez mirando hacia +x, de largo l, con la ola que le recorre el cuerpo
function pez(c,x,y,g,l,fase){const co=cos(g),si=sin(g),P=[],Q=[];const w=(u,v)=>[x+(u*co-v*si)*l,y+(u*si+v*co)*l],o=u=>.11*(.12+u*u)*sin(fase-u*4.2);
 for(let i=0;i<8;i++){const u=i/7*.8,b=o(u)*1;P.push(w(.5-u,b-ANCHO[i]));Q.push(w(.5-u,b+ANCHO[i]))}
 const b=o(1.02),cA=w(-.52,b-.17),cB=w(-.52,b+.17),cM=w(-.42,o(.94));
 const pa=(A)=>{for(let i=1;i<A.length-1;i++){const a=A[i],b=A[i+1];c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}};
 c.moveTo(...w(.52,0));pa([0,...P]);c.lineTo(...P[7]);c.quadraticCurveTo(...w(-.4,o(.9)-.05),...cA);c.quadraticCurveTo(...cM,...cB);c.quadraticCurveTo(...w(-.4,o(.9)+.05),...Q[7]);Q.reverse();pa([0,...Q]);c.lineTo(...w(.52,0));c.closePath();return w}

/* ---------- la barca flota: resorte sobre el oleaje, con empujones */
const barca={y:0,vy:0,g:0,vg:0};let CENTRO={x:2050,y:92};
const ola=(x,t)=>8*sin(x*.0040-t*1.15)+5*sin(x*.0083+t*.8+1.2)+1.1*sin(x*.017-t*1.7);
function pasoBarca(h,tm,fuerza){const Y=(ola(600,tm)+ola(1000,tm)+ola(1400,tm))/3*fuerza,G=atan2(ola(1500,tm)-ola(500,tm),1000)*1.1*fuerza;barca.vy+=((Y-barca.y)*16-barca.vy*3.2)*h;barca.vg+=((G-barca.g)*14-barca.vg*2.6)*h;barca.y+=barca.vy*h;barca.g+=barca.vg*h}

/* ---------- guion: tiempos (s) y poses */
const T={cae:.25,saca:3.1,alza:3.95,atras:4.95,suelta:6.4,jala:9.3,sube:11.55,vacia:12.3,atras2:13.55,suelta2:15.0,frena:15.45,forma:15.5,formada:16.8,vuelve:17.7,llega:19.2,fin:20};
const POSES=[// t, giro, cadera x, cadera y, cabeza, mano x,y, otra mano x,y
[0,0,0,0,0,866,785,548,912],[0.3,0,0,0,0,866,785,548,912],[1.55,.03,0,0,0,690,1092,548,912],[2.3,.02,0,0,-.12,684,1096,548,912],[3,.03,0,0,.05,690,1092,548,912],
[3.85,.74,14,58,.12,812,1262,566,1130],[4,.74,14,58,.12,812,1262,566,1130],[4.75,-.06,-4,0,-.1,786,722,690,940],[5.05,-.05,-6,2,-.02,776,730,680,930],
[5.42,-.12,-14,10,.02,600,1118,520,1090],[5.76,-.31,-36,24,.12,310,1072,274,1000],[5.98,-.34,-40,28,.12,296,1062,262,986],[6.22,-.05,0,28,.1,640,1132,500,1110],[6.4,.17,28,6,0,884,850,760,930],[6.6,.21,34,8,-.06,906,722,850,780],
[7.4,.1,14,0,-.06,874,800,740,940],[9,.07,8,0,.04,868,838,700,960],
[9.4,.13,16,4,.04,902,846,640,926],[9.95,-.17,-22,14,.06,640,926,900,846],[10.4,.05,4,6,.04,894,838,640,930],[10.95,-.18,-24,14,.04,640,900,886,800],[11.5,-.04,-6,4,-.04,872,742,700,880],
[11.95,-.08,-10,0,-.12,852,676,712,846],[12.3,-.07,-8,0,.06,850,680,712,850],[12.56,.02,4,4,.12,884,742,760,880],[12.82,-.05,-4,0,.1,838,672,712,860],[13.55,-.05,-6,2,0,780,726,680,930],
[13.95,-.12,-14,10,.02,600,1118,520,1090],[14.32,-.32,-38,26,.1,308,1070,272,998],[14.55,-.35,-42,30,.1,294,1060,260,984],[14.8,-.05,0,28,.05,646,1130,510,1100],[15,.17,28,4,-.05,892,836,770,920],[15.22,.17,26,2,-.12,898,716,830,770],[16.1,0,0,0,0,866,785,548,912],[30,0,0,0,0,866,785,548,912]];
const canal=['giro','cx','cy','cabeza','mx','my','bx','by'].map((k,i)=>[k,curva(POSES.map(p=>[p[0],p[i+1]]))]);
const posa=t=>{for(const [k,f] of canal)pose[k]=f(t);articula()};

/* ---------- red ↔ logo */
const NOD=LOGO.nodos,NN=NOD.length-1; // el último nodo es la mano
const nodos=NOD.map(p=>[p[0],p[1]]);let elegidos=null,D0=null;
const caen=NOD.map((p,i)=>({d:.28*(1-lim((p[0]-860)/860)),x:i==NN?900:mz(930,1330,lim((p[0]-900)/800))}));
function eligeNodos(){const usados=new Set,f=RR*svv(vuelo.t/vuelo.abre)/395;elegidos=NOD.slice(0,NN).map(([x,y])=>{x=px[0]+(x-1322)*f;y=py[0]+PROF*pz[0]+(y-872)*f;let b=-1,mejor=1e9;for(let k=1;k<N;k++){if(usados.has(k))continue;const d=hypot(px[k]-x,py[k]+PROF*pz[k]-y);if(d<mejor){mejor=d;b=k}}usados.add(b);return b})}
const sx=k=>px[k],sy=k=>py[k]+PROF*pz[k];
const X=new Float64Array(N),Y=new Float64Array(N);
/* ---------- estado y reloj */
const PASO=1/120;let t=0,mundo=0,resto=0,hecho=0,escena=null;
function reinicia(){t=mundo=resto=0;hecho=0;suerte=azar(7);gotas.length=aros.length=0;Object.assign(barca,{y:0,vy:0,g:0,vg:0});elegidos=vuelo=null;CENTRO={x:2050,y:92};siembra(escena&&escena.peces||5);
 Object.assign(red,{largo:1e4,ata:false,barca:true,cierra:0,panza:0,freno:0,empuje:0});const r=azar(5);for(let k=0;k<N;k++){const w=anillo[k]/m;px[k]=880+cos(ang[k])*w*230+r()*20;py[k]=1330-60*(1-w)-r()*30;pz[k]=sin(ang[k])*w*120-20;vx[k]=vy[k]=vz[k]=0;mojado[k]=0}for(let i=0;i<150;i++)pasoRed(PASO);posa(0)}
const ritmo=t=>1-svv((t-T.frena)/(T.formada-.25-T.frena)); // el tiempo del mar y de la red se detiene al congelarse
function paso(h){t+=h*(escena&&escena.vel?escena.vel(t):1);const r=ritmo(t),hm=h*r;mundo+=hm;posa(t);
 const jalando=tramo(t,T.jala-.4,T.jala)*(1-tramo(t,T.jala+1.8,T.sube));guia[0]=mz(mano[0],904,jalando);guia[1]=mz(mano[1],842,jalando);
 if(!red.ata&&t>T.alza){red.ata=true;red.l0=hypot(px[0]-guia[0],py[0]-guia[1],pz[0]);red.largo=red.l0}
 if(red.ata&&t<T.suelta)red.largo=mz(red.l0,16,tramo(t,T.alza,T.alza+.35));
 red.freno=t<T.suelta?mz(4.2,1.5,tramo(t,4.9,5.4)):hecho==2?mz(1.1,2.6,tramo(t,T.sube-.2,T.sube+.4)):hecho==3?mz(2.8,1.5,tramo(t,T.atras2,T.atras2+.5)):0;red.empuje=-3600*(pulso(t,5.2,5.4,5.9,6.05)+pulso(t,13.75,13.95,14.45,14.62));if(hecho==0||hecho==3&&t>T.vacia+.9){const u=tramo(t,hecho?T.vacia+.9:T.alza,hecho?T.atras2:T.atras);red.cierra=.1*u;red.panza=.32*u}
 if(hecho==0&&t>=T.suelta){hecho=1;red.cierra=0;lanza({V:[885,-300],abre:.52,gira:3.4,fi:[.85,.04],dura:1.3,K:190,cae:.12});barca.vg-=.10;barca.vy+=30}
 if(hecho==1){red.largo=1e4;}if(hecho==4)red.largo=1e4;
 if(hecho==1&&t>=T.jala){hecho=2;red.l0=hypot(px[0]-guia[0],py[0]-guia[1],pz[0]);for(const p of peces){p.modo=1;p.pega=5}}
 if(hecho>=1&&hecho<3){red.cierra=tramo(t,T.jala-.7,T.jala+.7);red.panza=max(tramo(t,T.jala-.6,T.jala+.5),.8*min(1,red.cierra*9))}
 if(hecho==2){const j=t-T.jala,c=.34*svv((j-.1)/.62)+.33*svv((j-.95)/.72)+.33*svv((j-1.62)/.95);red.largo=mz(red.l0,18,c)}
 if(hecho==2&&t>=T.vacia){hecho=3;red.barca=false}
 if(hecho==3){if(t<T.vacia+.9)red.cierra=max(0,1-(t-T.vacia)/.25);red.panza=max(0,1-(t-T.vacia)/.5);peces.forEach((p,i)=>{if(p.modo==1&&t>T.vacia+.05+i*.085){p.modo=2;p.vx=[60,150,20,190,110][i%5];p.vy=-60-40*(i%3)}})}
 if(hecho==3&&t>=T.suelta2){hecho=4;red.cierra=red.panza=0;lanza({V:[470,-490],abre:.5,gira:3,fi:[.9,1.15],dura:.8,K:200,cae:0});barca.vg-=.08;barca.vy+=24}
 if(hecho==4&&t>=T.forma&&!elegidos)eligeNodos();
 if(r>.002){if(vuelo&&(hecho==4||t<T.suelta+1.7)&&(hecho==1||hecho==4))vuela(hm);pasoRed(hm);pasoAgua(hm);pasoPeces(hm,mundo)}
 const f=tramo(t,.7,2.4)*(1-tramo(t,T.frena+.2,T.formada-.1));pasoBarca(h,mundo,f);if(t>T.frena){const e=exp(-h*3.2*tramo(t,T.frena,T.formada));barca.y*=e;barca.g*=e;if(t>T.formada)barca.y=barca.g=barca.vy=barca.vg=0}
 escena&&escena.paso&&escena.paso(h,t,hm)}
const avanza=dt=>{resto+=dt;while(resto>=PASO){resto-=PASO;paso(PASO)}};

/* ---------- dibujo de la figura */
function malla(c,o){ // o: color, alfa, grueso, plomos
 const M=elegidos?svv((t-T.forma)/(T.formada-T.forma)):0;
 for(let k=0;k<N;k++){X[k]=sx(k);Y[k]=sy(k)}
 if(elegidos){const P=elegidos.map(k=>[X[k],Y[k]]);for(let i=0;i<NN;i++){nodos[i][0]=mz(P[i][0],NOD[i][0],M);nodos[i][1]=mz(P[i][1],NOD[i][1],M)}
  for(let k=0;k<N;k++){let a=0,b=0,s=1e-9;for(let i=0;i<NN;i++){const w=1/((X[k]-P[i][0])**2+(Y[k]-P[i][1])**2+5000)**1.1;a+=w*(nodos[i][0]-P[i][0]);b+=w*(nodos[i][1]-P[i][1]);s+=w}X[k]+=a/s;Y[k]+=b/s}}
 const al=o.alfa*(1-tramo(M,.3,.85));if(al>.01){c.globalAlpha=al;c.strokeStyle=o.color;c.lineWidth=o.grueso;c.lineJoin='round';for(const agua of o.soloAgua?[1]:o.sinAgua?[0]:[0,1]){let hay=0;c.globalAlpha=al*(agua?o.hondo??.28:1);c.beginPath();for(let i=0;i<NH;i++){const a=HA[i],b=HB[i];if((py[a]+py[b]>2*MAR&&!red.barca&&t<T.suelta2)!=agua)continue;hay=1;c.moveTo(X[a],Y[a]);c.lineTo(X[b],Y[b])}hay&&c.stroke()}
  for(const agua of o.soloAgua?[1]:o.sinAgua?[0]:[0,1]){let hay=0;c.globalAlpha=min(1,al*1.35)*(agua?o.hondo??.28:1);c.lineWidth=o.grueso*2;c.beginPath();for(let j=0;j<n;j++){const a=id(m,j),b=id(m,j+1);if((py[a]+py[b]>2*MAR&&!red.barca&&t<T.suelta2)!=agua)continue;hay=1;c.moveTo(X[a],Y[a]);c.lineTo(X[b],Y[b])}hay&&c.stroke()}
  if(o.plomos){c.fillStyle=o.color;c.globalAlpha=al;c.beginPath();for(let j=0;j<n;j++){const k=id(m,j);if(py[k]>MAR&&!red.barca)continue;c.moveTo(X[k]+o.plomos,Y[k]);c.arc(X[k],Y[k],o.plomos,0,TAU)}c.fill()}}
 c.globalAlpha=1;return M}
// los nodos e hilos gruesos del logo, con grosor g (0 a 1)
function trama(c,col,osc,g,brillo){for(const cual of [1,0]){c.fillStyle=cual?osc:col;c.beginPath();for(const [a,b,o,P] of LOGO.aristas){if(o!=cual)continue;const A=nodos[a],B=nodos[b],dx=B[0]-A[0],dy=B[1]-A[1],l=hypot(dx,dy)||1;P.forEach(([u,v],i)=>{const x=A[0]+dx*u-dy/l*v*g,y=A[1]+dy*u+dx/l*v*g;i?c.lineTo(x,y):c.moveTo(x,y)});c.closePath()}c.fill();
  for(let i=0;i<NN;i++){if(NOD[i][2]!=cual)continue;const r=29.867*sv(g*1.15);if(r<.3)continue;const br=brillo?brillo(i):0;c.beginPath();c.arc(nodos[i][0],nodos[i][1],r,0,TAU);c.fill();if(br>.01){c.globalAlpha=br;c.fillStyle='#fff6da';c.beginPath();c.arc(nodos[i][0],nodos[i][1],r,0,TAU);c.fill();c.globalAlpha=1;c.fillStyle=cual?osc:col}}}}
function conBarca(c,f){c.save();c.translate(1000,MAR+barca.y);c.rotate(barca.g);c.translate(-1000,-MAR);f();c.restore()}
// punto de la barca → escena
const sube=(x,y)=>{const co=cos(barca.g),s=sin(barca.g),X=x-1000,Y=y-MAR;return[1000+X*co-Y*s,MAR+barca.y+X*s+Y*co]};
function cuerda(c,o,k){ // de la mano al centro de la red, y de la mano a la cadera
 const [hx,hy]=sube(mano[0],mano[1]),[ox,oy]=sube(mano2[0],mano2[1]),M=elegidos?svv((t-T.forma)/(T.formada-T.forma)):0,al=o.alfa*(1-tramo(M,.2,.8));c.strokeStyle=o.color;c.lineWidth=o.grueso*1.7;c.lineCap='round';
 if(red.ata&&al>.01){c.globalAlpha=al;const x=X[0],y=Y[0],d=hypot(x-hx,y-hy),fl=t<T.jala?mz(.05,.13,tramo(t,T.suelta+.4,T.suelta+2)):t<T.suelta2?0:.06,co=d*fl*(1-tramo(t,T.jala-.4,T.jala)*(t<T.suelta2));c.beginPath();
  if(t>T.jala-.4&&t<T.sube){const j=tramo(t,T.jala-.4,T.jala)*(1-tramo(t,T.jala+1.9,T.sube)),u=mz(1,sv((hx-ox)/150+.5),j),fx=mz(ox,hx,u),fy=mz(oy,hy,u);c.moveTo(x,y);c.quadraticCurveTo((fx+x)/2,(fy+y)/2+co,fx,fy);c.lineTo(mz(hx,ox,u),mz(hy,oy,u));c.stroke();c.globalAlpha=al*j;c.beginPath();const [px2,py2]=sube(mz(mz(ox,hx,1-u),620,.5),1330),lx=mz(hx,ox,u),ly=mz(hy,oy,u);c.moveTo(lx,ly);c.quadraticCurveTo(lx+12,ly+190,px2+60,py2)}
  else{c.moveTo(hx,hy);c.quadraticCurveTo((hx+x)/2,(hy+y)/2+co,x,y)}c.stroke()}
 c.globalAlpha=1}
function lazo(c,col,osc){ // la cuerda gruesa del logo, de la mano a la cadera
 const a=max(1-tramo(t,.3,.75),tramo(t,T.forma+.55,T.formada));if(a<=0)return;const s=t<2?1:mz(.25,1,a),ex=t<2?svv((t-.25)/.6):0;c.save();c.globalAlpha=a;const f=(x,y)=>{q[0]=mz(x,700,ex*.25);q[1]=y+ex*ex*330;return q};c.fillStyle=osc;c.beginPath();camino(c,LOGO.sombra,f);c.fill();c.fillStyle=col;c.beginPath();camino(c,LOGO.lazo,f);c.fill();c.restore()}
function casco(c,col){c.fillStyle=col;c.beginPath();camino(c,LOGO.casco);c.fill()}
// la red del logo se suelta de la mano y cae dentro de la barca
function caeRed(){for(let i=0;i<=NN;i++){const a=lim((t-T.cae-caen[i].d)/.78),y=a*a;nodos[i][0]=mz(NOD[i][0],caen[i].x,sv(a)*.9);nodos[i][1]=mz(NOD[i][1],1400+10*(i%3),y)}}
const pieza={get exacta(){return t<=.3||t>=16.15}};
// dibuja todo lo del pescador. o: {fig,osc,hilo,alfa,grueso,plomos,pez,brillo}
function figura(c,o){let M=0;
 if(t<1.5){caeRed();lazo(c,o.fig,o.osc);trama(c,o.fig,o.osc,1)}
 else if(t>T.saca)M=malla(c,{color:o.hilo,alfa:o.alfa,grueso:o.grueso,plomos:o.plomos,...(o.malla||{})});
 if(o.peces!==0&&t<T.suelta2){for(const p of peces){if(p.modo==3||p.modo==0&&!o.sumergidos)continue;const dentro=p.modo==0||p.y>MAR+16?o.hondo??.5:1;c.globalAlpha=dentro*tramo(t,1.6,3);c.fillStyle=o.pez;c.beginPath();const w=pez(c,p.x,p.y,p.g,p.t,p.f);c.fill();if(o.ojo&&dentro==1){const e=w(.33,-.05);c.fillStyle=o.ojo;c.beginPath();c.arc(e[0],e[1],p.t*.035,0,TAU);c.fill()}}c.globalAlpha=1}
 if(t>T.saca)cuerda(c,{color:o.hilo,alfa:min(1,o.alfa*1.3),grueso:o.grueso});
 if(M>0){nodos[NN][0]=mz(mano[0],NOD[NN][0],M);nodos[NN][1]=mz(mano[1],NOD[NN][1],M);const g=tramo(M,.08,.95);lazo(c,o.fig,o.osc);c.globalAlpha=lim(g*3);trama(c,o.fig,o.osc,g,o.brillo);c.globalAlpha=1}
 conBarca(c,()=>{pescador(c,o.fig,pieza.exacta);casco(c,o.fig)});return M}
return{LOGO,T,TAU,MAR,PROF,ORO,CLARO,OCRE,NOCHE,AZUL,lim,mz,sv,svv,tramo,pulso,azar,mezclaColor,curva,camino,pez,ola,figura,malla,reinicia,avanza,ritmo,peces,gotas,aros,barca,red,mano,sube,nodos,NOD,salpica,aro,
 centro:c=>{CENTRO=c},get t(){return t},get mundo(){return mundo},set escena(e){escena=e},get escena(){return escena},px,py,pz,N,HA,HB,NH,anillo,sx,sy,get elegidos(){return elegidos}}
})();
/* 1. Tinta: el mar son trazos de pincel, como los de los títulos de la página. Se dibujan de afuera hacia adentro, a la vez */
(()=>{const P=window.PESCA,{T,TAU,MAR,PROF,ORO,CLARO,OCRE,NOCHE,AZUL,lim,mz,sv,svv,tramo,ola,azar}=P;
const r=azar(23),ruido=Array.from({length:64},r),nz=x=>{const i=Math.floor(x),f=sv(x-i);return mz(ruido[i&63],ruido[i+1&63],f)};
// un trazo de pincel sobre la curva y(x), entre a y b, con grosor g que respira y puntas afiladas
function pincel(c,y,a,b,g,s,punta=150){if(b-a<8)return;const n=Math.min(150,Math.max(10,Math.ceil((b-a)/26))),X=[],Y=[],G=[];for(let i=0;i<=n;i++){const x=mz(a,b,i/n),q=Math.min(1,(x-a)/punta,(b-x)/punta);X.push(x);Y.push(y(x));G.push(g*(.42+.58*nz(x*.0052+s*7.3))*Math.sqrt(lim(q))*.5)}
 c.moveTo(X[0],Y[0]);for(let i=1;i<=n;i++)c.lineTo(X[i],Y[i]-G[i]);for(let i=n;i>=0;i--)c.lineTo(X[i],Y[i]+G[i]*(.7+.6*nz(X[i]*.011+s)))}
// renglones del mar: altura respecto al agua, grosor, tinta, tramos
const REN=[[-128,5,'#4d6aa6',.55,.4],[-74,7,'#4d6aa6',.8,.55],[-30,6,'#fff',.45,.8],[8,17,'#fff',1,1],[62,8,'#fff',.62,1.1],[124,11,'#fff',.4,1.25],[204,8,'#5c7ab8',.85,1.4],[300,13,'#4d6aa6',.7,1.6],[430,9,'#36538f',.8,1.8],[590,14,'#2b4680',.8,2],[790,11,'#274076',.75,2.2],[1010,15,'#243e70',.7,2.4],[1270,12,'#213865',.7,2.6],[1560,16,'#1d3259',.7,2.8],[1880,13,'#182b4e',.7,3]].map((q,i)=>({y:q[0],g:q[1],c:q[2],a:q[3],amp:q[4],s:i,tramos:i==3?null:Array.from({length:6},(_,k)=>[k*1100+r()*500-2300,520+r()*620])}));
function renglones(E,c,t,cuales){const m=P.mundo,sal=E.mar2;for(const q of REN){if(!cuales(q))continue;if(MAR+q.y-60>E.y1)continue;const e=svv((t-.55-.09*q.s)/1.55);if(e<=0)continue;const cx=1000,med=Math.max(E.x1-cx,cx-E.x0)+80,ab=(1-e)*med,cie=svv((sal*1.5-.05*q.s))*med,y=x=>MAR+q.y+(ola(x*(.8+.1*q.s)+q.s*310,m*(1-.03*q.s))*1.25)*q.amp+golpe(x,q.y,m);
  c.globalAlpha=q.a;c.fillStyle=q.c;c.beginPath();const pon=(a,b)=>{a=Math.max(a,E.x0-60);b=Math.min(b,E.x1+60);for(const[u,v]of[[cx-med+0,cx-ab],[cx+ab,cx+med]]){let l=Math.max(a,u),h=Math.min(b,v);if(cie>0){if(v<=cx)h=Math.min(h,cx-cie);else l=Math.max(l,cx+cie)}if(ab<12&&cie<=0){pincel(c,y,a,b,q.g,q.s);return}pincel(c,y,l,h,q.g,q.s)}};
  if(!q.tramos)pon(E.x0-60,E.x1+60);else{const an=6600,des=(m*(10+q.s*3))%an;for(const[a,l]of q.tramos){let x=a+des;if(x>4300)x-=an;if(x<E.x1+60&&x+l>E.x0-60)pon(x,x+l)}}c.fill()}c.globalAlpha=1}
// el golpe de la red levanta una ola que se aleja
let g0=-9;const golpe=(x,y,m)=>{const d=m-g0;if(d<0||d>5)return 0;const l=Math.abs(x-2085)-d*330;return 26*Math.exp(-l*l/26000)*Math.exp(-d*.75)*Math.sin(l*.02)};
function aros(E,c,color){for(const a of P.aros){const u=a.t/3.2,R=(40+330*(1-Math.exp(-a.t*1.5)))*a.f*2,al=(1-u)**2;if(R<6)continue;c.globalAlpha=al*.9*(1-E.mar2);c.strokeStyle=color;c.lineWidth=(3+5*a.f)*(1-u*.6);c.beginPath();const y=MAR+PROF*a.z+12;c.ellipse(a.x,y,R,R*PROF,0,.25+a.f,2.7+a.f);c.stroke();c.beginPath();c.ellipse(a.x,y,R,R*PROF,0,3.5+a.f,5.7+a.f);c.stroke()}c.globalAlpha=1}
function gotas(E,c,color,k=1){c.fillStyle=color;c.globalAlpha=1-E.mar2;c.beginPath();for(const g of P.gotas){const y=g.y+PROF*g.z,v=Math.hypot(g.vx,g.vy),l=Math.min(16,v*.018),ux=g.vx/(v||1),uy=g.vy/(v||1),R=g.r*k;c.moveTo(g.x+R,y);c.ellipse(g.x-ux*l*.4,y-uy*l*.4,R+l*.45,R*.8,Math.atan2(uy,ux),0,TAU)}c.fill();c.globalAlpha=1}
const brillo=i=>{const d=[.35,.12,.3,.55,.6,.75,.95,.8,.35,.8,.95][i],u=P.t-T.formada-d*.9+.25;return u<0?0:.95*Math.exp(-u*3.2)*sv(u/.09)};
// el círculo de tinta detrás del pescador
function enso(E,c,t){const e=svv((t-1.1)/1.7),s=svv((t-T.formada-.2)/1.3);if(e<=s)return;const n=130,A=[],R=505,cx=930,cy=930,a0=-2.35,a=a0+s*6.05,b=a0+e*6.05;for(let i=0;i<=n;i++){const u=i/n,g=mz(a,b,u),q=(g-a0)/6.05,w=34*(.35+.65*nz(q*9))*Math.sqrt(Math.min(1,u*9,(1-u)*7))*(1-.55*q),rr=R+10*nz(q*4+3)-14*q;A.push([g,rr,w])}
 c.fillStyle=AZUL;c.globalAlpha=.85;c.beginPath();A.forEach(([g,r,w],i)=>{const x=cx+Math.cos(g)*(r+w/2),y=cy+Math.sin(g)*(r+w/2);i?c.lineTo(x,y):c.moveTo(x,y)});for(let i=n;i>=0;i--){const[g,r,w]=A[i];c.lineTo(cx+Math.cos(g)*(r-w/2),cy+Math.sin(g)*(r-w/2))}c.fill();c.globalAlpha=1}
P.UTIL={pincel,aros,gotas,brillo,nz};
P.ESCENAS=[{nombre:'Tinta',clase:'mar-1',peces:5,entra(){g0=-9},paso(h,t){if(g0<0&&P.gotas.length&&t<T.jala)g0=P.mundo},
 pinta(E,c,t){enso(E,c,t);renglones(E,c,t,q=>q.y<0);aros(E,c,'#fff');
  P.figura(c,{fig:ORO,osc:OCRE,hilo:CLARO,alfa:.8*tramo(t,T.saca,T.saca+.3),grueso:Math.max(2,1.05*E.px),plomos:4.6,pez:CLARO,ojo:NOCHE,sumergidos:1,hondo:.34,brillo});
  gotas(E,c,'#fff');renglones(E,c,t,q=>q.y>0)}}];
})();
/* 2. El mar es el grafo: los 8000 puntos y las líneas del grafo de la portada bajan y se vuelven el agua; al final suben y lo rehacen */
(()=>{const P=window.PESCA,{T,TAU,MAR,PROF,ORO,CLARO,OCRE,NOCHE,AZUL,lim,mz,sv,svv,tramo}=P,{aros,gotas,brillo}=P.UTIL;
const HOR=330,LEJOS=HOR/PROF; // altura del horizonte sobre el agua y la distancia que le corresponde
const VS=`precision highp float;attribute vec3 p;attribute vec4 s;uniform mat3 R;uniform vec4 E;uniform vec2 O;uniform vec4 C;uniform vec4 V;uniform vec4 M;uniform vec4 G;uniform vec4 A;varying vec4 v;
void main(){float azar=s.z,f=mix(.115,V.z,pow(s.y,1.75));float X=1000.+((s.x-.5)*V.x*1.24+V.y-1000.)/f,D=${LEJOS.toFixed(1)}*(1./f-1.);
 // oleaje: suma de olas largas que vienen hacia la barca, y los aros de la red al caer
 vec2 w=vec2(X,D);float t=M.y,h=17.*sin(X*.0031-t*.95+D*.0012)+12.*sin(D*.0052+t*1.1+X*.0011)+8.*sin((X*.7+D)*.0083-t*1.5)+3.5*sin((X-D*.8)*.019+t*2.1);
 float d=length(w-G.xy),u=t-G.z,z=d-380.*u,o=u<0.?0.:exp(-u*.62)*exp(-z*z/22000.)*G.w;h+=46.*o*cos(z*.028);h*=A.y;
 float y=${MAR.toFixed(1)}-${HOR.toFixed(1)}+${HOR.toFixed(1)}*f-h*f*.8+10.,x=1000.+(X-1000.)*f;
 vec2 mar=vec2((x*C.x+C.y)/C.z*2.-1.,1.-(y*C.x+C.w)/V.w*2.);
 vec3 q=R*((p*2.-1.)*E.w);float W=E.z-q.z;vec2 gr=vec2(q.x*E.x+O.x*W,q.y*E.y+O.y*W)/W;
 float e=clamp((M.x*1.5-azar*.5),0.,1.);e=e*e*e*(e*(6.*e-15.)+10.);
 vec2 g=mix(gr,mar,e);float c=sin(3.14159*e);g+=c*vec2(sin(azar*40.),cos(azar*57.))*.05;
 gl_Position=vec4(g,0.,1.);float cresta=smoothstep(-14.,34.,h+30.*o);
 float n=g.y,borde=smoothstep(-1.,-.62,n)*smoothstep(1.02,.72,n),bg=mix(.28,1.,clamp(q.z*.5+.5,0.,1.))*borde*.66,bm=mix(.16,1.,cresta)*smoothstep(.115,.3,f)*mix(1.,.55,smoothstep(1.2,2.3,f));
 vec3 oro=vec3(1.,.839,.482),azul=vec3(.30,.47,.86);v=vec4(mix(oro,mix(azul,mix(oro,vec3(1.),o*.6),cresta),e),mix(bg,bm,e)*M.z);
#ifdef PUNTO
 gl_PointSize=min(M.w*mix(1.,mix(.7,1.75,smoothstep(.1,1.6,f))*(.75+.6*cresta+o),e),30.);
#else
 gl_PointSize=1.;v.a*=mix(A.x,A.z*mix(.25,1.,cresta),e);
#endif
}`,FS=`precision mediump float;varying vec4 v;void main(){
#ifdef PUNTO
vec2 q=gl_PointCoord*2.-1.;float a=v.a*smoothstep(1.,.35,dot(q,q));
#else
float a=v.a;
#endif
gl_FragColor=vec4(v.rgb*a,a);}`;
let GL=null,datos=null;
// de cada punto: su lugar en el grafo y su lugar en el mar. El mar respeta el orden del grafo, para que los vecinos sigan cerca
function prepara(){if(datos)return datos;const M=window.MNIST,N=M?M.n:6000,U=new Float32Array(7*N),r=P.azar(77);let ar=null;
 if(M){const by=b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer},Q=new Uint16Array(by(M.p)),cu=new Uint8Array(by(M.c)),ve=new Uint16Array(by(M.v)),ord=Array.from({length:N},(_,i)=>i).sort((a,b)=>Q[a]-Q[b]),F=80,por=N/F;
  for(let f=0;f<F;f++){const g=ord.slice(Math.round(f*por),Math.round((f+1)*por)).sort((a,b)=>Q[N+a]-Q[N+b]);g.forEach((i,k)=>{U[7*i+3]=(f+r())/F;U[7*i+4]=(k+r())/g.length})}
  for(let i=0;i<N;i++){for(let k=0;k<3;k++)U[7*i+k]=Q[k*N+i]/65535;U[7*i+5]=.35*r()+.65*(1-Q[N*2+i]/65535)}
  const L=[];let k=0;for(let i=0;i<N;i++)for(let c=0;c<cu[i];c++,k++){const j=ve[k],dx=(U[7*i+3]-U[7*j+3])*1.6,dy=U[7*i+4]-U[7*j+4];if(dx*dx+dy*dy<.02)L.push(i,j)}ar=new Uint16Array(L)}
 else for(let i=0;i<N;i++){for(let k=0;k<3;k++)U[7*i+k]=.5;U[7*i+3]=r();U[7*i+4]=r();U[7*i+5]=r()}
 return datos={N,U,ar}}
function monta(E){const cv=document.createElement('canvas');E.mar.prepend(cv);const gl=cv.getContext('webgl',{alpha:true,depth:false,antialias:(devicePixelRatio||1)<1.5,premultipliedAlpha:true});if(!gl)return null;const d=prepara();
 const prog=def=>{const h=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,def+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},g=gl.createProgram();gl.attachShader(g,h(gl.VERTEX_SHADER,VS));gl.attachShader(g,h(gl.FRAGMENT_SHADER,FS));gl.bindAttribLocation(g,0,'p');gl.bindAttribLocation(g,1,'s');gl.linkProgram(g);const u={};for(const k of 'REOCVMGA')u[k]=gl.getUniformLocation(g,k);return{g,u}};
 const g={cv,gl,d,pr:[prog(''),prog('#define PUNTO\n')]};gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,d.U,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(0,3,gl.FLOAT,false,28,0);gl.vertexAttribPointer(1,4,gl.FLOAT,false,28,12);if(d.ar){gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,d.ar,gl.STATIC_DRAW)}gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);mira(g);return g}
// copia la posición exacta del grafo de la portada en este momento
function mira(g){g.R=new Float32Array([1,0,0,0,1,0,0,0,1]);g.E=[1.6,1.6,3.1,.9];g.O=[0,0];const G=window.GRAFO;g.hay=false;if(!G||!G.listo||!G.lienzo.isConnected||document.querySelector('.portada').dataset.modo==2)return;try{const o=G.lienzo.getContext('webgl'),p=o.getParameter(o.CURRENT_PROGRAM),u=n=>o.getUniform(p,o.getUniformLocation(p,n));const T=u('T');g.R=u('R');g.E=[...u('E')];g.O=[T[2],T[3]];g.tam=T[0]/(o.drawingBufferWidth/innerWidth)||2.3;g.hay=true}catch{}}
function dibuja(E,t){const g=GL;if(!g)return;const{gl,d,cv}=g,k=E.cam.k,dp=Math.min(devicePixelRatio||1,E.tope,1.75),w=Math.round(E.W*dp),h=Math.round(E.H*dp);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 const m=svv((t-.25)/2.5)*(1-svv((t-T.formada-.55)/2.1)),ap=g.hay?Math.min(1,t/.3):m,fin=1-tramo(t,T.llega-.15,T.llega+.2);
 const med=(E.x0+E.x1)/2,an=Math.max(E.x1-E.x0,2600);
 for(const pt of[0,1]){if(!pt&&!d.ar)continue;const{g:p,u}=g.pr[pt];gl.useProgram(p);gl.uniformMatrix3fv(u.R,false,g.R);gl.uniform4f(u.E,...g.E);gl.uniform2f(u.O,...g.O);gl.uniform4f(u.C,k,E.ox,E.W,E.oy);gl.uniform4f(u.V,an,med,Math.max(2.35,(E.y1-MAR+HOR)/HOR+.2),E.H);
  gl.uniform4f(u.M,m,P.mundo,ap*fin,Math.max(1.5,(g.tam||2.2)*dp));gl.uniform4f(u.G,2085,60,g0,1);gl.uniform4f(u.A,.2,.4+.6*tramo(t,1,3),.34,0);
  pt?gl.drawArrays(gl.POINTS,0,d.N):gl.drawElements(gl.LINES,d.ar.length,gl.UNSIGNED_SHORT,0)}}
// pececitos hechos de puntos y líneas, como pedacitos del grafo
const PZ=[[.5,0],[.24,-.17],[-.04,-.17],[-.27,-.05],[-.52,-.2],[-.52,.2],[-.27,.05],[-.04,.17],[.24,.17],[.22,-.01]],PA=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,0],[9,0],[9,1],[9,8],[9,2],[9,7],[2,7],[3,6]];
function pecesRed(E,c,t){if(t>=T.suelta2)return;const g=Math.max(2,1.1*E.px);for(const p of P.peces){if(p.modo==3)continue;const hondo=p.modo==0||p.y>MAR+16;c.globalAlpha=(hondo?.5:1)*tramo(t,1.8,3.2);const co=Math.cos(p.g),s=Math.sin(p.g),l=p.t*1.22,Q=PZ.map(([u,v])=>{v+=.1*(.12+(.5-u)**2)*Math.sin(p.f-(.5-u)*4.2);return[p.x+(u*co-v*s)*l,p.y+(u*s+v*co)*l]});c.strokeStyle='#ffe9b8';c.lineWidth=g;c.beginPath();for(const[a,b]of PA){c.moveTo(...Q[a]);c.lineTo(...Q[b])}c.stroke();c.fillStyle='#fff3d2';c.beginPath();for(const[x,y]of Q){c.moveTo(x+g*1.7,y);c.arc(x,y,g*1.7,0,TAU)}c.fill()}c.globalAlpha=1}
// nudos encendidos de la malla
function nudos(E,c,t){if(t<T.saca||t>T.formada)return;const a=tramo(t,T.saca,T.saca+.4)*(1-tramo(t,T.forma+.4,T.forma+1.1)),r=Math.max(2.2,1.05*E.px)*(1-.45*P.red.panza);if(a<=0||P.elegidos)return;c.fillStyle='#ffe9b8';for(const agua of[0,1]){c.globalAlpha=a*(agua?.4:1);c.beginPath();for(let k=1;k<P.N;k++){if(P.anillo[k]<2||(P.py[k]>MAR&&!P.red.barca&&t<T.suelta2)!=agua)continue;const x=P.sx(k),y=P.sy(k);c.moveTo(x+r,y);c.arc(x,y,r,0,TAU)}c.fill()}c.globalAlpha=1}
let g0=99;
P.ESCENAS.push({nombre:'El grafo',clase:'mar-2',entra(E){g0=99;GL=monta(E);prende(false)},sale(){prende(true);if(GL){const x=GL.gl.getExtension('WEBGL_lose_context');setTimeout(()=>x&&x.loseContext(),700)}GL=null},paso(h,t){if(g0>90&&P.gotas.length&&t<T.jala)g0=P.mundo},
 pinta(E,c,t){dibuja(E,t);if(t>T.llega-.35&&!E.vuelto){E.vuelto=true;prende(true)}
  if(t<T.suelta2)pecesRed(E,c,t);P.figura(c,{fig:ORO,osc:OCRE,hilo:CLARO,alfa:.62*tramo(t,T.saca,T.saca+.3),grueso:Math.max(1.7,.85*E.px),plomos:6,peces:0,hondo:.42,brillo});nudos(E,c,t);
  gotas(E,c,'#ffe9b8',1.1);
  // el agua tapa la quilla: unas líneas de puntos por delante del casco
  const a=E.mar1*(1-E.mar2);if(a>.01){c.globalCompositeOperation='destination-out';c.globalAlpha=a;const y=x=>MAR+12+P.ola(x,P.mundo)*.8;c.beginPath();c.moveTo(150,MAR+90);for(let x=150;x<=1830;x+=30)c.lineTo(x,y(x));c.lineTo(1830,MAR+90);c.fill();c.globalCompositeOperation='source-over';c.globalAlpha=1}}});
function prende(si){const G=window.GRAFO,p=document.querySelector('.portada');document.body.classList.toggle('grafo-fuera',!si);if(G&&G.listo&&p&&p.dataset.modo!=2)G.enciende(si)}
})();
/* 3. Atardecer: el dorado con grano de la página sube como un cielo, y el pescador, la barca y la red quedan en silueta contra el sol.
   Cuando la red se congela, el sol se pone, vuelve la noche y la silueta se enciende con los colores del logo */
(()=>{const P=window.PESCA,{T,TAU,MAR,PROF,ORO,CLARO,OCRE,NOCHE,AZUL,lim,mz,sv,svv,tramo,ola,mezclaColor}=P,{gotas,brillo,nz}=P.UTIL;
// capas de agua, de atrás hacia adelante: [altura, color, amplitud, escala, velocidad]
const CAPAS=[[-150,'#e0a51f',.45,.0065,.5],[-92,'#c28c16',.7,.0052,-.65],[-40,'#9b7008',.95,.0043,.8],[14,'#6a4d06',1.15,.0036,-.95],[92,'#3c300f',1.5,.0029,1.1],[200,'#181d1e',1.9,.0023,-1.25],[345,NOCHE,2.3,.0019,1.4],[600,'#051330',2.6,.0016,-1.5],[880,'#0a1c3f',2.9,.0014,1.6],[1200,'#10264f',3.2,.0012,-1.7]];
const onda=(q,x,m)=>MAR+q[0]+q[2]*(9*Math.sin(x*q[3]+m*q[4]+q[0])+4.5*Math.sin(x*q[3]*2.3-m*q[4]*1.3+q[0]*.7)+1.6*Math.sin(x*q[3]*5.1+m*q[4]*2));
let g0=99;const golpe=(x,m)=>{const d=m-g0;if(d<0||d>5)return 0;const l=Math.abs(x-2085)-d*330;return 30*Math.exp(-l*l/26000)*Math.exp(-d*.75)*Math.sin(l*.02)};
function capa(E,c,q,i,t){if(MAR+q[0]-60>E.y1)return;const e=svv((t-.35-.07*Math.max(0,6-i))/1.7),s=svv((t-T.formada-.25-.06*Math.min(6,i))/1.7),baja=(1-e+s)*(E.y1-MAR-q[0]+90);if(e<=0||s>=1)return;const m=P.mundo,p=Math.max(14,9*E.px);c.fillStyle=q[1];c.beginPath();c.moveTo(E.x0-9,E.y1+9);for(let x=E.x0-9;x<=E.x1+p;x+=p)c.lineTo(x,onda(q,x,m)+golpe(x,m)*(.4+.12*i)+baja);c.lineTo(E.x1+p,E.y1+9);c.fill()}
function sol(E,c,t){const x=1180,R=470,fuera=E.y1+R*1.35,y=mz(mz(fuera,870,svv((t-.85)/1.9)),fuera,svv((t-T.formada-.1)/1.35))+tramo(t,2,T.formada)*170;if(y-R*1.3>E.y1)return null;
 c.fillStyle='#ffd15a';c.globalAlpha=.55;c.beginPath();c.arc(x,y,R*1.27,0,TAU);c.fill();c.globalAlpha=1;c.fillStyle='#ffe6ac';c.beginPath();c.arc(x,y,R,0,TAU);c.fill();return{x,y,R}}
// el reflejo: rayitas de luz sobre las capas del fondo, más anchas cuanto más cerca
function reflejo(E,c,t,s,desde,hasta){const a=tramo(t,1.6,2.8)*(1-tramo(t,T.formada-.1,T.formada+.8));if(!s||a<=0)return;const m=P.mundo;c.fillStyle='#ffe0a0';for(let i=desde;i<hasta;i++){const y=MAR-134+i*21,q=i/18,w=(330-90*q+60*Math.sin(i*2.1))*(.55+.45*Math.sin(m*(1.1+i%3*.35)+i*1.9)),h=5+q*7,x=s.x+Math.sin(m*.9+i*1.3)*26;if(w<24)continue;c.globalAlpha=a*(.78-.42*q);c.beginPath();c.ellipse(x,y+3*Math.sin(m*1.3+i),w,h*.5,0,0,TAU);c.fill();if(i%2){c.beginPath();c.ellipse(x+w*(1.25+.2*Math.sin(m+i)),y+2,w*.18,h*.4,0,0,TAU);c.fill()}}c.globalAlpha=1}
function aves(E,c,t){const a=tramo(t,2.2,3.4)*(1-tramo(t,T.formada-.4,T.formada+.4));if(a<=0)return;c.globalAlpha=a*.8;c.strokeStyle=NOCHE;c.lineWidth=Math.max(5,1.7*E.px);c.beginPath();for(const[i,x0,y0,l]of[[0,1500,560,34],[1,1585,600,27],[2,1440,622,24]]){const m=P.mundo,x=x0-m*17+9*Math.sin(m*.7+i),y=y0-m*5+7*Math.sin(m*.9+i*2),f=Math.sin(m*(5.2+i*.4)+i*2)*(.55+.45*Math.sin(m*.8+i));c.moveTo(x-l,y-l*(.18+.4*f));c.quadraticCurveTo(x-l*.45,y-l*(.42+.12*f),x,y);c.quadraticCurveTo(x+l*.45,y-l*(.42+.12*f),x+l,y-l*(.18+.4*f))}c.stroke();c.globalAlpha=1}
P.ESCENAS.push({nombre:'Atardecer',clase:'mar-3',peces:5,capas:'<div class="cielo-oro"></div>',entra(E){g0=99;E.cielo=E.mar.querySelector('.cielo-oro')},paso(h,t){if(g0>90&&P.gotas.length&&t<T.jala)g0=P.mundo},
 pinta(E,c,t){const e=svv((t-.2)/2),s=svv((t-T.formada-.15)/1.75),y=(1-e+s)*118;E.cielo.style.transform=`translate3d(0,${y.toFixed(2)}%,0)`;
  // la silueta es negra donde el cielo ya es dorado y dorada donde todavía es de noche: el cambio la recorre de arriba abajo
  const alto=lim(E.H*.6/640,330/640,1)*640,borde=(E.H*1.12*y/100-E.H*.12+alto*.42-E.oy)/E.cam.k,an=75*E.px,tinte=(a,b)=>{if(borde-an>1500)return a;if(borde+an<480)return b;const g=c.createLinearGradient(0,borde-an,0,borde+an);g.addColorStop(0,a);g.addColorStop(1,b);return g},col=tinte(ORO,NOCHE),osc=tinte(OCRE,'#3d3209'),S=sol(E,c,t);aves(E,c,t);
  capa(E,c,CAPAS[0],0,t);reflejo(E,c,t,S,0,3);capa(E,c,CAPAS[1],1,t);reflejo(E,c,t,S,3,5);capa(E,c,CAPAS[2],2,t);reflejo(E,c,t,S,5,8);
  P.figura(c,{fig:col,osc,hilo:col,alfa:.86*tramo(t,T.saca,T.saca+.3),grueso:Math.max(2.1,1.05*E.px),plomos:5,malla:{sinAgua:t<T.sube},pez:NOCHE,ojo:'#ffe6ac',sumergidos:0,hondo:.55,brillo});
  gotas(E,c,'#ffe6ac',1.15);
  capa(E,c,CAPAS[3],3,t);reflejo(E,c,t,S,8,11);capa(E,c,CAPAS[4],4,t);
  // la red y los peces se alcanzan a ver bajo el agua
  if(t>7.4&&t<11.2){c.globalAlpha=.4;P.malla(c,{color:'#ffd67b',alfa:.3*tramo(t,7.5,8)*(1-tramo(t,10.6,11.1)),grueso:Math.max(2,E.px),plomos:0,hondo:1,soloAgua:1})}
  c.globalAlpha=.5*tramo(t,2.4,3.6)*(1-tramo(t,T.formada-.4,T.formada));c.fillStyle='#ffd67b';if(t<T.jala+1.1)for(const p of P.peces){if(p.modo>1||p.modo==1&&p.y<MAR+40)continue;c.beginPath();P.pez(c,p.x,p.y+26,p.g,p.t,p.f);c.fill()}c.globalAlpha=1;
  capa(E,c,CAPAS[5],5,t);for(let i=6;i<10;i++)capa(E,c,CAPAS[i],i,t)}});
})();
/* 4. Bajo el agua: se ve el mar de corte. La cámara se hunde con la red, la acompaña mientras se cierra sobre los peces y sube con ella */
(()=>{const P=window.PESCA,{T,TAU,MAR,PROF,ORO,CLARO,OCRE,NOCHE,AZUL,lim,mz,sv,svv,tramo,pulso,ola,azar}=P,{gotas,brillo,nz}=P.UTIL;
const FONDO=600,r=azar(99);
const motas=Array.from({length:150},()=>({x:r()*3600-300,y:r()*1500,p:.55+r()*.9,s:r()*TAU,r:1.4+r()*2.6}));
let tope=0,banco=[],burbujas=[],g0=99,foco={x:2085,y:MAR};
function siembra(){banco=Array.from({length:46},(_,i)=>{const a=r()*TAU,q=190+r()*330;return{x:2100+Math.cos(a)*q*1.25,y:MAR+FONDO+Math.sin(a)*q*.55,vx:-Math.sin(a)*120,vy:Math.cos(a)*60,f:r()*TAU,t:34+r()*22,z:r(),q}});burbujas=[];foco={x:2085,y:MAR+80,vx:0,vy:0}}
// el banco da vueltas como un solo cuerpo y se abre cuando la red baja
function nada(h,t){const n=banco.length,cx=2085+60*Math.sin(P.mundo*.35),cy=MAR+FONDO+30*Math.sin(P.mundo*.5),ry=P.py[0],susto=tramo(t,T.suelta+2.1,T.suelta+3.1)*(1-tramo(t,T.jala+2.5,T.jala+4.5));
 for(const p of banco){let ax=0,ay=0,dx=p.x-cx,dy=(p.y-cy)*1.9,d=Math.hypot(dx,dy)||1,R=p.q*(1+susto*1.15);ax+=-dy/d*95-dx/d*(d-R)*1.5;ay+=dx/d*52-dy/d*(d-R)*.8;let sx=0,sy=0,vx=0,vy=0,m=0;
  for(const o of banco){if(o===p)continue;const a=p.x-o.x,b=p.y-o.y,e=a*a+b*b;if(e<4900){const w=1/(e+90);sx+=a*w;sy+=b*w}if(e<26000){vx+=o.vx;vy+=o.vy;m++}}
  ax+=sx*2600;ay+=sy*2600;if(m){ax+=(vx/m-p.vx)*1.1;ay+=(vy/m-p.vy)*1.1}
  if(susto>0){const a=p.x-P.px[0],b=p.y-(ry+150),e=Math.hypot(a,b)||1;if(e<430){const w=(1-e/430)*susto*900;ax+=a/e*w;ay+=b/e*w*.8}}
  p.vx+=ax*h;p.vy+=ay*h;const v=Math.hypot(p.vx,p.vy)||1,V=lim(v,70,mz(170,330,susto));p.vx*=V/v;p.vy*=V/v;if(p.y<MAR+170)p.vy+=220*h;p.x+=p.vx*h;p.y+=p.vy*h;p.f+=h*(5+V*.045)}
 for(let i=burbujas.length;i--;){const b=burbujas[i];b.y-=b.v*h;b.x+=Math.sin(P.mundo*3+b.s)*16*h;if(b.y<MAR+14)burbujas.splice(i,1)}
 if(g0<90&&P.mundo-g0<3.6&&r()<h*34){const k=1+Math.floor(r()*(P.N-1));if(P.py[k]>MAR+30)burbujas.push({x:P.px[k],y:P.py[k]+PROF*P.pz[k],v:120+r()*130,r:2.5+r()*6,s:r()*TAU})}}
const agua=(x,m)=>MAR+10+ola(x,m)*1.1+golpe(x,m);const golpe=(x,m)=>{const d=m-g0;if(d<0||d>5)return 0;const l=Math.abs(x-2085)-d*330;return 30*Math.exp(-l*l/26000)*Math.exp(-d*.75)*Math.sin(l*.02)};
function fondo(E,c,t){const e=E.mar1,s=E.mar2;if(e<=0||s>=1)return;const m=P.mundo,b=(1-e+s)*(E.y1-MAR+80),p=Math.max(16,9*E.px),y1=E.y1+9;const g=c.createLinearGradient(0,MAR+b,0,MAR+1500+b);g.addColorStop(0,'#284679');g.addColorStop(.2,'#1d3565');g.addColorStop(.55,'#0c1d40');g.addColorStop(1,'#020c22');
 c.fillStyle=g;c.beginPath();c.moveTo(E.x0-9,y1);for(let x=E.x0-9;x<=E.x1+p;x+=p)c.lineTo(x,agua(x,m)+b);c.lineTo(E.x1+p,y1);c.fill();
 // rayos de luz que entran inclinados
 c.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const x=150+i*430+60*Math.sin(m*.21+i*1.7),w=70+90*nz(i*3.1+m*.12),a=(.018+.032*nz(i*1.7+m*.23))*e*(1-s),L=1150,q=c.createLinearGradient(0,MAR+b,0,MAR+L+b);q.addColorStop(0,`rgba(140,175,240,${a.toFixed(3)})`);q.addColorStop(1,'rgba(140,175,240,0)');c.fillStyle=q;for(let k=0;k<5;k++){const d=w*(.62-.3*k/2);c.beginPath();c.moveTo(x-d,agua(x-d,m)+b);c.lineTo(x+w+d,agua(x+w+d,m)+b);c.lineTo(x+w*2.1+d*2.4-330,MAR+L+b);c.lineTo(x-w*.5-d*2.4-330,MAR+L+b);c.fill()}}c.globalCompositeOperation='source-over';
 // motas en suspensión, con profundidad
 c.fillStyle='#ffe9b8';const cx=(E.x0+E.x1)/2,cy=(E.y0+E.y1)/2;for(const k of[0,1,2]){c.globalAlpha=[.16,.3,.5][k]*e*(1-s);c.beginPath();for(const q of motas){if(Math.floor(q.p*2.05-1.1)!=k&&!(k==0&&q.p<.55))continue;const x=q.x+(cx-q.x)*(1-q.p)*.4+18*Math.sin(m*.4+q.s),y=MAR+60+(q.y+14*Math.sin(m*.5+q.s*2)+(cy-MAR-q.y)*(1-q.p)*.25)+b;if(y<agua(x,m)+30+b||y>E.y1||x<E.x0||x>E.x1)continue;const R=q.r*q.p*1.3;c.moveTo(x+R,y);c.arc(x,y,R,0,TAU)}c.fill()}c.globalAlpha=1}
function luna(E,c,t){const a=tramo(t,1,2.6)*(1-tramo(t,T.formada+.1,T.formada+1.2));if(a<=0)return;const x=1660,y=Math.max(265,tope+175)+90*(1-svv((t-1)/2.4));for(const[R,o]of[[215,.05],[165,.07],[125,.1]]){c.globalAlpha=a*o;c.fillStyle='#9db8ee';c.beginPath();c.arc(x,y,R,0,TAU);c.fill()}c.globalAlpha=a;c.fillStyle='#ffe9b8';c.beginPath();c.arc(x,y,88,0,TAU);c.fill();c.globalAlpha=1}
function superficie(E,c,t){const e=E.mar1,s=E.mar2;if(e<=0||s>=1)return;const m=P.mundo,b=(1-e+s)*(E.y1-MAR+80),p=Math.max(14,8*E.px),X=[];for(let x=E.x0-9;x<=E.x1+p;x+=p)X.push(x);
 // el agua que pasa por delante del casco
 c.fillStyle='#284679';c.globalAlpha=.72;c.beginPath();X.forEach((x,i)=>{const y=agua(x,m)+b;i?c.lineTo(x,y):c.moveTo(x,y)});for(let i=X.length;i--;)c.lineTo(X[i],MAR+64+8*Math.sin(X[i]*.006+m)+b);c.fill();
 c.globalAlpha=1;c.fillStyle='#fff';c.beginPath();const g=x=>(3.2+5.5*nz(x*.006+m*.25))*Math.max(1,.62*E.px);X.forEach((x,i)=>{const y=agua(x,m)+b-g(x)*.5;i?c.lineTo(x,y):c.moveTo(x,y)});for(let i=X.length;i--;)c.lineTo(X[i],agua(X[i],m)+b+g(X[i])*.5);c.fill()}
function pinceles(E,c,t,delante){const a=E.mar1*(1-E.mar2)*tramo(t,1.4,3);if(a<=0)return;for(const k of[0,1]){c.fillStyle=k?CLARO:'#8fa9da';c.globalAlpha=a*(k?.95:.42);c.beginPath();for(const p of banco)if((p.z>.52)==k&&p.x>E.x0-60&&p.x<E.x1+60)P.pez(c,p.x,p.y,Math.atan2(p.vy,p.vx),p.t*(k?1.15:.8),p.f);c.fill()}c.globalAlpha=1}
P.ESCENAS.push({nombre:'Bajo el agua',clase:'mar-4',peces:5,entra(){g0=99;siembra();P.centro({x:2085,y:FONDO});P.red.peso=2.35},sale(){P.red.peso=1},
 // el pescador espera mientras la red se hunde: su tiempo va más lento y el del agua sigue igual
 vel:t=>1-.66*pulso(t,T.suelta+1.45,T.suelta+1.75,T.jala-.45,T.jala-.05),
 paso(h,t){if(g0>90&&P.gotas.length&&t<T.jala)g0=P.mundo;nada(h*P.ritmo(t),t);const w=4.2,X=lim((P.px[0]+P.red.ejeX)/2,1500,2150),Y=Math.max((P.py[0]+P.red.ejeY)/2+70,MAR+80);foco.vx+=((X-foco.x)*w*w-foco.vx*2*w)*h;foco.vy+=((Y-foco.y)*w*w-foco.vy*2*w)*h;foco.x+=foco.vx*h;foco.y+=foco.vy*h},
 encuadre(t,W,H,base){const A=base(t,W,H),B=base(3,W,H);A.y-=H*.085;tope=1000-(B.y-H*.085)/B.k;const k=Math.min(W*(W<700?.9:.52)/1050,H*.86/900),x=foco.x,y=foco.y,D={k,x:W*(W<700?.5:.52)-(x-1000)*k,y:H*.5-(y-1000)*k};return{k:Math.exp(mz(Math.log(A.k),Math.log(D.k),this.u(t))),x:mz(A.x,D.x,this.u(t)),y:mz(A.y,D.y,this.u(t))}},
 u:t=>svv((t-T.suelta-1.15)/.95)*(1-svv((t-T.jala-.75)/1.35)),
 pinta(E,c,t){luna(E,c,t);fondo(E,c,t);pinceles(E,c,t);
  P.figura(c,{fig:ORO,osc:OCRE,hilo:CLARO,alfa:.85*tramo(t,T.saca,T.saca+.3),grueso:Math.max(1.9,1.05*E.px),plomos:4.8,pez:ORO,ojo:NOCHE,sumergidos:1,hondo:.95,brillo});
  if(burbujas.length){c.strokeStyle='#cfe0ff';c.lineWidth=Math.max(1.2,.7*E.px);c.globalAlpha=.7;c.beginPath();for(const b of burbujas){c.moveTo(b.x+b.r,b.y);c.arc(b.x,b.y,b.r,0,TAU)}c.stroke();c.globalAlpha=1}
  superficie(E,c,t);gotas(E,c,'#fff')}});
})();
/* Montaje: la nubecita, la cámara, el telón y el regreso a la portada */
(()=>{
const P=window.PESCA,{T,TAU,MAR,PROF,ORO,CLARO,OCRE,NOCHE,AZUL,lim,mz,sv,svv,tramo,pulso}=P,$=(s,e=document)=>e.querySelector(s),B=document.body;
const NUBE='M31 63C18 64 8 57 9 47C10 38 18 33 26 34C27 21 38 11 52 12C63 12 72 18 76 27C87 22 101 28 102 41C112 41 119 48 117 56C115 63 107 65 98 64C76 66 52 65 31 63Z';
const cuerpo=document.createElement('button');cuerpo.type='button';cuerpo.id='nubecita';cuerpo.setAttribute('aria-label','Una nubecita');
cuerpo.innerHTML=`<svg viewBox="0 0 126 92" aria-hidden="true"><g class="n"><path class="relleno" d="${NUBE}"/><path class="linea" pathLength="1" d="${NUBE}"/><path class="linea fina" pathLength="1" d="M38 33C42 26 50 23 57 26"/><g class="cara"><path class="ojo" d="M49 45v5"/><path class="ojo" d="M70 45v5"/><path class="boca" d="M55 52C58 55.500 62 55.500 65 52"/></g></g><g class="lluvia"><path pathLength="1" d="M42 70L38 80"/><path pathLength="1" d="M62 72L58 84"/><path pathLength="1" d="M83 70L79 80"/></g></svg>`;
const panel=document.createElement('div');panel.id='propuestas';panel.innerHTML=`<span>Propuestas</span>${P.ESCENAS.map((e,i)=>`<button type="button" data-p="${i}" aria-pressed="false"><b>${i+1}</b> ${e.nombre}</button>`).join('')}`;
B.append(panel);
let elegida=lim((+new URLSearchParams(location.search).get('p')||1)-1,0,P.ESCENAS.length-1)|0;
const marca=()=>panel.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i==elegida));marca();
// la nubecita vive en la portada; si la página se vuelve a armar (otro idioma, otra sección), vuelve a ponerse
const pon=()=>{const p=$('.portada');if(p&&cuerpo.parentNode!=p)p.append(cuerpo);panel.hidden=!p};pon();new MutationObserver(pon).observe($('#app'),{childList:true,subtree:true});

let E=null; // la función en curso
const VISTA=[277,515,1445,970];
function camLogo(){const r=$('.portada .pescador svg').getBoundingClientRect(),k=r.width/VISTA[2];return{k,x:r.left+(1000-VISTA[0])*k,y:r.top+(1000-VISTA[1])*k}}
const mezclaCam=(a,b,u)=>({k:Math.exp(mz(Math.log(a.k),Math.log(b.k),u)),x:mz(a.x,b.x,u),y:mz(a.y,b.y,u)});
// encuadre general: calma, primer lanzamiento (se abre para que quepa la caída) y segundo (sobre la red)
function encuadre(t,W,H){const k=Math.min(W*.46/1445,H*.62/970,1)*(W<700?1.62:1),y=H*(W<700?.5:.51),kl=Math.min(k*.96,W*.94/2330),A={k,x:W/2,y},L={k:kl,x:W/2-kl*(W<700?300:330),y},Z={k:k*1.1,x:W/2-k*(W<700?60:120),y:y+k*70};
 let c=mezclaCam(A,L,svv((t-5.3)/1.5));c=mezclaCam(c,A,svv((t-T.jala-1)/2));return mezclaCam(c,Z,svv((t-T.suelta2+.35)/1.6))}
function corre(i){if(E)return;const p=$('.portada'),logo=$('.portada .pescador');if(!p||!logo)return;elegida=i;marca();const e=P.ESCENAS[i];
 if(scrollY>2)scrollTo({top:0,behavior:'instant'});dispatchEvent(new Event('scroll'));
 const mar=document.createElement('div');mar.className='mar '+e.clase;mar.setAttribute('aria-hidden','true');mar.innerHTML=(e.capas||'')+'<canvas class="obra"></canvas>';B.append(mar);const salta=document.createElement('button');salta.type='button';salta.className='salta';salta.textContent='Saltar';B.append(salta);
 const cv=$('.obra',mar),c=cv.getContext('2d');E={e,mar,cv,c,salta,W:0,H:0,d:1,antes:0,suma:0,n:0,logo,fin:false,t0:performance.now()};
 P.escena=e;P.red.peso=1;P.reinicia();mide();E.casa=camLogo();e.entra&&e.entra(E);cuadro(0);B.classList.add('pesca');cuerpo.classList.add('llueve');
 E.id=requestAnimationFrame(function q(ah){if(!E)return;const dt=E.antes?Math.min(.05,(ah-E.antes)/1000):1/60;vigila(ah-E.antes);E.antes=ah;cuadro(dt);if(E)E.id=requestAnimationFrame(q)});setTimeout(()=>E&&salta.classList.add('ve'),1400)}
// si el equipo no alcanza, baja la resolución del dibujo
function vigila(ms){if(!E.antes||ms>200)return;E.suma+=ms;if(++E.n<40)return;if(E.suma/E.n>21&&E.tope>1){E.tope=Math.max(1,E.tope*.75);mide()}E.suma=E.n=0}
function mide(){if(!E)return;const W=document.documentElement.clientWidth,H=innerHeight;E.tope??=2;E.W=W;E.H=H;E.d=Math.min(devicePixelRatio||1,E.tope,Math.sqrt(3.8e6/(W*H)));E.cv.width=Math.round(W*E.d);E.cv.height=Math.round(H*E.d);E.casa=camLogo();E.e.mide&&E.e.mide(E)}
addEventListener('resize',mide);
function cuadro(dt){const{c,e,W,H,d}=E;P.avanza(dt*(e.prisa||1));const t=P.t;
 // cámara: del logo en su sitio al escenario, y al final de vuelta
 let k=e.encuadre?e.encuadre(t,W,H,encuadre):encuadre(t,W,H);k=mezclaCam(E.casa,k,svv(t/1.9));k=mezclaCam(k,E.casa,svv((t-T.vuelve)/(T.llega-T.vuelve)));E.cam=k;E.ox=k.x-1000*k.k;E.oy=k.y-1000*k.k;E.t=t;
 // cuánto mar hay: entra después de que el logo se suelta y se va antes de volver
 E.mar1=svv((t-.6)/1.9);E.mar2=svv((t-T.formada-.35)/1.7);E.px=1/k.k;
 // lo que se ve, en unidades del logo
 E.x0=-E.ox/k.k;E.x1=(W-E.ox)/k.k;E.y0=-E.oy/k.k;E.y1=(H-E.oy)/k.k;
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,E.cv.width,E.cv.height);const q=k.k*d;c.setTransform(q,0,0,q,E.ox*d,E.oy*d);c.lineCap='round';c.lineJoin='round';
 e.pinta(E,c,t);
 if(t>.05&&!E.oculto){E.oculto=true;E.logo.style.visibility='hidden'}
 if(t>T.llega-.8&&!E.regreso){E.regreso=true;regresa()}
 if(t>=T.llega+.25)acaba()}
function regresa(){B.classList.add('regresa');B.classList.remove('pesca');cuerpo.classList.remove('llueve');setTimeout(()=>B.classList.remove('regresa'),1900)}
function acaba(){if(!E||E.fin)return;E.fin=true;cancelAnimationFrame(E.id);const x=E;x.logo.style.visibility='';x.e.sale&&x.e.sale(x);if(!x.regreso)regresa();x.salta.remove();x.mar.classList.add('sevaa');const f=()=>x.mar.remove();setTimeout(f,x.regreso?260:620);E=null}
cuerpo.addEventListener('click',()=>corre(elegida));
panel.addEventListener('click',ev=>{const b=ev.target.closest('[data-p]');if(!b)return;const i=+b.dataset.p;if(E){acaba();setTimeout(()=>corre(i),700)}else corre(i)});
B.addEventListener('click',ev=>{if(ev.target.closest('.salta'))acaba()});
addEventListener('keydown',ev=>{if(!E)return;if(ev.key=='Escape')acaba();else if(/^(Arrow|Page|Home|End| )/.test(ev.key))ev.preventDefault()},{capture:true});
for(const n of ['wheel','touchmove'])addEventListener(n,ev=>{if(E){ev.preventDefault();ev.stopImmediatePropagation()}},{passive:false,capture:true});
addEventListener('hashchange',()=>E&&acaba());
// esta página vive en una subcarpeta: sus enlaces internos se quedan aquí en lugar de ir a la página real
B.addEventListener('click',ev=>{const a=ev.target.closest('a[href^="#"]');if(a&&!ev.ctrlKey&&!ev.metaKey){ev.preventDefault();location.hash=a.getAttribute('href')}});
document.addEventListener('visibilitychange',()=>{if(E)E.antes=0});
// para las pruebas: parar en un instante exacto
window.PRUEBA={corre,para(){cancelAnimationFrame(E.id)},hasta(t){while(E&&P.t<t-1e-6&&!E.fin){const f=Math.min(1/60,t-P.t+1e-4);if(P.t<t-.08){P.avanza(1/60);E.e.salta&&E.e.salta(1/60)}else cuadro(f)}},get E(){return E},cuadro};
})();

// La nubecita de la portada y lo que pasa al oprimirla
/* Página de prueba: la nubecita de la portada y el pescador que lanza la atarraya, al atardecer.
   Todo está en las unidades del logo (su viewBox: 277 515 1445 970). La red es, de principio a fin, la del logo: sus 11 nodos, el de
   la mano y sus 24 hilos. Cada nodo es una masa atada con un resorte a la forma que toca (bolsa cerrada o red abierta), así que
   la del segundo lanzamiento no se transforma en el logo: se abre, se asienta y ya lo es. El pescador es la silueta del logo
   cortada en piezas y articulada. */
window.PESCA=(()=>{
const LOGO={"nodos":[[1170.7,548.7,0],[952.7,800.0,0],[1064.9,948.0,0],[1411.3,724.0,1],[1297.0,1007.7,0],[1441.2,1047.4,0],[1688.8,888.3,0],[1525.7,568.3,0],[1183.5,702.2,0],[1441.2,1205.7,0],[1607.2,1069.2,0],[862,783,0]],"aristas":[[3,10,1,[[0.0599,1.4],[0.9417,13.6],[0.9345,-14.7],[0.0629,-9.9]]],[3,4,1,[[0.0814,6.3],[0.9741,15.5],[0.9666,-11.8],[0.0794,-5.8]]],[3,6,1,[[0.0666,-6.3],[0.947,15.4],[0.9313,-9.7],[0.0575,-15.5]]],[3,7,1,[[0.9115,-8.6],[0.1175,-3.7],[0.107,7.0],[0.9076,15.6]]],[0,3,1,[[0.0276,18.3],[0.9322,5.1],[0.9303,-5.7],[0.0514,-8.8]]],[1,3,1,[[0.0267,12.7],[0.9553,7.0],[0.9532,-7.1],[0.029,-14.6]]],[6,7,0,[[0.9165,-6.9],[0.0606,-1.5],[0.0519,17.8],[0.9307,13.6]]],[6,10,0,[[0.1026,3.1],[0.9111,8.0],[0.9057,-16.5],[0.0978,-16.8]]],[5,10,0,[[0.0796,-15.6],[0.9059,-6.5],[0.907,9.3],[0.0785,6.7]]],[9,10,0,[[0.0711,19.0],[0.904,15.7],[0.8981,-8.6],[0.0776,-1.1]]],[5,9,0,[[0.1332,12.5],[0.9275,13.2],[0.9265,-6.9],[0.1211,-8.2]]],[4,5,0,[[0.1433,8.8],[0.8479,3.1],[0.9052,-17.6],[0.1092,-9.7]]],[2,4,0,[[0.933,12.0],[0.087,1.6],[0.0419,-20.2],[0.9307,-11.2]]],[1,2,0,[[0.1142,9.4],[0.8991,5.8],[0.9194,-8.6],[0.0987,-10.4]]],[0,1,0,[[0.0721,4.8],[0.9405,10.1],[0.9382,-7.5],[0.0522,-17.5]]],[1,8,0,[[0.9205,-16.3],[0.907,12.4],[0.0895,5.0],[0.0849,-6.8]]],[0,8,0,[[0.1474,4.9],[0.8848,19.4],[0.8501,-11.1],[0.1318,-7.9]]],[7,8,0,[[0.941,14.0],[0.0685,-5.5],[0.0493,-18.8],[0.9451,-15.1]]],[0,7,0,[[0.0506,20.5],[0.9389,5.9],[0.9363,-10.9],[0.0343,-11.0]]],[0,11,0,[[0.0757,-2.3],[0.9533,9.3],[0.9408,-14.4],[0.0917,-16.9]]],[1,11,0,[[0.8469,10.8],[0.0127,19.5],[0.0814,-6.5],[0.8761,-13.4]]],[4,8,0,[[0.9503,-19.7],[0.0687,1.3],[0.0524,15.6],[0.9351,10.4]]],[4,6,0,[[0.9555,-11.3],[0.9461,5.6],[0.0391,0.8],[0.0312,-18.5]]],[1,4,0,[[0.0674,-0.3],[0.9519,7.0],[0.9604,-10.9],[0.041,-17.2]]]],"cuerpo":[["M",575.75,719.94],["L",576.95,734.88],["C",576.95,734.88,581.33,770.39,550.73,775.84],["L",546.98,787.01],["C",546.98,787.01,576.68,788.8,601.02,800.79],["C",625.36,812.78,659.36,827.28,659.36,827.28],["L",679.94,833.0],["L",728.22,814.93],["L",788.09,799.19],["L",807.59,781.98],["L",833.62,775.61],["C",833.62,775.61,855.19,773.61,861.99,784.34],["L",795.99,816.23],["L",747.72,840.7],["C",747.72,840.7,727.32,850.0,711.39,858.77],["C",695.47,867.54,685.62,875.24,670.41,875.59],["C",655.2,875.95,649.47,870.94,649.47,870.94],["L",621.02,857.52],["L",586.84,840.7],["C",586.84,840.7,578.47,888.41,577.53,895.1],["C",576.99,898.94,576.28,908.7,572.34,921.23],["C",568.41,933.76,558.92,960.24,558.92,960.24],["L",553.73,971.34],["L",553.2,1027.35],["L",552.66,1044.17],["C",552.66,1044.17,553.49,1069.96,554.45,1077.28],["C",555.72,1086.98,561.61,1105.73,561.61,1105.73],["L",567.87,1123.09],["C",567.87,1123.09,577.94,1144.0,579.5,1155.3],["C",580.18,1160.23,582.19,1248.18,582.19,1248.18],["C",582.19,1248.18,577.35,1252.3,567.51,1253.37],["C",557.67,1254.45,556.01,1253.82,556.01,1253.82],["L",541.56,1341.06],["C",541.56,1341.06,541.03,1349.11,542.46,1355.74],["C",543.89,1362.36,546.04,1362.54,546.04,1362.54],["L",596.86,1365.94],["C",596.86,1365.94,605.2,1367.52,607.48,1371.16],["C",609.83,1374.92,605.81,1377.03,605.81,1377.03],["L",504.34,1375.6],["L",499.43,1375.36],["C",499.43,1375.36,511.04,1358.06,513.72,1353.41],["C",516.41,1348.76,513.05,1254.97,513.05,1254.97],["L",486.54,1254.3],["C",486.54,1254.3,478.65,1263.21,474.35,1269.3],["C",470.06,1275.38,467.19,1288.98,458.78,1294.89],["C",450.37,1300.8,428.72,1278.61,422.46,1273.06],["C",416.19,1267.51,416.01,1266.79,410.29,1259.1],["C",404.56,1251.4,370.92,1306.16,370.92,1306.16],["L",358.93,1332.47],["L",354.81,1349.29],["C",354.81,1349.29,358.22,1369.53,362.5,1382.76],["C",363.22,1384.95,364.15,1386.81,364.15,1386.81],["L",331.9,1386.7],["L",317.59,1330.14],["C",317.59,1330.14,308.79,1315.22,323.11,1305.37],["C",323.11,1305.37,327.79,1306.34,338.35,1298.65],["C",348.9,1290.95,349.98,1285.76,349.98,1285.76],["L",365.9,1253.55],["L",400.98,1193.6],["L",424.78,1148.15],["L",438.02,1100.72],["L",445.72,1064.57],["L",450.19,1032.72],["C",450.19,1032.72,458.16,1001.58,466.12,990.31],["C",474.86,977.92,478.46,971.84,480.08,957.38],["C",482.28,937.74,478.11,923.15,478.11,923.15],["C",478.11,923.15,442.22,923.97,405.81,917.29],["C",405.42,917.22,385.05,913.53,404.56,886.15],["C",404.56,886.15,417.98,871.3,434.27,856.45],["L",459.82,823.25],["C",466.49,812.36,476.82,797.08,498.51,792.02],["C",498.51,792.02,503.88,790.06,502.09,767.69],["C",491.86,771.87,474.98,772.35,473.15,766.61],["C",480.25,757.73,476.23,748.27,483.39,738.85],["L",469.4,694.3],["C",472.16,680.0,484.08,668.88,494.35,663.08],["C",502.75,658.34,517.6,653.75,533.82,657.26],["L",564.71,689.39],["C",575.93,691.78,583.1,690.09,592.57,691.58],["C",594.67,701.09,586.21,715.73,575.75,719.94],["Z"]],"casco":[["M",281.79,1383.02],["C",277.61,1398.59,300.39,1428.54,324.83,1459.37],["C",336.41,1464.91,622.96,1470.83,1170.48,1477.13],["C",1391.41,1484.98,1527.39,1483.35,1548.47,1455.03],["C",1608.17,1389.11,1673.27,1318.33,1694.55,1286.88],["C",1694.55,1286.88,1402.25,1321.81,1255.6,1333.38],["C",1074.19,1347.7,772.2,1363.1,609.9,1371.37],["C",501.89,1376.88,281.79,1383.02,281.79,1383.02],["Z"]],"lazo":[["M",819.05,802.03],["C",819.05,802.03,802.5,900.95,779.77,965.57],["C",757.04,1030.19,738.71,1069.8,678.37,1093.45],["C",638.03,1109.26,622.91,1108.57,559.4,1108.67],["L",572.1,1141.1],["C",672.93,1141.94,730.95,1103.4,762.3,1051.9],["C",805.48,980.99,846.37,811.13,846.37,811.13],["C",846.37,811.13,881.27,816.43,889.12,801.66],["C",894.29,791.92,898.83,778.17,897.63,768.45],["C",895.81,753.54,868.44,750.74,846.74,761.03],["C",820.37,773.53,819.05,802.03,819.05,802.03],["Z"]],"sombra":[["M",809.7,804.97],["L",559.4,1117.04],["L",604.18,1118.41],["C",604.18,1118.41,675.99,1016.68,716.79,968.11],["C",756.77,920.51,840.62,809.53,840.62,809.53],["L",809.7,804.97],["Z"]]};
const TAU=Math.PI*2,{sin,cos,abs,min,max,hypot,sqrt,exp,atan2,floor,PI}=Math;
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
// lleva una pieza del hueso A→B al hueso a→b; k la estira a lo largo sin engordarla
const hueso=(A,B,a,b,k=1)=>{const r=atan2(B[1]-A[1],B[0]-A[0]),cr=cos(r),sr=sin(r),g=atan2(b[1]-a[1],b[0]-a[0]),c=cos(g),s=sin(g);return(x,y)=>{x-=A[0];y-=A[1];const u=(x*cr+y*sr)*k,v=y*cr-x*sr;q[0]=a[0]+u*c-v*s;q[1]=a[1]+u*s+v*c;return q}};
const D=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),L1=D(S,E),L2=D(E,MA),L3=D(S2,E2),L4=D(E2,MB);
// el codo dobla siempre hacia el mismo lado, como el de verdad, y los huesos nunca cambian de largo
function codo(h,m,a,b){let dx=m[0]-h[0],dy=m[1]-h[1],d=hypot(dx,dy)||1;const r=mz(lim(d,abs(a-b)+4,a+b-1),a+b-3,sv((h[0]+30-m[0])/170));dx/=d;dy/=d;const M=[h[0]+dx*r,h[1]+dy*r],x=(a*a-b*b+r*r)/(2*r),y=sqrt(max(0,a*a-x*x));return[[h[0]+dx*x-dy*y,h[1]+dy*x+dx*y],M]}
// una pieza vista desde su hueso: dónde empieza y termina, y qué tan ancha es a cada lado
const plano=P=>{const o=[];let x=0,y=0;for(const k of P){if(k[0]=='Z')continue;if(k[0]=='C')for(let i=1;i<=16;i++){const t=i/16,u=1-t;o.push([u*u*u*x+3*u*u*t*k[1]+3*u*t*t*k[3]+t*t*t*k[5],u*u*u*y+3*u*u*t*k[2]+3*u*t*t*k[4]+t*t*t*k[6]])}else o.push([k[1],k[2]]);[x,y]=k.slice(-2)}return o};
const NP=22;function perfil(P,A,B){const r=atan2(B[1]-A[1],B[0]-A[0]),c=cos(r),s=sin(r),Q=plano(P).map(([x,y])=>(x-=A[0],y-=A[1],[x*c+y*s,y*c-x*s])),a=min(...Q.map(q=>q[0])),b=max(...Q.map(q=>q[0])),o=[];
 for(let i=0;i<=NP;i++){const u=a+(b-a)*lim((1-cos(PI*i/NP))/2,.002,.998);let lo=1e9,hi=-1e9;Q.forEach((q,j)=>{const w=Q[(j+1)%Q.length];if((q[0]-u)*(w[0]-u)<=0&&q[0]!=w[0]){const v=q[1]+(w[1]-q[1])*(u-q[0])/(w[0]-q[0]);lo=min(lo,v);hi=max(hi,v)}});o.push([u,lo,hi])}return o}
// el brazo de atrás está recogido en el logo; al sacarlo toma la forma y el largo del de adelante, apenas más pequeño porque está más lejos
const Z2=.96,PB=[perfil(BRAZO2,S2,E2),perfil(BRAZO,S,E)],PA=[perfil(ANTE2,E2,MB),perfil(ANTE,E,MA)];
const mano=[866,785],mano2=[548,912];let piezas=null,atras=null;
function tramoBrazo(c,[p0,p1],o,a,b){const g=atan2(b[1]-a[1],b[0]-a[0]),co=cos(g),si=sin(g),pt=(i,k)=>{const u=mz(p0[i][0],p1[i][0]*Z2,o),v=mz(p0[i][k],p1[i][k]*Z2,o);return[a[0]+u*co-v*si,a[1]+u*si+v*co]};c.beginPath();for(let i=0;i<=NP;i++)c.lineTo(...pt(i,1));for(let i=NP;i>=0;i--)c.lineTo(...pt(i,2));c.closePath();c.fill()}
function articula(){const h=[...dobla(S[0],S[1])],h2=[...dobla(S2[0],S2[1])],[e,m]=codo(h,[pose.mx,pose.my],L1,L2);
 const o=sv((hypot(pose.bx-MB[0]-(h2[0]-S2[0]),pose.by-MB[1]-(h2[1]-S2[1]))-14)/150),[e2,m2]=codo(h2,[pose.bx,pose.by],mz(L3,L1*Z2,o),mz(L4,L2*Z2,o));
 mano[0]=m[0];mano[1]=m[1];mano2[0]=m2[0];mano2[1]=m2[1];piezas=[hueso(S,E,h,e),hueso(E,MA,e,m)];
 const g=atan2(m2[1]-e2[1],m2[0]-e2[0])-atan2(MA[1]-E[1],MA[0]-E[0]),z=Z2*sv(o*2.2),c=cos(g)*z,s=sin(g)*z; // en la pose del logo esa mano queda dentro del pecho
 atras={h:h2,e:e2,m:m2,o,z,f:(x,y)=>{x-=MA[0];y-=MA[1];q[0]=m2[0]+x*c-y*s;q[1]=m2[1]+x*s+y*c;return q}}}
function pescador(c,col,exacto){c.fillStyle=col;c.beginPath();if(exacto){camino(c,C);c.fill();c.beginPath();camino(c,PUNO);c.fill();return}
 camino(c,TORSO,dobla);c.fill();const A=atras;tramoBrazo(c,PB,A.o,A.h,A.e);tramoBrazo(c,PA,A.o,A.e,A.m);for(const [P,f] of [...(A.z>.02?[[PUNO,A.f]]:[]),[BRAZO,piezas[0]],[ANTE,piezas[1]],[PUNO,piezas[1]]]){c.beginPath();camino(c,P,f);c.fill()}}

/* ---------- la red: los nodos y los hilos del logo */
const NOD=LOGO.nodos,NN=NOD.length-1,CX=1322,CY=872; // el último nodo es la mano; (CX, CY) es el centro de la red del logo
const HONDO=[16,8,24,-90,66,24,-12,-16,76,12,4,0]; // qué tan cerca o lejos está cada nodo: el que se ve ocre va atrás
const LEJOS=NOD.map(([x,y])=>lim(hypot(x-CX,y-CY)/400)),DELNUDO=NOD.map(([x,y])=>lim(hypot(x-862,y-783)/830));
// la bolsa cerrada: a qué altura del eje cuelga cada nodo y de qué lado. Los que en el logo salen de la mano quedan arriba
const BOLSA=[[.27,.15],[.2,3],[.52,2.75],[.55,-1.57],[.7,1.5],[.84,2.5],[.76,-.3],[.5,.25],[.38,1.45],[1,3.3],[.92,.5],[0,0]];
const nodos=NOD.map(p=>[p[0],p[1],0]),vel=NOD.map(()=>[0,0,0]),meta=NOD.map(p=>[p[0],p[1],0]),mojado=new Uint8Array(NN+1);
// abre: 0 bolsa, 1 red abierta. Abierta: tamaño, giro sobre sí misma, inclinación y centro. Cerrada: colgada de K, con el peso en la cola
const red={abre:0,esc:.1,giro:0,inclina:0,x:0,y:0,comba:0,largo:300,ancho:40,K:[0,0],cola:[0,0,0,0],firme:1,g:.6};
const eje=[0,1];
function pasoRed(h,t){const {K,cola}=red,agua=cola[1]>MAR&&hecho>1;
 // el péndulo que cuelga de K: con él la bolsa se bambolea y se queda atrás cuando la mano arranca
 cola[3]+=(agua?260:2600)*h;const r=exp(-h*(agua?3.4:mz(9,3.2,tramo(t,T.saca+.5,T.saca+1.2))));cola[2]*=r;cola[3]*=r;const ax=cola[0],ay=cola[1];cola[0]+=cola[2]*h;cola[1]+=cola[3]*h;
 let dx=cola[0]-K[0],dy=cola[1]-K[1],d=hypot(dx,dy)||1;const L=red.largo*.85,l0=lim(d,L*.75,L);cola[0]=K[0]+dx/d*l0;cola[1]=K[1]+dy/d*l0;if(cola[1]>1352&&cola[0]>300&&cola[0]<1640&&hecho!=2)cola[1]=1352;cola[2]=(cola[0]-ax)/h;cola[3]=(cola[1]-ay)/h;
 dx=cola[0]-K[0];dy=cola[1]-K[1];d=hypot(dx,dy)||1;const ux=eje[0]=dx/d,uy=eje[1]=dy/d;
 const cg=cos(red.giro),sg=sin(red.giro),ci=cos(red.inclina),si=sin(red.inclina),b0=red.abre;
 for(let i=0;i<=NN;i++){const [f,a]=BOLSA[i],b=hecho==2?1-svv((t-T.cierra-.3*DELNUDO[i])/.62):b0, // al halar, se recoge primero lo que está cerca del nudo
  w=red.ancho*sin(PI*min(1,f*.86+.05))**.7*(f>0),l=f*red.largo;let X=K[0]+ux*l-uy*cos(a)*w,Y=K[1]+uy*l+ux*cos(a)*w,Z=sin(a)*w;
  if(b>0){const x=(NOD[i][0]-CX)*red.esc,y=(NOD[i][1]-CY)*red.esc,z=HONDO[i]*red.esc,x1=x*cg-y*sg,y1=x*sg+y*cg,e=LEJOS[i];X=mz(X,red.x+x1,b);Y=mz(Y,red.y+y1*ci-z*si+red.comba*e*e,b);Z=mz(Z,y1*si+z*ci,b)}
  const p=nodos[i],v=vel[i],m=meta[i],w0=mz(27,mz(13,24,red.firme),i==NN?0:LEJOS[i])*(hecho?1:mz(.3,1,red.firme)),k=w0*w0,q=2*.6*w0,G=[X,Y,Z];
  if(red.nueva)for(let j=0;j<3;j++)m[j]=G[j];
  for(let j=0;j<3;j++){const mv=lim((G[j]-m[j])/h,-6e3,6e3);m[j]=G[j];v[j]+=((G[j]-p[j])*k+(mv-v[j])*q)*h;p[j]+=v[j]*h}
  // al entrar y al salir del agua
  if(hecho==1&&p[1]>MAR&&!mojado[i]){mojado[i]=1;for(let n=0;n<6;n++)salpica(p[0]+(suerte()-.5)*90,p[2]*.5,520+suerte()*420)}
  if((hecho==2||hecho==3)&&p[1]<MAR-10&&t<T_GOTEA&&suerte()<h*6)gotas.push({x:p[0]+(suerte()-.5)*30,y:p[1]+20,z:0,vx:v[0]*.12,vy:20,vz:0,r:2+suerte()*2.8,v:0})}}
let T_GOTEA=0;const reloj=()=>t;
// arranca suave, llega rápido, se pasa un poquito y se asienta: 0 → 1
const brinca=(t,a,b)=>t<=0?0:1-exp(-a*t)*(cos(b*t)+a/b*sin(b*t));

/* ---------- salpicaduras: gotas con peso */
const gotas=[];let suerte=azar(7);
function salpica(x,z,v){const u=min(1,v/900);gotas.push({x:x+(suerte()-.5)*20,y:MAR-2,z,vx:(suerte()-.5)*300,vy:-(170+suerte()*470)*u,vz:(suerte()-.5)*80,r:2.4+suerte()*4.6,v:0})}
function pasoAgua(h){for(let i=gotas.length;i--;){const g=gotas[i];g.vy+=1100*h;g.x+=g.vx*h;g.y+=g.vy*h;g.z+=g.vz*h;g.v+=h;if(g.y>MAR&&g.vy>0)gotas.splice(i,1)}}

/* ---------- pececitos */
const peces=[];
function siembra(P=5){const r=azar(41);peces.length=0;for(let i=0;i<P;i++)peces.push({i,a:r()*TAU,r:120+r()*190,w:(.5+r()*.35),t:66+r()*22,f:r()*TAU,modo:0,x:XA,y:MAR+90,vx:0,vy:0,g:0})}
const LUGAR=[[.5,-.42],[.62,.4],[.76,-.1],[.4,.3],[.7,-.62]]; // dónde queda cada uno dentro de la bolsa
function pasoPeces(h,t){for(const p of peces){p.f+=h*(p.modo==1?26:9);
 if(p.modo==0){p.a+=p.w*h;const e=tramo(reloj(),T.cierra+.12,T.cierra+.9),[f,l]=LUGAR[p.i%5],x=mz(XA+cos(p.a)*p.r*1.25,red.K[0]+eje[0]*f*red.largo-eje[1]*l*red.ancho,e),y=mz(MAR+92+sin(p.a*1.3+p.i)*34+p.i*13,red.K[1]+eje[1]*f*red.largo+eje[0]*l*red.ancho,e);if(hypot(x-p.x,y-p.y)>.01)p.g=giraA(p.g,atan2(y-p.y,x-p.x),h*8);p.x=x;p.y=y}
 else if(p.modo==1){const [f,l]=LUGAR[p.i%5],X=red.K[0]+eje[0]*f*red.largo-eje[1]*l*red.ancho,Y=red.K[1]+eje[1]*f*red.largo+eje[0]*l*red.ancho,e=1-exp(-h*p.pega);p.pega=min(40,p.pega+h*26);p.x+=(X-p.x)*e;p.y+=(Y-p.y)*e;p.g=giraA(p.g,-PI/2+.7*(p.i%2?1:-1)+.32*sin(t*(11+p.i)+p.i*2)*(.55+.45*sin(t*1.7+p.i)),h*9)}
 else if(p.modo==2){p.vy+=1100*h;p.x+=p.vx*h;p.y+=p.vy*h;p.g=giraA(p.g,atan2(p.vy,p.vx),h*10);if(p.y>1392&&p.vy>0){p.modo=3;barca.vg+=.012;barca.vy+=7}}}}
const giraA=(a,b,k)=>{let d=(b-a)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return a+d*min(1,k)};
const ANCHO=[.02,.13,.185,.19,.165,.12,.07,.032];
// un pez mirando hacia +x, de largo l, con la ola que le recorre el cuerpo
function pez(c,x,y,g,l,fase){const co=cos(g),si=sin(g),P=[],Q=[];const w=(u,v)=>[x+(u*co-v*si)*l,y+(u*si+v*co)*l],o=u=>.11*(.12+u*u)*sin(fase-u*4.2);
 for(let i=0;i<8;i++){const u=i/7*.8,b=o(u)*1;P.push(w(.5-u,b-ANCHO[i]));Q.push(w(.5-u,b+ANCHO[i]))}
 const b=o(1.02),cA=w(-.52,b-.17),cB=w(-.52,b+.17),cM=w(-.42,o(.94));
 const pa=(A)=>{for(let i=1;i<A.length-1;i++){const a=A[i],b=A[i+1];c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}};
 c.moveTo(...w(.52,0));pa([0,...P]);c.lineTo(...P[7]);c.quadraticCurveTo(...w(-.4,o(.9)-.05),...cA);c.quadraticCurveTo(...cM,...cB);c.quadraticCurveTo(...w(-.4,o(.9)+.05),...Q[7]);Q.reverse();pa([0,...Q]);c.lineTo(...w(.52,0));c.closePath();return w}


/* ---------- la barca flota: resorte sobre el oleaje, con empujones */
const barca={y:0,vy:0,g:0,vg:0};
const ola=(x,t)=>8*sin(x*.0040-t*1.15)+5*sin(x*.0083+t*.8+1.2)+1.1*sin(x*.017-t*1.7);
function pasoBarca(h,tm,fuerza){const Y=(ola(600,tm)+ola(1000,tm)+ola(1400,tm))/3*fuerza,G=atan2(ola(1500,tm)-ola(500,tm),1000)*1.1*fuerza;barca.vy+=((Y-barca.y)*16-barca.vy*3.2)*h;barca.vg+=((G-barca.g)*14-barca.vg*2.6)*h;barca.y+=barca.vy*h;barca.g+=barca.vg*h}

/* ---------- la cuerda: siempre es la misma, de la cadera a la mano y de la mano al nudo de la red. Son tres tramos con peso: las dos hebras del
   logo (la dorada, que cuelga, y la ocre, templada) y el que sale detrás de la red, que nace con largo cero y crece a medida que se suelta */
const NC=20,CIN=[566,1124];
// de dos bordes dibujados a un eje con su ancho: así, quieta, la cuerda es exactamente la del logo
function hebra(P,ultimo){const parte=a=>{const D=[0];for(let i=1;i<a.length;i++)D.push(D[i-1]+hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1]));return s=>{s*=D[D.length-1];let i=1;while(i<a.length-1&&D[i]<s)i++;const u=(s-D[i-1])/(D[i]-D[i-1]||1);return[mz(a[i-1][0],a[i][0],u),mz(a[i-1][1],a[i][1],u)]}};
 const fuera=parte(plano(P.slice(0,ultimo+1)).reverse()),dentro=parte(plano(P.slice(ultimo+1,ultimo+4).map((k,i)=>i?k:['M',k[1],k[2]]).filter(k=>k[0]!='Z'))),A=[],B=[];for(let i=0;i<=NC;i++){A.push(fuera(i/NC));B.push(dentro(i/NC))}
 const eje=A.map((a,i)=>[(a[0]+B[i][0])/2,(a[1]+B[i][1])/2]);let L=0;for(let i=1;i<=NC;i++)L+=D(eje[i],eje[i-1]);
 const w=eje.map((e,i)=>{const [x,y]=tang(eje,i),X=(B[i][0]-A[i][0])/2,Y=(B[i][1]-A[i][1])/2;return[X*x+Y*y,Y*x-X*y]});return{eje,w,L}}
const tang=(p,i)=>{const a=p[max(0,i-1)],b=p[min(NC,i+1)],x=b[0]-a[0],y=b[1]-a[1],l=hypot(x,y);return l>1e-3?[x/l,y/l]:[1,0]};
const nueva=(eje,w,L)=>({eje,w,L0:L,L,p:eje.map(e=>[...e]),v:eje.map(()=>[0,0]),m:eje.map(()=>[0,0]),z:eje.map(()=>[0,0])});
const h1=hebra(LOGO.lazo,3),h3=hebra(LOGO.sombra,1),CU=[nueva(h1.eje,h1.w,h1.L),nueva(h3.eje,h3.w,h3.L),nueva(h1.eje.map(()=>[866,785]),h1.w.map(()=>[0,14.5]),0)],[DOR,OCR,LIN]=CU;let grosor=1;
function enrolla(){grosor=1;for(const R of CU){R.anda=false;R.p.forEach((p,i)=>{p[0]=R.eje[i][0];p[1]=R.eje[i][1];R.v[i].fill(0)})}}
// la curva que toma una cuerda de largo L colgada de a y b (una catenaria), en NC pasos iguales; escribe en M desde el eslabón i0 hasta i1
function cuelga(M,i0,i1,a,b,L,piso){const n=i1-i0;let dx=b[0]-a[0];const v=a[1]-b[1],c=hypot(dx,v),pon=(i,x,y)=>{M[i][0]=x;M[i][1]=min(y,piso)};
 if(L<c*1.0004||L<1){for(let i=0;i<=n;i++)pon(i0+i,mz(a[0],b[0],i/n),mz(a[1],b[1],i/n));return}
 const sg=dx<0?-1:1,d=max(abs(dx),L*.03),H=sqrt(max(L*L-v*v,d*d*1.0002)),R=H/d;let u=R<3?sqrt(6*(R-1)):Math.log(2*R)+Math.log(Math.log(2*R));for(let k=0;k<9;k++){const e=exp(u),sh=(e-1/e)/2,ch=(e+1/e)/2;u-=(sh-R*u)/(ch-R)}
 const A=d/(2*u),x0=d/2-A*Math.atanh(lim(v/L,-.9999,.9999)),s0=Math.sinh(-x0/A),y0=A*Math.cosh(-x0/A);
 for(let i=0;i<=n;i++){const x=x0+A*Math.asinh(i/n*L/A+s0);pon(i0+i,a[0]+sg*x*abs(dx)/d,a[1]-(A*Math.cosh((x-x0)/A)-y0))}}
// un paso: cada eslabón es una masa atada con un resorte a esa curva, así que se queda atrás y se bambolea, pero nunca se enreda ni salta.
// o: vivo (rapidez del resorte), piso, pin [punto, fuerza, distancia a b] (la otra mano) y forma (cuánto es ya la del logo)
const M1=Array.from({length:NC+1},()=>[0,0]),M2=M1.map(()=>[0,0]);
function pasoCuerda(R,h,a,b,L,o){const {p,v,m,z}=R,nace=!R.anda;R.anda=true;cuelga(M1,0,NC,a,b,L,o.piso||1e5);
 if(o.pin&&o.pin[1]>0){const [B,w,l]=o.pin,k=NC-5;cuelga(M2,0,k,a,B,max(D(a,B)*1.02,L-l),o.piso||1e5);cuelga(M2,k,NC,B,b,l,1e5);M1.forEach((P,i)=>{P[0]=mz(P[0],M2[i][0],w);P[1]=mz(P[1],M2[i][1],w)})}
 const w0=o.vivo,k=w0*w0,q=1.15*w0,ade=mz(.72,1,o.forma);
 for(let i=0;i<=NC;i++)for(const c of [0,1]){const G=mz(M1[i][c],R.eje[i][c],o.forma);if(nace){const f=i/NC,e=1-(1-2*f)**2;m[i][c]=G;z[i][c]=(R.eje[i][c]-G)/max(.12,1-(1-e)*(1-e));v[i][c]=0} // nace con la forma del logo
  const mv=lim((G-m[i][c])/h,-5e3,5e3);m[i][c]=G;v[i][c]+=(-z[i][c]*k+((ade-1)*mv-v[i][c])*q)*h}
 for(const c of [0,1])for(let i=1,x=z[0][c],y=v[0][c];i<NC;i++){const X=z[i][c],Y=v[i][c];z[i][c]+=((x+z[i+1][c])/2-X)*.3;v[i][c]+=((y+v[i+1][c])/2-Y)*.3;x=X;y=Y}
 for(let i=0;i<=NC;i++){const f=i/NC,e=4*f*(1-f),env=1-(1-e)*(1-e);for(const c of [0,1]){z[i][c]+=v[i][c]*h;p[i][c]=m[i][c]+z[i][c]*env}if(o.piso&&p[i][1]>o.piso)p[i][1]=o.piso}}
const lleva=(f,x,y)=>{f(x,y);return sube(q[0],q[1])};
let sobra=0;
function pasoCuerdas(h){if(t<=T.cae){sobra=0;return}
 const n=nodos[NN],fin=T.suelta2,g=agarra(t),A0=sube(mano[0],mano[1]),B0=sube(mano2[0],mano2[1]),puesta=[mz(A0[0],B0[0],g),mz(A0[1],B0[1],g)],
  // la punta de cada hebra: con la red en la barca, va con el nudo; si no, sale de debajo del puño que la sostiene
  suelta=t<T.suelta?1-tramo(t,T.saca+.35,T.saca+1):0,con=1-tramo(t,T.cae,T.cae+.32),punta=R=>{const [X,Y]=R.eje[NC],A=lleva(piezas[1],X,Y);if(g>0){const B=lleva(atras.f,X,Y),k=4*g*(1-g);A[0]=mz(mz(A[0],B[0],g),puesta[0],k);A[1]=mz(mz(A[1],B[1],g),puesta[1],k)}return[mz(A[0],n[0]+(X-862)*con,suelta),mz(A[1],n[1]+(Y-783)*con,suelta)]},
  adentro=28*tramo(t,T.cae,T.cae+.5)*(1-tramo(t,fin+.55,fin+1.25)),cin=R=>lleva(dobla,R.eje[0][0]-adentro,R.eje[0][1]),j=t-T.jala,forma=tramo(t,fin+.55,fin+1.25);
 // lo que va recogiendo cuelga de la mano y se junta en la barca; con el siguiente lanzamiento vuelve a salir
 sobra=(110*svv((j-.1)/.7)+230*svv((j-1.14)/.7)+230*svv((j-1.92)/.7))*(1-svv((t-T.vacia-.1)/1.5));
 const con2=pulso(t,T.suelta+.45,T.suelta+1.1,T.jala+.62,T.jala+.9),piso=1400+barca.y;
 for(const R of [DOR,OCR]){const a=cin(R),b=punta(R),d=D(a,b),dor=R==DOR,tensa=d*(dor?1.05:1.01),L=(R.L0+tensa+hypot(R.L0-tensa,dor?60:36))/2+sobra*(dor?1:.55),B=lleva(atras.f,833,806);
  pasoCuerda(R,h,a,b,L,{vivo:dor?11:13,piso,forma,pin:con2>0&&dor?[B,con2,D(B,b)*1.03]:null});
  if(t>fin+1.2){const e=1-exp(-h*14*tramo(t,fin+1.2,fin+1.7));R.p.forEach((p,i)=>{for(const k of [0,1]){R.z[i][k]*=1-e;p[k]+=(R.eje[i][k]-p[k])*tramo(t,fin+1.2,fin+1.8);if(t>=fin+2)p[k]=R.eje[i][k]}})}}
 const a=puesta,b=t<T.saca+1?a:n,d=D(a,b),floja=.05*pulso(t,T.suelta+.3,T.suelta+1.2,T.jala-.15,T.jala+.12)+mz(.012,.0015,pulso(t,T.jala-.1,T.jala+.1,T.sube-.3,T.sube));
 pasoCuerda(LIN,h,a,b,d*(1+floja),{vivo:mz(13,30,pulso(t,T.jala-.1,T.jala+.1,T.sube-.3,T.sube)),forma:0});
 // más larga, más delgada
 const gr=t<T.saca?mz(1,.6,tramo(t,T.cae+.2,T.saca)):hecho==1||hecho==2?mz(.42,.6,tramo(t,T.jala+1.5,T.sube)):hecho==4?1:.6;grosor+=(gr-grosor)*(1-exp(-h*(hecho==4?4.5:5)));if(t>=fin+2)grosor=1}
function cinta(c,R,g){const {p,w}=R,I=[],O=[];for(let i=0;i<=NC;i++){const [x,y]=tang(p,i),[a,b]=w[i],X=(a*x-b*y)*g,Y=(a*y+b*x)*g;I.push([p[i][0]+X,p[i][1]+Y]);O.push([p[i][0]-X,p[i][1]-Y])}
 const va=A=>{for(let i=1;i<NC;i++)c.quadraticCurveTo(A[i][0],A[i][1],(A[i][0]+A[i+1][0])/2,(A[i][1]+A[i+1][1])/2);c.lineTo(...A[NC])};c.beginPath();c.moveTo(...I[0]);va(I);O.reverse();c.lineTo(...O[0]);va(O);c.closePath();c.fill();c.beginPath();c.arc(p[NC][0],p[NC][1],hypot(...w[NC])*g*.96,0,TAU);c.fill()}
function linea(c,col){if(D(LIN.p[0],LIN.p[NC])<2)return;c.fillStyle=col;cinta(c,LIN,grosor)}
function cuerdas(c,col,osc){c.fillStyle=osc;if(t<=T.cae){c.beginPath();camino(c,LOGO.sombra);c.fill();c.fillStyle=col;c.beginPath();camino(c,LOGO.lazo);c.fill();return}
 cinta(c,OCR,grosor);c.fillStyle=col;cinta(c,DOR,grosor);linea(c,col)}

/* ---------- guion: tiempos (s) y poses */
const VUELO=1.71,XA=2040; // lo que dura en el aire el primer lanzamiento, y dónde cae
const T=(()=>{const cae=4.3,saca=cae+1.85,suelta=saca+2.55,agua=suelta+VUELO,jala=agua+1.3,cierra=jala+.1,sube=jala+2.75,vacia=sube+.65,suelta2=vacia+2.2;return{cae,saca,suelta,agua,cierra,jala,sube,vacia,suelta2,formada:suelta2+1.5,vuelve:suelta2+2.15,llega:suelta2+3.75}})();
T_GOTEA=T.vacia+.6;
const POSES=(()=>{const {cae:a,saca:b,suelta:c,jala:j,sube:u,vacia:v,suelta2:d}=T,quieto=[0,0,0,0,866,785,548,912];
 // la carga y el tiro: giro, cadera x, cadera y, cabeza, mano x,y, otra mano x,y. La cadera arranca antes que los brazos y los brazos antes que la red
 const tiro=(s,k)=>[[s-1.3,.05,8,0,-.04,852,770,770,880],[s-1.02,-.08,-12,12,.04,640,1140,560,1165],[s-.68,-.33,-44,28,.14,196,1010,160,1070],[s-.52,-.38,-52,34,.17,142,958,104,1024],[s-.38,-.3,-18,38,.15,178,1010,140,1080],[s-.23,-.05,18,28,.06,560,1140,470,1150],[s-.1,.13,32,8,-.02,846,990,770,1040],[s,.21,38,-6,-.1,930,790,870,850]].map(p=>[p[0],...p.slice(1).map((x,i)=>i<4?x*k:x)]);
 return[[0,...quieto],[a+.05,...quieto],[a+.3,-.03,-4,0,-.06,872,752,548,912],[a+1.05,.03,0,0,.1,700,1082,548,912],[a+1.3,.05,0,4,.1,690,1100,560,930],
 [b-.12,.74,14,58,.14,806,1262,740,1284],[b+.05,.76,14,60,.14,812,1268,748,1288],[b+.75,-.07,-6,0,-.1,806,716,770,820],[b+1.0,-.05,-6,2,-.04,800,726,764,828],
 ...tiro(c,1),[c+.2,.25,40,-12,-.18,934,664,900,742],[c+.55,.2,30,-6,-.14,926,690,880,780],[c+1.2,.1,14,0,-.04,890,770,800,900],[c+1.8,.06,8,0,.04,880,806,770,900],[j-.35,.06,8,0,.05,884,830,770,912],[j-.02,.16,20,4,.06,906,858,816,900],
 // tres tirones: con el primero, a dos manos, la red se cierra; en los otros dos una mano hala mientras la otra busca más adelante
 [j+.5,-.22,-30,16,-.02,704,892,606,922],[j+.78,-.15,-20,12,.04,718,898,700,900],[j+1.1,.06,6,6,.06,740,906,870,985],[j+1.36,-.07,-9,10,.05,770,890,770,952],[j+1.62,-.18,-24,14,.04,800,884,650,930],[j+1.88,.04,4,6,.05,880,950,652,930],[j+2.44,-.19,-26,14,.02,664,888,756,896],[u-.03,-.04,-6,4,-.04,872,742,800,880],
 [u+.35,-.09,-12,0,-.12,868,664,800,860],[v,-.07,-8,0,.06,866,672,806,850],[v+.24,.03,4,4,.14,900,742,800,900],[v+.5,-.05,-4,0,.12,860,664,806,850],
 ...tiro(d,.92),[d+.17,.2,30,-8,-.12,926,706,880,800],[d+.5,.07,10,0,-.04,888,762,700,900],[d+1,0,0,0,0,866,785,548,912],[60,...quieto]]})();
const canal=['giro','cx','cy','cabeza','mx','my','bx','by'].map((k,i)=>[k,curva(POSES.map(p=>[p[0],p[i+1]]))]);
// quién sostiene la cuerda: 0 la mano de adelante, 1 la de atrás
const agarra=t=>tramo(t,T.jala+1.06,T.jala+1.2)*(1-tramo(t,T.jala+1.84,T.jala+1.98));
function posa(t){for(const [k,f] of canal)pose[k]=f(t);
 // la mano que busca más adelante cae sobre la cuerda templada
 for(const [g,x,y,X,Y] of [[T.jala+1.1,'bx','by','mx','my'],[T.jala+1.88,'mx','my','bx','by']]){const w=pulso(t,g-.26,g-.02,g+.05,g+.3);if(w>0){const n=nodos[NN],u=lim((pose[x]-pose[X])/(n[0]-pose[X]||1));pose[y]=mz(pose[y],mz(pose[Y],n[1],u),w)}}
 articula()}
// al soltarse de la mano, la red del logo cae dentro de la barca
const caen=NOD.map((p,i)=>({d:.28*(1-lim((p[0]-860)/860)),x:i==NN?900:mz(930,1330,lim((p[0]-900)/800))}));
function caeRed(){for(let i=0;i<=NN;i++){const a=lim((t-T.cae-caen[i].d)/.78),y=a*a;nodos[i][0]=mz(NOD[i][0],caen[i].x,sv(a)*.9);nodos[i][1]=mz(NOD[i][1],1400+10*(i%3),y)}}

/* ---------- estado y reloj */
const PASO=1/120;let t=0,mundo=0,resto=0,hecho=0,escena=null,golpe=-9,Kj=[0,0];
function reinicia(){t=mundo=resto=0;hecho=0;golpe=-9;suerte=azar(7);gotas.length=0;Object.assign(barca,{y:0,vy:0,g:0,vg:0});mojado.fill(0);siembra();enrolla();NOD.forEach((p,i)=>{nodos[i][0]=p[0];nodos[i][1]=p[1];nodos[i][2]=0;vel[i].fill(0)});Object.assign(red,{abre:0,esc:.1,giro:0,inclina:0,comba:0,largo:300,ancho:40,firme:1,g:.6});posa(0)}
const ritmo=t=>1-svv((t-T.suelta2-.5)/1); // el mar se detiene mientras la red se congela
const lento=t=>1-.52*pulso(t,T.suelta+.24,T.suelta+.5,T.suelta+.72,T.suelta+1.05); // cámara lenta con la red abierta frente al sol
function paso(h){h*=lento(t);t+=h;const r=ritmo(t),hm=h*r;mundo+=hm;posa(t);const [hx,hy]=sube(mano[0],mano[1]),{K}=red;
 if(t>T.saca){
  if(!red.lista){red.lista=red.nueva=true;red.cola=[1130,1350,0,0]}
  if(hecho==0){K[0]=hx;K[1]=hy;red.firme=tramo(t,T.saca,T.saca+.7);red.largo=mz(230,320,tramo(t,T.saca,T.saca+.8));red.ancho=46;if(t>=T.suelta){hecho=1;red.V=[hx,hy];barca.vg-=.11;barca.vy+=34}}
  if(hecho==1){const u=t-T.suelta,w=u-VUELO,[x0,y0]=red.V;red.abre=svv(u/.2);K[0]=hx;K[1]=hy;
   red.esc=.12+.86*brinca(u,5.4,5.2);red.giro=-3.9+4.02*brinca(u,3.1,2.4)+.05*u;red.inclina=mz(1,.34,svv(u/.6))+mz(0,.92,svv((u-.75)/.95));red.firme=.35;red.g=mz(.6,1,sv(u/.5));
   if(w<0){const vy=(MAR-6-y0)/VUELO-620*VUELO;red.x=mz(x0,XA,u/VUELO);red.y=y0+vy*u+620*u*u;red.comba=-60*sv(u/.5)*(1-sv((u-.6)/.6))}
   else{red.x=XA+26*(1-exp(-2.4*w));red.y=MAR-6+210*(1-exp(-1.5*w))*sv(w/.3+.25);red.comba=120*sv(w/.7);if(golpe<0){golpe=mundo;for(let i=0;i<26;i++)salpica(XA+(suerte()-.5)*640,(suerte()-.5)*200,600+suerte()*400)}}
   if(t>=T.cierra){hecho=2;barca.vg+=.05;Kj=[nodos[NN][0],nodos[NN][1]];K[0]=Kj[0];K[1]=Kj[1];red.cola=[red.x,red.y+90,0,0];red.largo=430;red.ancho=170}}
  if(hecho==2){const u=svv((t-T.cierra)/.95),j=t-T.jala,c=.14*svv((j-.08)/.6)+.42*svv((j-1.14)/.62)+.44*svv((j-1.92)/.62),jalan=1-tramo(t,T.jala+2.3,T.sube),gx=mz(hx,904,jalan),gy=mz(hy,842,jalan);
   red.abre=1-u;red.largo=mz(430,335,u);red.ancho=mz(170,104,u);red.g=mz(1,.64,u);red.firme=mz(.35,1,u);red.y+=40*h;K[0]=mz(Kj[0],gx,c);K[1]=mz(Kj[1]+26*u,gy,c)-105*sin(PI*c)**1.5;
   for(const p of peces)if(p.modo==0&&t>T.cierra+.9){p.modo=1;p.pega=6}
   if(t>=T.vacia){hecho=3}}
  if(hecho==3){K[0]=hx;K[1]=hy;const u=tramo(t,T.vacia+.05,T.vacia+.8);red.ancho=mz(104,46,u);red.largo=mz(335,320,u);red.g=mz(.64,.6,u);peces.forEach((p,i)=>{if(p.modo==1&&t>T.vacia+.08+i*.075){p.modo=2;p.vx=[60,150,20,190,110][i%5];p.vy=-40-40*(i%3)}});
   if(t>=T.suelta2){hecho=4;red.V=[hx,hy];barca.vg-=.08;barca.vy+=24}}
  if(hecho==4){const u=t-T.suelta2,[x0,y0]=red.V,fin=svv((u-.5)/.95),llega=(a,b)=>mz(brinca(u,a,b),1,fin); // cada movimiento se apaga hasta quedar en el logo
   K[0]=hx;K[1]=hy;red.abre=svv(u/.2);red.esc=.12+.88*llega(5.2,5);red.giro=-3.7*(1-llega(4.1,3.1));red.inclina=1.1*(1-llega(3.8,3.2));red.firme=mz(.35,1,tramo(u,.2,.9));red.g=mz(.6,1,sv(u/.5));const s=llega(4.4,3.4);red.x=mz(x0,CX,s);red.y=mz(y0,CY,s)-760*u*exp(-3.7*u)*(1-fin);red.comba=0}
  pasoRed(h,t);red.nueva=false;
  // ya asentada, lo poquísimo que falta para ser exactamente la del logo se cierra sin que se note
  if(hecho==4){const u=tramo(t,T.suelta2+1.2,T.suelta2+1.7);if(u>0)for(let i=0;i<=NN;i++){const e=1-exp(-h*14*u),p=nodos[i];p[0]+=(NOD[i][0]-p[0])*e;p[1]+=(NOD[i][1]-p[1])*e;if(t>=T.suelta2+2){p[0]=NOD[i][0];p[1]=NOD[i][1]}}}}
 else{caeRed();red.lista=false}
 if(r>.002){pasoAgua(hm);pasoPeces(hm,mundo)}
 pasoCuerdas(h);
 const f=tramo(t,T.cae-.6,T.cae+1)*(1-tramo(t,T.suelta2+.5,T.formada-.3));pasoBarca(h,mundo,f);if(t>T.suelta2+.3){const e=exp(-h*11*tramo(t,T.suelta2+.3,T.suelta2+1.1));barca.y*=e;barca.g*=e;if(t>T.formada)barca.y=barca.g=barca.vy=barca.vg=0}}
const avanza=dt=>{resto+=dt;while(resto>=PASO){resto-=PASO;paso(PASO)}};

/* ---------- dibujo de la figura */
// la red con los trazos del logo, a un grosor g. Primero lo que va atrás (ocre), luego lo que lleve dentro y luego lo de adelante
function trama(c,col,osc,g,dentro){for(const cual of [1,0]){c.fillStyle=cual?osc:col;c.beginPath();for(const [a,b,o,P] of LOGO.aristas){if(o!=cual)continue;const A=nodos[a],B=nodos[b],dx=B[0]-A[0],dy=B[1]-A[1],l=hypot(dx,dy)||1;P.forEach(([u,v],i)=>{const x=A[0]+dx*u-dy/l*v*g,y=A[1]+dy*u+dx/l*v*g;i?c.lineTo(x,y):c.moveTo(x,y)});c.closePath()}c.fill();
  for(let i=0;i<NN;i++){if(NOD[i][2]!=cual)continue;c.beginPath();c.arc(nodos[i][0],nodos[i][1],29.867*mz(.18,1,g),0,TAU);c.fill()}
  if(cual&&dentro)dentro()}
 // el nudo: lejos de la mano, los dos hilos que salen de ella necesitan de dónde agarrarse
 const [hx,hy]=sube(mano[0],mano[1]),k=tramo(hypot(nodos[NN][0]-hx,nodos[NN][1]-hy),8,60);if(k>0){c.fillStyle=col;c.beginPath();c.arc(nodos[NN][0],nodos[NN][1],27*k*mz(.18,1,g),0,TAU);c.fill()}}
function conBarca(c,f){c.save();c.translate(1000,MAR+barca.y);c.rotate(barca.g);c.translate(-1000,-MAR);f();c.restore()}
// punto de la barca → escena
const sube=(x,y)=>{const co=cos(barca.g),s=sin(barca.g),X=x-1000,Y=y-MAR;return[1000+X*co-Y*s,MAR+barca.y+X*s+Y*co]};
function casco(c,col){c.fillStyle=col;c.beginPath();camino(c,LOGO.casco);c.fill()}
const exacta=()=>t<=T.cae+.05||t>=T.suelta2+1.02;
// dibuja todo lo del pescador. o: {fig, osc, pez, ojo}
function figura(c,o){const pinta=p=>{c.fillStyle=o.pez;c.beginPath();const w=pez(c,p.x,p.y,p.g,p.t,p.f);c.fill();if(o.ojo){const e=w(.33,-.05);c.fillStyle=o.ojo;c.beginPath();c.arc(e[0],e[1],p.t*.04,0,TAU);c.fill()}};
 cuerdas(c,o.fig,o.osc);
 if(t<T.saca){if(t<T.cae+1.2)trama(c,o.fig,o.osc,1)}
 else{trama(c,o.fig,o.osc,red.g,()=>{for(const p of peces)if(p.modo==1)pinta(p)});for(const p of peces)if(p.modo==2)pinta(p)}
 conBarca(c,()=>{pescador(c,o.fig,exacta());casco(c,o.fig)})}
return{LOGO,T,TAU,MAR,PROF,ORO,CLARO,OCRE,NOCHE,AZUL,lim,mz,sv,svv,tramo,pulso,azar,mezclaColor,curva,camino,pez,ola,figura,trama,linea,cuerdas:CU,reinicia,avanza,ritmo,peces,gotas,barca,red,mano,mano2,sube,nodos,NOD,pose,
 get t(){return t},get mundo(){return mundo},get golpe(){return golpe},get hecho(){return hecho}}
})();
/* El cielo: el dorado con grano de la página, dibujado en la tarjeta gráfica para que el borde titile y suelte polvo.
   Aquí también van el sol y las letras de ATARRAIA, que se vuelven negras justo donde las cubre el dorado y luego se adelgazan
   a contraluz, desde el borde hacia adentro, hasta que la luz se las come */
(()=>{const P=window.PESCA,{T,TAU,lim,mz,sv,svv,tramo,curva}=P;
const VERT='attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}';
const FRAG=`precision highp float;
uniform vec2 R;uniform float D,C,t,L,A,G,K,H,B;uniform vec3 S;uniform sampler2D N,M,Q;
const vec3 ORO=vec3(.992,.761,.141),CLARO=vec3(1.,.84,.482),CREMA=vec3(1.,.957,.835),NOCHE=vec3(0.,.039,.114);
vec4 azar(vec2 c){return texture2D(N,(c+.5)/256.);}
void main(){
 vec2 p=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D,u=p/R.y;
 float w=.5*sin(u.x*2.1+t*.9)+.3*sin(u.x*4.7-t*1.3+1.)+.2*sin(u.x*9.+t*2.1);
 float n1=texture2D(N,u*vec2(.55,.4)+vec2(t*.010,t*.030)).r,n2=texture2D(N,u*vec2(1.5,1.15)+vec2(-t*.016,t*.075)).g;
 float d=length(p-S.xy)/S.z;
 float s=L+A*w+(n1-.5)*(.34+A*1.5)+(n2-.5)*.16-(1.-u.y)+.42*smoothstep(1.9,1.05,d); // cuánto se ha metido este punto en el dorado; el sol aparta la noche
 // el grano de la página: motas irregulares, más anchas que altas. v va de 0 a 1 casi parejo
 vec4 h=texture2D(N,(p/vec2(2.5,1.6)/C+.37)/256.),h2=texture2D(N,(p/vec2(1.3,1.)/C+57.)/256.),fase=texture2D(N,(p/3.1+19.)/256.);
 float v=clamp((h.b*.62+h2.a*.38-.5)*1.95+.5,0.,1.),titila=sin(t*(1.6+7.*fase.a)+fase.b*20.),borde=B*smoothstep(-.06,.04,s)*smoothstep(.5,.2,s); // B: el borde solo titila al entrar y al salir
 float cubre=smoothstep(0.,.3,s);cubre*=mix(cubre,1.,.35);
 float a=smoothstep(-.07,.07,cubre*1.2-.1-v-.2*titila*borde);a=mix(cubre*cubre*.72,mix(.55,1.,sqrt(cubre)),a);
 vec3 c=mix(ORO,CLARO,G*.6*smoothstep(.36,.03,s))*(1.-.05*smoothstep(.6,.9,v));
 // el sol, con el halo hecho del mismo grano, que respira apenas: cada mota a su ritmo, y unas pocas brillan un poco más
 float halo=smoothstep(1.4,1.,d),orilla=halo*(1.-halo)*4.;
 c=mix(c,vec3(1.,.875,.545),.78*smoothstep(-.09,.09,halo*1.2-.1-v-orilla*.24*sin(t*(1.+2.8*fase.a)+fase.b*20.)));
 c=mix(c,vec3(1.,.965,.85),.9*sqrt(orilla)*smoothstep(.56,.72,h2.a)*pow(.5+.5*sin(t*(.8+2.*fase.b)+fase.a*25.),4.));
 c=mix(c,vec3(1.,.914,.7),smoothstep(1.+.8/S.z,1.-.8/S.z,d));
 // las letras: negras sobre el dorado; después la luz les va comiendo el borde, parejo en todas, hasta dejarlas en nada
 if(p.y<H&&K<1.){vec2 q=vec2(p.x/R.x,p.y/H);float m=texture2D(M,q).a;
  if(m>0.){float e=texture2D(Q,q).r+(v-.5)*mix(.25,1.,smoothstep(0.,.35,K))+(n2-.5)*.25-mix(-.3,1.55,K),n=smoothstep(-.09,.09,e);
   c=mix(c,mix(CLARO,CREMA,.35),m*(1.-n)*.6*exp(min(e,0.)*7.));
   c=mix(c,mix(NOCHE,vec3(.62,.42,.05),smoothstep(.08,.8,K)),m*n);}}
 vec3 z=c*a;float al=a;
 // el resplandor que se adelanta al dorado
 float br=max(0.,G*(.27*exp(-max(0.,-s)*5.)+(v-.5)*.03))*(1.-a);z+=vec3(1.,.56,.1)*br;al=max(al,br);
 if(B>0.&&s>-.42&&s<.62){
  // polvo que se desprende del borde y sube titilando
  float cerca=B*smoothstep(-.4,.02,s)*smoothstep(.42,.12,s);
  for(int i=0;i<2;i++){float f=float(i),m=6.+7.*f;vec2 q=p+vec2(7.*sin(t*.7+u.y*5.+f*2.),t*(24.+34.*f)),k=floor(q/m);vec4 e=azar(k+f*53.),o=azar(k+f*53.+vec2(91.,17.));
   float x=length(fract(q/m)*m-(.2+.6*e.ba)*m),ra=mix(.55,1.35,o.a),y=step(o.b,cerca*(.42-.16*f))*smoothstep(ra+.6/D,ra-.4/D,x)*(.5+.5*sin(t*(3.+9.*e.a)+e.b*30.));
   z=mix(z,mix(ORO,CREMA,step(.45,e.b)),y);al=max(al,y);}
  // destellos: puntos que se encienden y se apagan, los más grandes con cuatro rayitas
  {float m=21.;vec2 k=floor(p/m);vec4 e=azar(k+7.),o=azar(k+vec2(31.,77.));vec2 q=fract(p/m)*m-(.25+.5*e.ba)*m;
   float zona=B*smoothstep(-.2,.03,s)*smoothstep(.36,.12,s),y=pow(max(0.,sin(t*(1.1+2.2*o.a)+o.b*6.283)),12.)*zona,l=mix(.7,1.7,e.a*e.a);
   q=abs(q)/l;float b=exp(-dot(q,q)*.9)+.75*(max(0.,1.-q.x*1.1)*exp(-q.y*.55)+max(0.,1.-q.y*1.1)*exp(-q.x*.55));b=min(1.,b*y*1.6);z=mix(z,CREMA,b);al=max(al,b);}
 }
 gl_FragColor=vec4(z,al);}`;
// una textura con dos nubes de ruido suave que empalman por los bordes (rojo, verde) y dos ruidos blancos (azul, alfa)
// se calcula por pedazos cuando la página está desocupada (muele), para que al oprimir la nubecita ya esté
function* ruido(){const n=256,r=P.azar(97),b=new Uint8Array(n*n*4);for(let ch=0;ch<2;ch++){const F=new Float32Array(n*n);let lo=9,hi=-9;for(const[g,p]of[[4,1],[8,.5],[16,.27],[32,.14]]){const G=Float32Array.from({length:g*g},r),k=g/n;for(let y=0;y<n;y++){if(y%32==0)yield;const Y=y*k,j=Y|0,v=sv(Y-j),a=j*g,c=(j+1)%g*g;for(let x=0;x<n;x++){const X=x*k,i=X|0,u=sv(X-i),i2=(i+1)%g;F[y*n+x]+=p*mz(mz(G[a+i],G[a+i2],u),mz(G[c+i],G[c+i2],u),v)}}}for(const v of F){lo=Math.min(lo,v);hi=Math.max(hi,v)}F.forEach((v,i)=>b[i*4+ch]=255*(v-lo)/(hi-lo))}yield;for(let i=0;i<n*n;i++){b[i*4+2]=r()*256;b[i*4+3]=r()*256}return b}
let cv=null,gl=null,U=null,letras=null,grano=null,muela=ruido();
const muele=()=>{if(grano)return true;const{value,done}=muela.next();if(done){grano=value;muela=null}return done};
const lienzo2=()=>{const c=document.createElement('canvas');c.className='cielo-grano';return c};
function prepara(){if(cv)return;cv=lienzo2();try{gl=cv.getContext('webgl',{alpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power'})}catch{}if(!gl)return;
 const pr=gl.createProgram();for(const[k,x]of[[gl.VERTEX_SHADER,VERT],[gl.FRAGMENT_SHADER,gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT).precision?FRAG:FRAG.replace('highp','mediump')]]){const s=gl.createShader(k);gl.shaderSource(s,x);gl.compileShader(s);gl.attachShader(pr,s)}gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.warn(gl.getAttachedShaders(pr).map(s=>gl.getShaderInfoLog(s)).join('\n'));cv=lienzo2();gl=null;return}
 gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'v');const v=gl.getAttribLocation(pr,'v');gl.enableVertexAttribArray(v);gl.vertexAttribPointer(v,2,gl.FLOAT,false,0,0);
 U={};for(const k of 'RDCtLAGKHBSNMQ')U[k]=gl.getUniformLocation(pr,k);
 const pega=(i,rep)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const e of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,e,gl.LINEAR);for(const e of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,e,rep?gl.REPEAT:gl.CLAMP_TO_EDGE)};
 pega(0,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,(()=>{while(!muele());return grano})());pega(1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));pega(2);gl.uniform1i(U.N,0);gl.uniform1i(U.M,1);gl.uniform1i(U.Q,2);
 const este=cv;cv.addEventListener('webglcontextlost',()=>{if(cv==este)respaldo()})}
// la tarjeta gráfica soltó el dibujo (poca memoria) o no alcanza: se sigue con el cielo sencillo, en el mismo punto de la escena
function respaldo(){const v=cv;gl=null;if(!v.parentNode){cv=null;return}cv=lienzo2();cv.width=v.width;cv.height=v.height;v.replaceWith(cv)}
// al terminar la escena se devuelve la memoria; el programa ya compilado queda listo por si se repite
function descansa(){if(!cv)return;letras=null;if(!gl||gl.isContextLost()){cv=gl=null;return}cv.width=cv.height=1;for(const i of [1,2]){gl.activeTexture(gl.TEXTURE0+i);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4))}}
// las letras tal como están en la portada en este momento
function leeLetras(E){const V=document.querySelector('#vivo');E.letrasH=0;letras=null;if(!V||V.classList.contains('oculto'))return;window.ASIENTA&&ASIENTA();const J=[...V.querySelectorAll('path')],alto=Math.min(E.H,Math.ceil(Math.max(...J.map(p=>{const b=p.getBBox();return b.y+b.height}))+6)),k=Math.min(2,E.d);if(!(alto>20))return;
 const c=document.createElement('canvas');c.width=Math.round(E.W*k);c.height=Math.round(alto*k);const x=c.getContext('2d');x.scale(c.width/E.W,c.height/alto);for(const p of J)x.fill(new Path2D(p.getAttribute('d')));letras=J.map(p=>new Path2D(p.getAttribute('d')));E.letrasH=alto;
 if(gl){gl.activeTexture(gl.TEXTURE1);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  const w=Math.min(1100,Math.round(E.W)),h=Math.max(8,Math.round(alto*w/E.W));gl.activeTexture(gl.TEXTURE2);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,w,h,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,hondura(c,w,h));gl.pixelStorei(gl.UNPACK_ALIGNMENT,4)}}
// qué tan adentro de la letra está cada punto: 0 en el borde, 255 en lo más grueso (dos pasadas sobre la imagen)
function hondura(c,w,h){const o=document.createElement('canvas');o.width=w;o.height=h;const x=o.getContext('2d');x.drawImage(c,0,0,w,h);const P=x.getImageData(0,0,w,h).data,F=new Float32Array(w*h),r2=Math.SQRT2;for(let i=0;i<F.length;i++)F[i]=P[i*4+3]>127?1e4:0;
 const pasa=(i,j,k)=>{if(F[j]+k<F[i])F[i]=F[j]+k};let m=1;for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(F[i]){pasa(i,i-1,1);pasa(i,i-w,1);pasa(i,i-w-1,r2);pasa(i,i-w+1,r2)}}
 for(let y=h-2;y>0;y--)for(let x=w-2;x>0;x--){const i=y*w+x;if(F[i]){pasa(i,i+1,1);pasa(i,i+w,1);pasa(i,i+w+1,r2);pasa(i,i+w-1,r2);if(F[i]<1e3&&F[i]>m)m=F[i]}}return Uint8Array.from(F,f=>Math.min(255,f/m*255))}
function mide(E){const d=Math.min(E.d,1.75,Math.sqrt(2.9e6/(E.W*E.H)))*E.cal;E.dc=d;cv.width=Math.max(1,Math.round(E.W*d));cv.height=Math.max(1,Math.round(E.H*d));if(gl)gl.viewport(0,0,cv.width,cv.height)}

/* ---------- la subida. Todo en fracciones del alto de la ventana, desde abajo */
const F=T.formada,V=T.vuelve,LETRAS=[T.cae-.5,3.5]; // cuándo empieza la luz a comerse las letras y cuánto tarda
// se asoma, se recoge como el mar antes de una ola, y se viene encima hasta pasar el título; cuando las letras se van, respira
const nivel=curva([[0,-.34],[.2,-.32],[.85,.13],[1.2,.05],[1.55,.24],[2.65,1.34],[3.1,1.4],[T.cae-.2,1.3],[T.cae+1.9,1.04],[T.jala,1.08],[F-.2,1.05],[F+.25,1.1],[V+.95,-.45],[60,-.45]]);
const fuerza=t=>.045+.13*tramo(t,.9,1.6)*(1-tramo(t,2.4,3.4))+.06*tramo(t,F,F+.5);
const brillo=t=>tramo(t,.1,.8)*mz(1,.12,tramo(t,2.6,4.4))*(1-tramo(t,V+.4,V+1));
// el chispeo del borde: solo mientras el dorado entra y cuando se va
const chispa=t=>1-tramo(t,2.7,3.6)*(1-tramo(t,F-.1,F+.5));
const onda=(x,t)=>.5*Math.sin(x*2.1+t*.9)+.3*Math.sin(x*4.7-t*1.3+1)+.2*Math.sin(x*9+t*2.1);
// a qué altura (px desde arriba) va el frente en la columna x
const frente=(E,x,t)=>E.H*(1-nivel(t)-fuerza(t)*onda(x/E.H,E.reloj)+.15);
function pinta(E,t,sol){const K=(t-LETRAS[0])/LETRAS[1],W=E.W,H=E.H;
 if(gl){gl.uniform2f(U.R,W,H);gl.uniform1f(U.D,cv.width/W);gl.uniform1f(U.C,mz(1,1.25,lim((W-1200)/1300)));gl.uniform1f(U.t,E.reloj);gl.uniform1f(U.L,nivel(t));gl.uniform1f(U.A,fuerza(t));gl.uniform1f(U.G,brillo(t));gl.uniform1f(U.K,lim(K));gl.uniform1f(U.B,chispa(t));gl.uniform1f(U.H,E.letrasH);gl.uniform3f(U.S,sol.x,sol.y,sol.r);gl.drawArrays(gl.TRIANGLES,0,3);return}
 // sin tarjeta gráfica: el mismo guion, con un borde difuminado
 const c=cv.getContext('2d'),k=cv.width/W,y=H*(1-nivel(t));c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,W,H);const g=c.createLinearGradient(0,y,0,y+H*.3);g.addColorStop(0,'#fdc22400');g.addColorStop(1,'#fdc224');c.fillStyle=g;c.fillRect(0,y,W,H*2);
 if(sol.y-sol.r*1.4<H){c.globalAlpha=.55;c.fillStyle='#ffd15a';c.beginPath();c.arc(sol.x,sol.y,sol.r*1.27,0,TAU);c.fill();c.globalAlpha=1;c.fillStyle='#ffe9b3';c.beginPath();c.arc(sol.x,sol.y,sol.r,0,TAU);c.fill()}
 if(letras&&K<1){c.globalAlpha=1-sv(K);c.save();c.beginPath();c.rect(0,y+H*.17,W,H*2);c.clip();c.fillStyle='#000a1d';for(const p of letras)c.fill(p);c.restore();c.globalAlpha=1}}
P.CIELO={prepara,muele,respaldo,descansa,mide,leeLetras,pinta,nivel,frente,brillo,chispa,get lienzo(){return cv},get listo(){return !!gl}}
})();
/* La escena: el dorado sube, el sol sale detrás de las letras, y el pescador, la barca y la red quedan en silueta. Cuando la red se
   congela, el sol se pone, vuelve la noche y la silueta se enciende con los colores del logo */
(()=>{const P=window.PESCA,{T,TAU,MAR,PROF,ORO,OCRE,NOCHE,lim,mz,sv,svv,tramo,azar,CIELO}=P;
// capas de agua, de atrás hacia adelante: [altura, color, amplitud, escala, velocidad]
const CAPAS=[[-150,'#e0a51f',.45,.0065,.5],[-92,'#c28c16',.7,.0052,-.65],[-40,'#9b7008',.95,.0043,.8],[14,'#6a4d06',1.15,.0036,-.95],[92,'#3c300f',1.5,.0029,1.1],[200,'#181d1e',1.9,.0023,-1.25],[345,NOCHE,2.3,.0019,1.4],[600,'#051330',2.6,.0016,-1.5],[880,'#0a1c3f',2.9,.0014,1.6],[1200,'#10264f',3.2,.0012,-1.7]];
const onda=(q,x,m)=>MAR+q[0]+q[2]*(9*Math.sin(x*q[3]+m*q[4]+q[0])+4.5*Math.sin(x*q[3]*2.3-m*q[4]*1.3+q[0]*.7)+1.6*Math.sin(x*q[3]*5.1+m*q[4]*2));
const golpe=(x,m)=>{const d=m-P.golpe;if(P.golpe<0||d<0||d>5)return 0;const l=Math.abs(x-2040)-d*330;return 34*Math.exp(-l*l/26000)*Math.exp(-d*.75)*Math.sin(l*.02)};
function capa(E,c,i,t){const q=CAPAS[i];if(MAR+q[0]-60>E.y1)return;const e=svv((t-1.75-.09*Math.max(0,6-i))/1.8),s=svv((t-T.formada-.25-.06*Math.min(6,i))/1.7),baja=(1-e+s)*(E.y1-MAR-q[0]+90);if(e<=0||s>=1)return;const m=P.mundo,p=Math.max(14,9*E.px);c.fillStyle=q[1];c.beginPath();c.moveTo(E.x0-9,E.y1+9);for(let x=E.x0-9;x<=E.x1+p;x+=p)c.lineTo(x,onda(q,x,m)+golpe(x,m)*(.4+.12*i)+baja);c.lineTo(E.x1+p,E.y1+9);c.fill()}
// el sol sale grande detrás de las letras; cuando la cámara se acerca al pescador, se acomoda detrás de él
function sol(E,t){const W=E.W,H=E.H,k=E.cam.k,u=svv((t-T.cae+.1)/2),r0=Math.min(H*.3,W*.36),r=mz(r0,470*k,u),y=mz(H*.47,E.oy+(880+170*tramo(t,T.saca,T.formada))*k,u)-H*.035*tramo(t,3.2,6),x=mz(W/2,E.ox+1180*k,u),fuera=H+r*1.5;return{x,y:mz(mz(fuera,y,svv((t-1.7)/2.1)),fuera,svv((t-T.formada-.1)/1.4)),r}}
// el reflejo: rayitas de luz sobre las capas del fondo, más anchas cuanto más cerca
function reflejo(E,c,t,x0,desde,hasta){const a=tramo(t,2.9,4)*(1-tramo(t,T.formada-.1,T.formada+.8));if(a<=0)return;const m=P.mundo;c.fillStyle='#ffe0a0';for(let i=desde;i<hasta;i++){const y=MAR-134+i*21,q=i/18,w=(330-90*q+60*Math.sin(i*2.1))*(.55+.45*Math.sin(m*(1.1+i%3*.35)+i*1.9)),h=5+q*7,x=x0+Math.sin(m*.9+i*1.3)*26;if(w<24)continue;c.globalAlpha=a*(.78-.42*q);c.beginPath();c.ellipse(x,y+3*Math.sin(m*1.3+i),w,h*.5,0,0,TAU);c.fill();if(i%2){c.beginPath();c.ellipse(x+w*(1.25+.2*Math.sin(m+i)),y+2,w*.18,h*.4,0,0,TAU);c.fill()}}c.globalAlpha=1}
function gotas(E,c){c.fillStyle='#ffe6ac';c.beginPath();for(const g of P.gotas){const y=g.y+PROF*g.z,v=Math.hypot(g.vx,g.vy),l=Math.min(16,v*.018),ux=g.vx/(v||1),uy=g.vy/(v||1),R=g.r*1.15;c.moveTo(g.x+R,y);c.ellipse(g.x-ux*l*.4,y-uy*l*.4,R+l*.45,R*.8,Math.atan2(uy,ux),0,TAU)}c.fill()}
// chispas que saltan del frente mientras sube, como de una hoguera (en píxeles de la ventana)
const CH=[];let r=azar(11);
function chispas(E,c,t,h){const g=CIELO.brillo(t)*CIELO.chispa(t),sube=tramo(t,.35,1)*(1-tramo(t,2.5,3.1)),q=h*(5*g+150*sube)*Math.min(1.4,E.W/1000);for(let n=Math.floor(q+r());n-->0&&CH.length<170;){const x=r()*E.W,y=Math.min(E.H+6,CIELO.frente(E,x,t)-E.H*.1*r());CH.push({x,y,vx:(r()-.5)*40,vy:-(40+r()*110)*(1+2.6*sube*r()),l:.7+r()*1.3,e:0,g:.6+r()*1.5,f:6+r()*16})}
 if(!CH.length)return;c.setTransform(E.d,0,0,E.d,0,0);for(let i=CH.length;i--;){const p=CH[i];p.e+=h;if(p.e>p.l||p.y<-9){CH.splice(i,1);continue}p.vx+=Math.sin(p.e*5+p.f)*60*h;p.vy*=Math.exp(-h*.8);p.x+=p.vx*h;p.y+=p.vy*h;const u=p.e/p.l;c.globalAlpha=Math.min(1,u*8)*(1-u)*(.55+.45*Math.sin(p.e*p.f));c.fillStyle=p.g>1.1?'#fff4d5':'#ffd67b';c.beginPath();c.arc(p.x,p.y,p.g*(1-.4*u),0,TAU);c.fill()}
 c.globalAlpha=1;c.setTransform(E.q,0,0,E.q,E.ox*E.d,E.oy*E.d)}
P.ESCENA={entra(){CH.length=0;r=azar(11)},pinta(E,c,t,h){const S=sol(E,t);P.CIELO.pinta(E,t,S);
 // negra donde el dorado ya la cubrió y dorada donde todavía es de noche: el cambio la recorre con el frente
 const borde=(CIELO.frente(E,E.ox+1000*E.cam.k,t)-E.oy)/E.cam.k,an=36*E.px,tinte=(a,b)=>{if(borde-an>1500)return a;if(borde+an<480)return b;const g=c.createLinearGradient(0,borde-an,0,borde+an);g.addColorStop(0,a);g.addColorStop(1,b);return g},col=tinte(ORO,NOCHE),osc=tinte(OCRE,'#4a3a08'),x0=(S.x-E.ox)/E.cam.k;
 capa(E,c,0,t);reflejo(E,c,t,x0,0,3);capa(E,c,1,t);reflejo(E,c,t,x0,3,5);capa(E,c,2,t);reflejo(E,c,t,x0,5,8);
 P.figura(c,{fig:col,osc,pez:t>T.cierra?'#8b6500':NOCHE,ojo:'#ffe6ac'});gotas(E,c);
 capa(E,c,3,t);reflejo(E,c,t,x0,8,11);capa(E,c,4,t);capa(E,c,5,t);
 // la red y los peces se alcanzan a ver bajo el agua
 if(t>T.agua-.2&&t<T.sube){c.save();c.beginPath();c.rect(E.x0,MAR+30,E.x1-E.x0,2e3);c.clip();c.globalAlpha=.34*tramo(t,T.agua-.1,T.agua+.4)*(1-tramo(t,T.jala+1.2,T.jala+1.7));P.linea(c,'#ffd67b');P.trama(c,'#ffd67b','#b98d2c',P.red.g);c.restore()}
 if(t<T.jala+1.4){c.globalAlpha=.5*tramo(t,T.cae+1,T.cae+2.4)*(1-tramo(t,T.jala+.9,T.jala+1.4));c.fillStyle='#ffd67b';for(const p of P.peces){if(p.modo>1)continue;c.beginPath();P.pez(c,p.x,p.y+20,p.g,p.t,p.f);c.fill()}c.globalAlpha=1}
 for(let i=6;i<10;i++)capa(E,c,i,t);chispas(E,c,t,h)}};
})();
/* Montaje: la nubecita, la cámara, el telón y el regreso a la portada */
(()=>{
const P=window.PESCA,{T,lim,mz,svv,CIELO,ESCENA}=P,$=(s,e=document)=>e.querySelector(s),B=document.body;
const cuerpo=document.createElement('button');cuerpo.type='button';cuerpo.id='nubecita';
// su propio recuadro, del tamaño de la portada: así el navegador sabe que nada de lo que flota ahí tapa el resto de la página
const aire=document.createElement('div');aire.className='aire';aire.append(cuerpo);
cuerpo.innerHTML=`<svg viewBox="0 0 126 92" aria-hidden="true"><g class="n"><path class="relleno" d="M31 63C18 64 8 57 9 47C10 38 18 33 26 34C27 21 38 11 52 12C63 12 72 18 76 27C87 22 101 28 102 41C112 41 119 48 117 56C115 63 107 65 98 64C76 66 52 65 31 63Z"/><g class="cara"><path class="ojo" d="M49 43v5"/><path class="ojo" d="M70 43v5"/><path class="boca" d="M54.500 50C57.500 54 62 54 65 50"/></g></g><g class="lluvia"><path pathLength="1" d="M42 70L38 80"/><path pathLength="1" d="M62 72L58 84"/><path pathLength="1" d="M83 70L79 80"/></g></svg>`;
// flota sin prisa (unos 9 px por segundo) por toda la portada, en una curva cerrada que tarda varios minutos. Cada visita empieza en un punto distinto, a la vista
let rumbo=null,lugar=null;
function flota(){const p=aire.parentNode;if(!p||!cuerpo.offsetWidth)return;const W=p.clientWidth,H=Math.min(p.clientHeight,innerHeight*1.2),w=cuerpo.offsetWidth,h=w*.73,ax=(W-w)/2-Math.max(10,W*.035),y0=84,ay=(H-24-h-y0)/2;if(lugar&&lugar.W==W&&Math.abs(lugar.H-H)<140&&rumbo.playState=='running'&&lugar.p==p)return;
 const tau=Math.PI*2,sitio=u=>[(W-w)/2+ax*Math.sin(tau*u),y0+ay*(1+.8*Math.sin(tau*2*u+.9)+.2*Math.sin(tau*5*u))],dura=tau*Math.max(ax,ay*1.9)/9*1e3,N=240;
 let u=lugar?(rumbo.currentTime/lugar.dura)%1:0;if(!lugar){const caja=p.getBoundingClientRect(),tapa=['.titulo','.lema','.pescador','.mandos'].map(s=>$(s,p)).filter(Boolean).map(e=>e.getBoundingClientRect());for(let i=0;i<40;i++){u=Math.random();const[x,y]=sitio(u);if(!tapa.some(r=>x+w>r.left-caja.left-8&&x<r.right-caja.left+8&&y+h>r.top-caja.top-8&&y<r.bottom-caja.top+8))break}}
 rumbo?.cancel();rumbo=cuerpo.animate(Array.from({length:N+1},(_,i)=>{const[x,y]=sitio(i/N);return{transform:`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`}}),{duration:dura,iterations:Infinity});rumbo.currentTime=u*dura;lugar={W,H,dura,p}}
addEventListener('resize',flota);
// la nubecita vive en la portada: pagina.js la pone cada vez que la arma
P.pon=p=>{cuerpo.setAttribute('aria-label',tr('Una nubecita'));if(aire.parentNode!=p){p.prepend(aire);aire.classList.remove('lejos');flota();ojos.disconnect();ojos.observe(p)}};
// fuera de la pantalla no hace nada; a la vista, parpadea cada tanto
const ojos=new IntersectionObserver(e=>{const si=e[e.length-1].isIntersecting;aire.classList.toggle('lejos',!si);if(!rumbo)return;if(si){rumbo.play();flota()}else rumbo.pause()},{rootMargin:'-20px 0px'});
setInterval(()=>{if(document.hidden||!aire.isConnected||aire.classList.contains('lejos'))return;cuerpo.classList.add('pestanea');setTimeout(()=>cuerpo.classList.remove('pestanea'),340)},4600);
// el ruido del cielo se muele de a poquitos, cuando no hay nada más que hacer
{const rato=window.requestIdleCallback||(f=>setTimeout(f,60)),sigue=q=>{let ya;do ya=CIELO.muele();while(!ya&&q&&q.timeRemaining()>8);if(!ya)rato(sigue)};setTimeout(()=>rato(sigue),2500)}

let E=null; // la función en curso
const VISTA=[277,515,1445,970];
function camLogo(){const r=$('.portada .pescador svg').getBoundingClientRect(),k=r.width/VISTA[2];return{k,x:r.left+(1000-VISTA[0])*k,y:r.top+(1000-VISTA[1])*k}}
const mezclaCam=(a,b,u)=>({k:Math.exp(mz(Math.log(a.k),Math.log(b.k),u)),x:mz(a.x,b.x,u),y:mz(a.y,b.y,u)});
// encuadre general: calma, primer lanzamiento (se abre para que quepan el vuelo y la caída) y segundo (sobre la red)
function encuadre(t,W,H){const k=Math.min(W*.46/1445,H*.62/970,1)*(W<700?1.62:1),y=H*(W<700?.5:.51),kl=Math.min(k*.96,W*.94/2330,H*.5/900),A={k,x:W/2,y},L={k:kl,x:W/2-kl*(W<700?300:330),y:Math.min(y+H*.03,H-kl*860)},Z={k:k*1.08,x:W/2-k*(W<700?60:120),y:y+k*70};
 let c=mezclaCam(A,L,svv((t-T.suelta+1.15)/1.5));c=mezclaCam(c,A,svv((t-T.jala-1)/2));return mezclaCam(c,Z,svv((t-T.suelta2+.35)/1.7))}
// mientras corre la escena, el dedo y la rueda no mueven la página; por fuera de ella estos avisos no existen, porque frenan el scroll
const quieto=ev=>{ev.preventDefault();ev.stopImmediatePropagation()},ata=si=>{for(const n of ['wheel','touchmove'])(si?addEventListener:removeEventListener)(n,quieto,{passive:false,capture:true})};
function corre(){if(E)return;const logo=$('.portada .pescador');if(!logo)return;CIELO.prepara();
 const bajada=scrollY>2;if(bajada)scrollTo({top:0,behavior:'instant'});dispatchEvent(new Event('scroll'));
 const mar=document.createElement('div');mar.className='mar';mar.setAttribute('aria-hidden','true');mar.innerHTML='<canvas class="obra"></canvas>';if(CIELO.lienzo)mar.prepend(CIELO.lienzo);const salta=document.createElement('button');salta.type='button';salta.className='salta';salta.textContent=tr('Saltar');
 const cv=$('.obra',mar),c=cv.getContext('2d');E={mar,cv,c,salta,W:0,H:0,d:1,cal:1,igual:0,antes:0,ritmo:[],reloj:0,logo};
 P.reinicia();mide();ESCENA.entra(E);cuadro(0);ata(true);B.append(mar,salta);B.classList.add('pesca');cuerpo.classList.add('llueve');
 // si algo falla a mitad de camino, la escena se cierra y la página vuelve: nunca se queda congelada
 E.id=requestAnimationFrame(function q(ah){if(!E)return;try{const ms=E.antes?ah-E.antes:0;if(ms)vigila(ms);E.antes=ah;cuadro(ms?Math.min(.1,Math.max(0,ms/1000)):1/60)}catch(er){console.warn(er);return acaba()}if(E)E.id=requestAnimationFrame(q)});
 const esta=E;setTimeout(()=>E==esta&&salta.classList.add('ve'),3300);setTimeout(()=>E==esta&&!document.hidden&&acaba(),6e4);setTimeout(()=>E==esta&&!E.regreso&&descansa(true),950);
 // si la página iba más abajo, el título apenas viene volviendo a su tamaño: las letras se leen otra vez cuando llega
 if(bajada)setTimeout(()=>E==esta&&!E.tapadas&&CIELO.lienzo&&CIELO.leeLetras(E),700)}
// lo demás de la portada descansa mientras no se ve
const descansa=si=>{const G=window.GRAFO;if(G&&G.listo)G.pausa(si)};
// si el equipo no alcanza, baja la resolución del dibujo
// (la mitad de los últimos cuadros tardó más de lo debido) y, si ni así, cambia el cielo por el sencillo
function vigila(ms){const R=E.ritmo;R.push(ms);if(R.length<14)return;const m=R.sort((a,b)=>a-b)[7];E.ritmo=[];if(m<21||E.regreso||E.basta)return;
 // con el ahorro de batería algunas pantallas van a 30 cuadros por su cuenta: si bajar la resolución no cambia nada, se devuelve
 if(E.m&&m<37&&m>E.m*.9&&++E.igual>1){E.cal=1;E.tope=2;E.basta=true;return mide()}E.m=m;const f=Math.max(.55,Math.sqrt(17/m));
 if(E.cal>.36||E.tope>1){E.cal=Math.max(.35,E.cal*f);E.tope=Math.max(1,E.tope*f);mide()}else if(m>45&&CIELO.listo){CIELO.respaldo();mide()}}
function mide(){if(!E||!$('.portada .pescador svg'))return;const W=document.documentElement.clientWidth,H=innerHeight,otro=W!=E.W||H!=E.H;E.tope??=2;E.W=W;E.H=H;E.d=Math.min(devicePixelRatio||1,E.tope,Math.sqrt(3.8e6/(W*H)));E.cv.width=Math.round(W*E.d);E.cv.height=Math.round(H*E.d);E.casa=camLogo();if(CIELO.lienzo){CIELO.mide(E);if(otro){CIELO.leeLetras(E);if(E.oculto)for(const ms of [250,900])setTimeout(()=>E&&CIELO.lienzo&&CIELO.leeLetras(E),ms)}}}
addEventListener('resize',mide);
function cuadro(dt){const{c,W,H,d}=E;P.avanza(dt);E.reloj+=dt;const t=P.t;
 // cámara: del logo en su sitio al escenario, y al final de vuelta
 let k=mezclaCam(E.casa,encuadre(t,W,H),svv((t-T.cae+.35)/2));k=mezclaCam(k,E.casa,svv((t-T.vuelve)/(T.llega-T.vuelve)));E.cam=k;E.ox=k.x-1000*k.k;E.oy=k.y-1000*k.k;E.px=1/k.k;
 // lo que se ve, en unidades del logo
 E.x0=-E.ox/k.k;E.x1=(W-E.ox)/k.k;E.y0=-E.oy/k.k;E.y1=(H-E.oy)/k.k;
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,E.cv.width,E.cv.height);const q=E.q=k.k*d;c.setTransform(q,0,0,q,E.ox*d,E.oy*d);c.lineCap='round';c.lineJoin='round';
 ESCENA.pinta(E,c,t,dt);
 if(t>.05&&!E.oculto){E.oculto=true;E.logo.style.visibility='hidden'}
 // el dorado ya tapó las letras blancas: se quitan para que no estén cuando vuelva la noche
 if(t>T.cae-.6&&!E.tapadas){E.tapadas=true;B.classList.add('sin-letras')}
 if(t>T.llega-.8&&!E.regreso){E.regreso=true;regresa()}
 if(t>=T.llega+.25)acaba()}
function regresa(){descansa(false);B.classList.add('regresa');B.classList.toggle('con-letras',B.classList.contains('sin-letras'));B.classList.remove('pesca','sin-letras');cuerpo.classList.remove('llueve');setTimeout(()=>B.classList.remove('regresa','con-letras'),1900)}
function acaba(){if(!E)return;const x=E;E=null;cancelAnimationFrame(x.id);ata(false);x.logo.style.visibility='';if(!x.regreso)regresa();x.salta.remove();x.mar.classList.add('sevaa');setTimeout(()=>{x.mar.remove();if(!E){x.cv.width=x.cv.height=1;CIELO.descansa()}},x.regreso?260:620)}
// con el mouse o el teclado se prepara al acercarse; con el dedo, solo al oprimirla: al bajar la página es fácil rozarla
cuerpo.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse')CIELO.prepara()});cuerpo.addEventListener('focus',()=>{if(cuerpo.matches(':focus-visible'))CIELO.prepara()});
cuerpo.addEventListener('click',()=>{try{corre()}catch(er){console.warn(er);acaba()}});
B.addEventListener('click',ev=>{if(ev.target.closest('.salta'))acaba()});
addEventListener('keydown',ev=>{if(!E)return;if(ev.key=='Escape')acaba();else if(/^(Arrow|Page|Home|End| )/.test(ev.key))ev.preventDefault()},{capture:true});
addEventListener('hashchange',()=>E&&acaba());
document.addEventListener('visibilitychange',()=>{if(E)E.antes=0});
// para las pruebas: parar en un instante exacto
P.prueba={corre,para(){cancelAnimationFrame(E.id)},hasta(t){while(E&&P.t<t-1e-6)cuadro(Math.min(1/60,t-P.t+1e-4))},get E(){return E},cuadro};
})();

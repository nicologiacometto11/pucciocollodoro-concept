/* I materiali che invadono la pagina. WebGL senza librerie: una tela fissa dietro ai contenuti.
   Ogni cambio aggiunge uno strato sopra a quello di prima; quando lo copre del tutto, quello sotto sparisce.
   entra(k,x,y,ms): il materiale parte dal punto cliccato. esce(x,y,ms): si apre un foro sul colore di fondo. */
const materie=(()=>{
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return null;
const tela=document.createElement('canvas');tela.id='materie';tela.setAttribute('aria-hidden','true');
const gl=tela.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});
if(!gl)return null;
document.body.prepend(tela);

/* ---------- programmi ---------- */
const PIENO='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const COMUNE=`precision highp float;
uniform vec2 res,c,luce;uniform float dpr,scorri,t;
vec2 punto(){return vec2(gl_FragCoord.x,res.y*dpr-gl_FragCoord.y)/dpr;}
`;
const CASO=`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
`;
// foro dal bordo irregolare: cancella tutto quello che c'è sotto
const VUOTO=COMUNE+CASO+`
void main(){
  vec2 p=punto();float R=length(max(c,res-c)),d=length(p-c)/R;
  float f=t*1.25-d+(n(p/150.)-.5)*.16+(n(p/38.)-.5)*.035;
  gl_FragColor=vec4(smoothstep(0.,.006,f));
}`;
// marmo: le vene corrono avanti, la pietra le raggiunge
const MARMO=COMUNE+`
uniform float lato;uniform sampler2D uno,due;
float lum(vec2 u){return dot(texture2D(uno,u).rgb,vec3(.333));}
void main(){
  vec2 p=punto(),u=(p+vec2(0.,scorri))/lato;
  vec3 v=texture2D(due,u).rgb;
  float R=length(max(c,res-c)),d=length(p-c)/R;
  float fronte=t*1.75;
  float pieno=smoothstep(0.,.022,fronte-.30-d+(v.b-.35)*.16+v.g*.20);
  float corre=smoothstep(0.,.16,fronte-d+v.g*.14);
  vec3 col=texture2D(uno,u).rgb;
  float e=1.6/lato;float dx=lum(u+vec2(e,0.))-lum(u-vec2(e,0.)),dy=lum(u+vec2(0.,e))-lum(u-vec2(0.,e));
  vec2 q=(luce-p)/max(res.x,res.y);
  float vicino=exp(-dot(q,q)*5.5);
  float rilievo=dot(vec2(dx,dy),normalize(q+1e-4))*.22;
  vec2 w=q+vec2(dx,dy)*.06;w=vec2(w.x+w.y*.35,w.y);
  float finestra=smoothstep(.20,.05,abs(w.x))*smoothstep(.26,.06,abs(w.y));
  col=mix(col,vec3(.925,.915,.895),.34); // vene più tenui: sopra ci sono i testi
  col*=.955+.075*vicino+rilievo*(.35+vicino);
  col+=vec3(1.,.985,.95)*finestra*.055;
  float ciglio=pieno*(1.-pieno)*4.;col+=ciglio*.06*(1.-step(1.,t));
  float filo=clamp(v.r*1.25+v.g*.35,0.,1.)*corre*(1.-pieno);
  vec3 vena=mix(vec3(.93,.92,.90),vec3(.52,.53,.545),v.r);
  gl_FragColor=vec4(mix(vena*filo,col,pieno),pieno+(1.-pieno)*filo);
}`;
// rovere: ogni doga è un pezzo a sé, esce da dietro il campione, gira in aria e si posa a spina
const DOGA_V=`attribute vec4 a,b;attribute vec4 d;
uniform vec2 res,c;uniform float scorri,t,col,passo;
varying vec2 l;varying vec4 s;varying vec3 volo;varying vec2 pos;
const float DURA=.40;
void main(){
  // a: angolo (0-1), colonna e fila; b: verso, ritardo, caso1, caso2; d: tavola, inizio, tono, ombra
  float verso=b.x,p=clamp((t-b.y*(1.-DURA))/DURA,0.,1.);
  float e=1.-pow(1.-p,2.6),z=sin(3.14159*pow(p,.75))*(110.+130.*b.z);
  float largo=d.w>.5?26.:0.;
  vec2 q=vec2(a.x*col,a.y*passo)+(a.xy*2.-1.)*vec2(largo,largo*1.414);
  l=q;
  vec2 loc=vec2(q.x-col*.5,q.y-passo*.5-verso*(q.x-col*.5));
  vec2 casa=vec2(a.z*col+col*.5,a.w*passo+passo*.5-verso*col*.5-scorri);
  float g=(1.-e)*(b.w-.5)*2.2,cs=cos(g),sn=sin(g),in_=cos((1.-e)*(b.z-.5)*1.7);
  loc=mat2(cs,sn,-sn,cs)*vec2(loc.x,loc.y*in_)*mix(.22,1.,smoothstep(0.,.65,p));
  vec2 qui=mix(c,casa,e);
  float vicino=1100./(1100.-z);
  if(d.w>.5){qui+=vec2(.18,.30)*z;vicino=1.;}
  pos=qui+loc*vicino;
  s=vec4(verso,d.xyz);volo=vec3(p,z,d.w);
  // le doghe non ancora partite e le ombre di quelle posate non si disegnano
  if(p<=0.||(d.w>.5&&p>=1.))gl_Position=vec4(2.,2.,0.,1.);
  else gl_Position=vec4(pos.x/res.x*2.-1.,1.-pos.y/res.y*2.,0.,1.);
}`;
const DOGA_F=`precision highp float;
uniform vec2 res,luce;uniform float col,passo;uniform sampler2D uno;
varying vec2 l;varying vec4 s;varying vec3 volo;varying vec2 pos;
void main(){
  float bx=min(l.x,col-l.x),by=min(l.y,passo-l.y)*.7071,bordo=min(bx,by);
  if(volo.z>.5){
    float m=8.+volo.y*.09;float o=smoothstep(-m,m*.6,bordo)*.20*smoothstep(1.,.86,volo.x)*smoothstep(0.,.2,volo.x);
    gl_FragColor=vec4(vec3(.16,.10,.05)*o,o);return;
  }
  float verso=s.x,largo=passo*.7071;
  float lungo=l.x*1.4142-verso*l.y*.7071;
  vec2 u=vec2((lungo*125./largo+s.z)/1024.,(s.y+(5.+l.y/passo*118.)/128.)/8.);
  vec3 k=texture2D(uno,u).rgb*s.w;
  k=mix(k,vec3(.850,.735,.590),.60); // più chiaro della tavola vera: sopra ci sono i testi
  // riflesso del rovere spazzolato: le doghe di traverso alla luce si accendono, le altre no
  vec2 q=luce-pos;float dist=length(q)/max(res.x,res.y);
  float lungoLuce=dot(vec2(.7071,-.7071*verso),q/(length(q)+1.));
  float acceso=1.-lungoLuce*lungoLuce;
  k*=.965+.075*acceso*exp(-dist*dist*3.)+.035*exp(-dist*dist*7.);
  // fuga e spigolo smussato
  float alto=l.y<passo*.5?1.:-1.;
  k*=1.+.03*alto*(1.-smoothstep(.6,2.4,by));
  k*=1.-.17*(1.-smoothstep(.1,1.1,bordo));
  // in volo prende più luce, poi si spegne posandosi
  k*=1.+.0007*volo.y;
  float alfa=volo.x<1.?smoothstep(0.,1.,bordo)*smoothstep(0.,.10,volo.x):1.;
  gl_FragColor=vec4(k*alfa,alfa);
}`;
// pietra: la pagina si crepa, le crepe si allargano e sotto c'è la roccia, illuminata di taglio
const PIETRA=COMUNE+CASO+`
uniform float lato,maglia;uniform sampler2D uno;
vec2 h2(vec2 p){return .5+.38*sin(6.2831*vec2(h(p),h(p+17.7)));}
void main(){
  vec2 p=punto(),w=p+vec2(0.,scorri);
  float alfa=1.,ombra=1.,filo=0.;
  if(t<1.){
    vec2 k=(w+(vec2(n(w/34.),n(w/34.+9.))-.5)*30.+(vec2(n(w/9.),n(w/9.+5.))-.5)*7.)/maglia,i=floor(k),f=fract(k),mg,mr;
    float md=9.;
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),q=g+h2(i+g)-f;float e=dot(q,q);if(e<md){md=e;mr=q;mg=g;}}
    float bordo=9.;
    for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=mg+vec2(x,y),q=g+h2(i+g)-f;if(dot(mr-q,mr-q)>1e-5)bordo=min(bordo,dot(.5*(mr+q),normalize(q-mr)));}
    bordo*=maglia;
    float R=length(max(c,res-c))+maglia,fronte=t*1.42;
    float lontano=length((i+mg+h2(i+mg))*maglia-vec2(0.,scorri)-c)/R;
    float apre=clamp((fronte-lontano-.06)/.34,0.,1.);
    float corre=clamp((fronte-length(p-c)/R)*9.,0.,1.);
    float limite=max(corre*1.5,apre*apre*maglia*.95);
    alfa=smoothstep(.6,-.6,bordo-limite)*step(.001,corre);
    ombra=mix(.30,1.,smoothstep(0.,6.+22.*apre,limite-bordo));
    filo=(1.-alfa)*corre*smoothstep(5.,0.,bordo-limite)*.16; // le schegge della vecchia pagina hanno uno spessore
  }
  vec3 m=texture2D(uno,w/lato).rgb;vec2 g=(m.rg-.5)*2.;
  vec2 q=luce-p;float M=max(res.x,res.y),dist=length(q);
  float vicino=exp(-dist*dist/(M*M)*4.);
  float taglio=dot(g,q/(dist+90.));
  vec3 col=mix(vec3(.170,.156,.143),vec3(.330,.306,.282),m.b);
  col*=.84+.19*vicino+min(taglio,.75)*(.32+.34*vicino);
  col+=vec3(1.,.90,.76)*max(taglio,0.)*vicino*.035;
  col*=ombra;
  gl_FragColor=vec4(col*alfa,max(alfa,filo));
}`;
// resina: una colata densa che si allarga, col bordo tondo e lucido, poi si ferma e resta liscia
const RESINA=COMUNE+CASO+`
float forma(vec2 p,float R){
  float s=length(p-c)-R*(t*1.34+(n(p/230.+3.)-.5)*.30*min(1.,t*4.)+(n(p/85.)-.5)*.055*min(1.,t*4.)-.02);
  for(int i=0;i<7;i++){ // gocce cadute più avanti, che la colata si riprende
    float a=float(i)*2.4+c.x*.01,k=h(vec2(float(i),3.7));
    vec2 o=c+vec2(cos(a),sin(a))*R*(.20+.62*k);
    float g=length(p-o)-R*.30*max(0.,t-.10-k*.42)-1.+step(t,.10+k*.42)*999.;
    float m=max(70.-abs(s-g),0.)/70.;s=min(s,g)-m*m*17.;
  }
  return s;
}
void main(){
  vec2 p=punto(),w=p+vec2(0.,scorri);float R=length(max(c,res-c)),M=max(res.x,res.y);
  float alfa=1.;vec3 N=vec3(0.,0.,1.);float labbro=0.,s=-999.;
  if(t<1.){
    s=forma(p,R);
    if(s>40.){gl_FragColor=vec4(0.);return;}
    vec2 e=vec2(1.5,0.);vec2 gr=vec2(forma(p+e.xy,R)-s,forma(p+e.yx,R)-s)/1.5;
    labbro=exp(min(s,0.)/15.);N.xy=gr*labbro*1.25;alfa=smoothstep(.7,-.7,s);
    // il pelo si muove ancora un po' mentre si stende
    float mosso=(1.-t)*(1.-t)*.55;vec2 o=w/120.+t*1.5;
    N.xy+=vec2(n(o+.12)-n(o-vec2(.12,0.)),n(o+vec2(0.,.12))-n(o-.12))*mosso;
  }
  N.xy+=(vec2(n(w/310.),n(w/310.+8.))-.5)*.10;
  vec2 q=(p-luce)/M;
  float nubi=n(vec2(w.x+w.y*.4,w.y-w.x*.3)/vec2(260.,120.))*.6+n(w/64.+4.)*.28+n(w/23.)*.12;
  vec3 col=mix(vec3(.868,.722,.680),vec3(.925,.800,.762),nubi);
  col*=.965+.055*exp(-dot(q,q)*4.);
  // la finestra riflessa segue la luce e si piega sulle onde
  vec2 r=q+N.xy*.42;r=vec2(r.x+r.y*.30,r.y);
  float vetro=smoothstep(.150,.128,abs(r.x))*smoothstep(.190,.165,abs(r.y))*smoothstep(.003,.012,abs(r.x))*smoothstep(.003,.012,abs(r.y+.03));
  col+=vec3(1.,.97,.95)*vetro*.085;
  vec2 L=normalize(luce-p+1e-3);float su=dot(N.xy,L);
  col+=labbro*(pow(max(su,0.),2.)*.34*vec3(1.)+min(su,0.)*.20*vec3(.75,1.,1.));
  float ombra=(1.-alfa)*smoothstep(34.,0.,s+dot(normalize(q+1e-4),vec2(0.)))*.24;
  gl_FragColor=vec4(col*alfa+vec3(.22,.10,.08)*ombra,alfa+ombra);
}`;
// ceramica: le cementine si girano una a una, a onda, e ognuna prende la luce a modo suo
const CERAMICA=COMUNE+CASO+`
uniform float lato;uniform sampler2D uno;
void main(){
  vec2 p=punto(),w=p+vec2(0.,scorri),i=floor(w/lato),f=w/lato-i,u=f*2.-1.;
  vec2 centro=(i+.5)*lato-vec2(0.,scorri)-c;
  float R=length(max(c,res-c))+lato,giro=clamp((t*1.38+.03-length(centro)/R-h(i)*.07)/.27,0.,1.);
  if(giro<=0.){gl_FragColor=vec4(0.);return;}
  float buio=1.;
  if(giro<1.){
    giro=giro*giro*(3.-2.*giro);
    float a=giro*3.14159,cs=abs(cos(a))+1e-3,sn=sin(a);
    bool oriz=abs(centro.x)>abs(centro.y);vec2 v=oriz?u:u.yx;
    float verso=(oriz?centro.x:centro.y)>0.?1.:-1.;verso*=giro<.5?1.:-1.;
    float x=v.x/cs;float y=v.y*(1.+.20*sn*x*verso);x*=1.+.06*sn;
    float dentro=step(abs(x),1.)*step(abs(y),1.);
    if(giro<.5){ // la vecchia pagina gira via: si scurisce, ai lati si vede il massetto
      gl_FragColor=dentro>.5?vec4(vec3(.03,.07,.065)*sn*.45,sn*.45):vec4(.110,.215,.200,1.);return;
    }
    if(dentro<.5){gl_FragColor=vec4(.110,.215,.200,1.);return;}
    u=oriz?vec2(x,y):vec2(y,x);f=u*.5+.5;buio=1.-.40*sn;
  }
  vec3 col=texture2D(uno,f).rgb;
  col*=.80+.075*h(i+3.)+.030*(n(w/2.2)-.5)+.05*(n(w/37.)-.5);
  // ogni piastrella è posata con un'inclinazione appena diversa: il riflesso salta dall'una all'altra
  float M=max(res.x,res.y);vec2 storta=(vec2(h(i+11.),h(i+23.))-.5);
  vec2 q=(p-luce)/M+storta*.34+u*.012;
  col+=vec3(.80,1.,.95)*(.050*exp(-dot(q,q)*38.)+.022*exp(-dot(q,q)*7.));
  // spigolo e fuga
  vec2 b=(1.-abs(u))*lato*.5;float bordo=min(b.x,b.y);
  vec2 L=normalize(luce-p);vec2 no=b.x<b.y?vec2(sign(u.x),0.):vec2(0.,sign(u.y));
  col*=1.+.16*dot(no,L)*smoothstep(3.2,1.2,bordo);
  col=mix(vec3(.115,.225,.210),col,smoothstep(.5,1.3,bordo));
  gl_FragColor=vec4(col*buio,1.);
}`;
// metallo: la lamiera arriva a punti, i punti si uniscono, poi si apre foro dopo foro.
// Dove passa una scritta i fori si chiudono (vedi `testi`) e si riaprono quando se ne va
const METALLO=COMUNE+CASO+`
uniform float lato;uniform sampler2D scritte;
vec2 vicino(vec2 w,float a){vec2 s=vec2(1.,1.7320508)*a,k=mod(w,s)-s*.5,j=mod(w-s*.5,s)-s*.5;return dot(k,k)<dot(j,j)?k:j;}
void main(){
  vec2 p=punto(),w=p+vec2(0.,scorri),v=vicino(w,lato),centro=p-v-c;
  float R=length(max(c,res-c))+lato,M=max(res.x,res.y);
  float da=t*1.56-length(centro)/R,cresce=clamp(da/.24,0.,1.),punzone=clamp((da-.26)/.20,0.,1.);
  float rr=length(v),alfa=1.;
  if(cresce<1.)alfa=smoothstep(.6,-.6,rr-lato*.60*cresce*(2.-cresce))*step(.001,cresce);
  vec2 q=(p-luce)/M,L=normalize(luce-p+1e-3);
  float acceso=exp(-dot(q,q)*5.);
  // vernice pastello, con un riflesso lungo che scivola sulla lamiera
  float banda=q.x*.80+q.y*.60;
  vec3 col=vec3(.722,.808,.762)*(.955+.05*acceso+.012*(n(w/1.4)-.5));
  col+=vec3(.95,1.,.97)*(.055*exp(-banda*banda*90.)+.030*exp(-(banda-.13)*(banda-.13)*420.));
  col+=(1.-smoothstep(0.,.5,punzone))*.05;
  // foro: si apre con un piccolo rimbalzo; dentro si vede una seconda lamiera, spostata
  float raggio=lato*.285*punzone*(1.+.55*(1.-punzone)*sin(punzone*3.14159));
  raggio*=1.-texture2D(scritte,(p-v)/res).r;
  float d=rr-raggio;
  if(raggio>.3){
    vec2 z=v/(rr+1e-3);float verso=dot(z,L);
    col+=smoothstep(1.8,.3,abs(d-.7))*(-verso*.065+.010)*smoothstep(.3,3.,raggio);
    vec3 fondo=vec3(.655,.752,.703); // appena più scuro della lamiera: sopra ci sono i testi
    vec2 v2=vicino(w-(luce-p)*.022+lato*.31,lato);
    fondo*=1.-.05*smoothstep(1.,-1.,length(v2)-lato*.285);
    fondo*=1.-.13*smoothstep(-raggio*.75,0.,d)*(.5+.5*verso); // l'ombra del bordo cade dentro
    col=mix(fondo,col,smoothstep(-.55,.55,d));
  }
  gl_FragColor=vec4(col*alfa,alfa);
}`;
const crea=(v,f,attributi)=>{
  const sh=(tipo,src)=>{const s=gl.createShader(tipo);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(s));return s};
  const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));
  attributi.forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);
  const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}
  return{p,u};
};
const prog={vuoto:crea(PIENO,VUOTO,['a']),marmo:crea(PIENO,MARMO,['a']),rovere:crea(DOGA_V,DOGA_F,['a','b','d']),
  pietra:crea(PIENO,PIETRA,['a']),resina:crea(PIENO,RESINA,['a']),ceramica:crea(PIENO,CERAMICA,['a']),metallo:crea(PIENO,METALLO,['a'])};
// misura del disegno in pixel: telefono, computer
const LATO={marmo:[820,1380],pietra:[620,960],ceramica:[98,143],metallo:[19,25]};
const foglio=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,foglio);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
gl.enable(gl.BLEND);

/* ---------- immagini: ogni materiale arriva col suo file, solo quando serve ---------- */
const immagini={resina:[],metallo:[]},attese={}; // resina e metallo non hanno immagini
const carica=k=>attese[k]??=new Promise((ok,no)=>{
  const s=document.createElement('script');s.src=`materie/${k}.js`;s.onerror=no;attese['_'+k]=ok;document.head.append(s);
});
const arriva=async(k,lista)=>{
  const im=await Promise.all(lista.map(async src=>{const i=new Image();i.src=src;await i.decode();return i}));
  immagini[k]=im.map(i=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,x);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);return x});
  attese['_'+k]();
};

/* ---------- doghe ---------- */
const caso=(a,b,n)=>{const v=Math.sin(a*127.1+b*311.7+n*74.7)*43758.5453;return v-Math.floor(v)};
function posa(s,scorri){
  const col=W<700?124:212,passo=col*.36,prima=Math.floor((scorri-col)/passo)-1;
  if(s.prima===prima&&s.W===W&&s.H===H)return;
  Object.assign(s,{prima,W,H,col,passo});
  const cy=s.y+(s.scorri??=scorri),R=Math.hypot(Math.max(s.x,W-s.x),Math.max(s.y,H-s.y))+col*.5,doghe=[];
  for(let c=0;c*col<W;c++)for(let q=prima;q<=(scorri+H+col)/passo+1;q++){
    const verso=c%2?-1:1,x=(c+.5)*col,y=(q+.5)*passo-verso*col*.5;
    doghe.push({c,q,verso,r:Math.min(1,Math.hypot(x-s.x,y-cy)/R*.9+caso(c,q,1)*.1)});
  }
  doghe.sort((m,n)=>m.r-n.r); // chi si posa dopo passa sopra
  const v=[];
  for(const g of doghe)for(const ombra of [1,0])for(const [x,y] of [[0,0],[1,0],[0,1],[0,1],[1,0],[1,1]])
    v.push(x,y,g.c,g.q,g.verso,g.r,caso(g.c,g.q,2),caso(g.c,g.q,3),Math.floor(caso(g.c,g.q,4)*8),20+caso(g.c,g.q,5)*280,.90+.17*caso(g.c,g.q,6),ombra);
  s.buffer??=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,s.buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.DYNAMIC_DRAW);s.n=v.length/12;
}

/* ---------- scritte: una mappa piccola e sfumata di dove si trovano, riga per riga ---------- */
const mappa=document.createElement('canvas'),penna=mappa.getContext('2d'),riga=document.createRange();let mappaT;
function testi(){
  const q=5,righe=[];mappa.width=Math.ceil(W/q);mappa.height=Math.ceil(H/q);
  for(const e of document.querySelectorAll('header a,.hero h1,.hero p,.sw span,.result h2,.result h3,.result p,.result .where,.result .steps,.studio h2,.studio p,.studio li')){
    const b=e.getBoundingClientRect();if(b.bottom<-30||b.top>H+30||b.right<-30||b.left>W+30)continue;
    if(e.matches('.logo,.steps'))righe.push(b);else{riga.selectNodeContents(e);righe.push(...riga.getClientRects())}
  }
  // dal margine più largo e tenue al più stretto e pieno
  for(const [m,g] of [[26,45],[22,100],[18,165],[14,220],[11,255]]){penna.fillStyle=`rgb(${g},${g},${g})`;for(const b of righe)penna.fillRect((b.left-m)/q,(b.top-m*.7)/q,(b.width+m*2)/q,(b.height+m*1.4)/q)}
  gl.activeTexture(gl.TEXTURE0);
  if(!mappaT){mappaT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,mappaT);for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v)}
  gl.bindTexture(gl.TEXTURE_2D,mappaT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,mappa);
}

/* ---------- disegno ---------- */
let W,H,D,lx,ly,mx,my,raf=0,strati=[],morto=false;
const misura=()=>{W=innerWidth;H=tela.clientHeight||innerHeight;D=Math.min(devicePixelRatio||1,W<700?2:1.5);tela.width=W*D;tela.height=H*D;gl.viewport(0,0,tela.width,tela.height);lx??=mx=W*.72;ly??=my=H*.25;sveglia()};
const togli=s=>{if(s.buffer)gl.deleteBuffer(s.buffer);s.buffer=null};
function strato(s){
  const {p,u}=prog[s.k],scorri=scrollY*.35;gl.useProgram(p);
  gl.uniform2f(u.res,W,H);gl.uniform2f(u.luce??null,lx,ly);gl.uniform1f(u.dpr??null,D);gl.uniform1f(u.scorri??null,scorri);gl.uniform1f(u.t,s.t);gl.uniform2f(u.c,s.x,s.y);
  (immagini[s.k]||[]).forEach((x,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);gl.uniform1i(u[['uno','due'][i]],i)});
  if(s.k==='metallo'){testi();gl.uniform1i(u.scritte,0)}
  if(s.k==='vuoto')gl.blendFunc(gl.ZERO,gl.ONE_MINUS_SRC_ALPHA);else gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  if(s.k==='rovere'){
    posa(s,scorri);gl.uniform1f(u.col,s.col);gl.uniform1f(u.passo,s.passo);gl.bindBuffer(gl.ARRAY_BUFFER,s.buffer);
    for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,48,i*16)}
    gl.drawArrays(gl.TRIANGLES,0,s.n);gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);
  }else{
    const l=LATO[s.k];if(l)gl.uniform1f(u.lato,l[W<700?0:1]);gl.uniform1f(u.maglia??null,W<700?96:150);
    gl.bindBuffer(gl.ARRAY_BUFFER,foglio);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3);
  }
}
const disegna=ora=>{
  raf=0;if(morto)return;
  let muove=false;
  for(const s of [...strati]){
    if(s.t>=1)continue;
    const x=Math.min(1,(ora-(s.da??=ora))/s.ms);s.t=Math.max(.0001,s.curva(x));muove=true;
    if(x===1){s.t=1;const i=strati.indexOf(s);strati.splice(0,i).forEach(togli);if(s.k==='vuoto')strati.shift();s.fine()}
  }
  lx+=(mx-lx)*.09;ly+=(my-ly)*.09;
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  strati.forEach(strato);
  // a luce ferma non si disegna più nulla
  if(muove||strati.length&&Math.abs(mx-lx)+Math.abs(my-ly)>.5)sveglia();
};
const sveglia=()=>{if(!raf)raf=requestAnimationFrame(disegna)};
const aggiungi=(k,x,y,ms,curva)=>new Promise(fine=>{
  if(strati.length>4)togli(strati.shift()); // clic a raffica
  strati.push({k,x,y,ms,curva,fine,t:.0001});sveglia();
});
addEventListener('resize',misura);
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX;my=e.clientY;if(strati.length)sveglia()}},{passive:true});
addEventListener('scroll',()=>{if(!strati.length)return;if(matchMedia('(hover:none)').matches){mx=W*(.5+.4*Math.sin(scrollY/420));my=H*(.35+.2*Math.cos(scrollY/560))}sveglia()},{passive:true});
// nel metallo i fori seguono le scritte anche quando scorre la striscia o cambiano i progetti
const segui=()=>{if(strati.some(s=>s.k==='metallo'))sveglia()};
addEventListener('scroll',segui,{passive:true,capture:true});
new MutationObserver(segui).observe(document.body,{subtree:true,childList:true,characterData:true});
// se il telefono si riprende la memoria grafica resta il colore di fondo
tela.addEventListener('webglcontextlost',()=>{morto=true;strati=[]});
misura();
const curve={marmo:q=>1-Math.pow(1-q,1.6),resina:q=>1-Math.pow(1-q,1.5)};
return{
  carica,arriva,
  pronta:k=>!morto&&!!immagini[k],
  get attuale(){const k=strati.at(-1)?.k;return k==='vuoto'?undefined:k},
  entra:(k,x,y,ms)=>aggiungi(k,x,y,ms,curve[k]||(q=>q)),
  esce:(x,y,ms)=>aggiungi('vuoto',x,y,ms,q=>q*q*(3-2*q))
};
})();

{
const app=document.getElementById('app');
const POR_NIVEL=8, DE_OIDO=3, APROBADO=5, VIDAS=3;
const TRAMOS=[{s:3,p:100},{s:8,p:70},{s:30,p:40}];
const CLAVE='trivial-dellafuente';
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const baraja=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const $=s=>app.querySelector(s);

let datos={n:{},racha:0};
try{datos={...datos,...JSON.parse(localStorage.getItem(CLAVE)||'{}')}}catch(e){}
const guarda=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(datos))}catch(e){}};
const hecho=i=>(datos.n[i]||0)>=APROBADO;
const abierto=i=>i===0||hecho(i-1);
const total=()=>NIVELES.filter((_,i)=>hecho(i)).length;

// Estrella de ocho puntas (dos cuadrados cruzados), la base del mosaico.
const estrella=(r,cx=50,cy=50)=>Array.from({length:16},(_,k)=>{
  const R=k%2?r*.7654:r,a=k*Math.PI/8;return (cx+R*Math.sin(a)).toFixed(2)+','+(cy-R*Math.cos(a)).toFixed(2)}).join(' ');
const pieza=`<svg viewBox="0 0 100 100" aria-hidden="true"><polygon class="f" points="${estrella(50)}"/><polygon class="l" points="${estrella(42)}"/><polygon class="c" points="${estrella(31)}"/></svg>`;

document.documentElement.style.setProperty('--cenefa',`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><polygon fill="#0f2566" points="${estrella(50)}"/><polygon fill="none" stroke="#2b4fb8" stroke-width="2" points="${estrella(42)}"/><polygon fill="#f6b93b" points="${estrella(18)}"/></svg>`)}")`);
const audio=new Audio();audio.preload='auto';
let alParar=null;
function calla(){audio.pause();if(alParar)alParar();alParar=null}

let sel=0;
const ORDEN=[0,1,2,3,'c',4,5,6,7];
const dias=()=>{const h=new Date(),c=new Date(CONFIG.concierto);
  return Math.round((new Date(c.getFullYear(),c.getMonth(),c.getDate())-new Date(h.getFullYear(),h.getMonth(),h.getDate()))/864e5)};

function inicio(){
  calla();
  if(sel!=='c'&&!abierto(sel))sel=0;
  const d=dias(),n=total();
  app.innerHTML=`<header class="cab"><h1>${CONFIG.nombre?esc(CONFIG.nombre)+', ¿cuánto':'¿Cuánto'} sabes de Dellafuente?</h1>
   ${d>=0?`<p class="cuenta"><span class="num">${d||'Hoy'}</span>${d?(d===1?'día':'días')+' para<br>el concierto':'es el<br>concierto'}</p>`:''}</header>
   <div class="mosaico">${ORDEN.map(i=>{
     const c=i==='c';
     const cl=(c?n===8:hecho(i))?'hecha'+(c||datos.n[i]===POR_NIVEL?' pleno':''):(!c&&abierto(i))?'abierta':'';
     const et=c?'El concierto':`Nivel ${i+1}: ${NIVELES[i].n}${hecho(i)?', superado':abierto(i)?'':', bloqueado'}`;
     return `<button class="tesela ${cl} ${sel===i?'sel':''}" data-i="${i}" aria-label="${esc(et)}">${pieza}<span class="num">${c?gota:i+1}</span></button>`}).join('')}</div>
   <section class="ficha" aria-live="polite"></section>
   ${pistaInstalar()}
   <p class="pie">Audio: avances de Apple Music. Juego de fans, no oficial.${n||datos.racha?'<br><button id="borrar">Empezar de cero</button>':''}</p>`;
  app.querySelectorAll('.mosaico .tesela').forEach(b=>b.onclick=()=>{
    sel=b.dataset.i==='c'?'c':+b.dataset.i;
    app.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');ficha()});
  const b=$('#borrar');if(b)b.onclick=()=>{if(confirm('¿Borrar todo el progreso?')){datos={n:{},racha:0};sel=0;guarda();inicio()}};
  ficha();
}
const gota='<svg viewBox="0 0 24 24" style="width:44%;height:44%" aria-hidden="true"><path fill="currentColor" d="M12 2c4 5.200 6.500 8.700 6.500 12.500a6.500 6.500 0 0 1-13 0C5.500 10.700 8 7.200 12 2z"/></svg>';

function ficha(){
  const f=$('.ficha'),n=total();
  let h,ir;
  if(sel==='c'){
    h=n===8?`<h2>El concierto</h2><p>Has completado el mosaico. Esto es tuyo.</p><button class="boton" id="ir">Abrir</button>`
      :`<h2>La estrella del centro</h2><p>Se abre al superar los ocho niveles. ${n===7?'Solo te falta uno.':`Te faltan ${8-n}.`}</p><button class="boton" disabled>Todavía no</button>`;
    ir=concierto;
  }else{
    const l=NIVELES[sel],m=datos.n[sel];
    const primera=!n&&!Object.keys(datos.n).length;
    h=`<h2>${esc(l.n)}</h2><p>${abierto(sel)?esc(primera&&!sel?CONFIG.bienvenida:l.d)+(m!==undefined?` Tu mejor marca: ${m} de ${POR_NIVEL}.`:''):`Supera antes el nivel ${sel}.`}</p>
      <button class="boton" id="ir" ${abierto(sel)?'':'disabled'}>${!abierto(sel)?'Bloqueado':m!==undefined?'Volver a jugar':'Jugar'}</button>`;
    const i=sel;ir=()=>nivel(i);
  }
  f.innerHTML=h+`<button class="boton dos" id="oido">Adivina la canción sin fin${datos.racha?` (récord: ${datos.racha})`:''}</button>`;
  const b=$('#ir');if(b)b.onclick=ir;
  $('#oido').onclick=sinFin;
}
function pistaInstalar(){
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent);
  if(!ios||navigator.standalone)return'';
  return `<p class="pista"><b>Ponla en tu pantalla de inicio antes de empezar.</b> En Safari, toca Compartir y luego «Añadir a pantalla de inicio». El progreso de aquí no se pasa a la app.</p>`;
}

const parecidas=(c,pool)=>{
  const o=baraja(pool.filter(x=>x.id!==c.id)).slice(0,3);
  if(o.length<3)o.push(...baraja(CANCIONES.filter(x=>x.id!==c.id&&!o.includes(x))).slice(0,3-o.length));
  return baraja([c,...o]);
};
const deOido=(c,pool)=>({c,ops:parecidas(c,pool).map(x=>({t:x.t,ok:x.id===c.id}))});

function nivel(i){
  const l=NIVELES[i],pool=CANCIONES.filter(c=>l.anos.includes(c.y));
  const can=baraja(pool).slice(0,DE_OIDO).map(c=>deOido(c,pool));
  const tri=baraja(l.q).slice(0,POR_NIVEL-DE_OIDO).map(q=>({p:q.p,s:q.s,ops:baraja(q.r.map((t,k)=>({t,ok:!k})))}));
  // Dos preguntas, una canción, y así.
  const lista=[tri[0],tri[1],can[0],tri[2],can[1],tri[3],tri[4],can[2]];
  const est=[];let puntos=0;
  const sig=()=>{
    if(est.length===lista.length)return resultado(i,est.filter(Boolean).length,puntos);
    ronda(lista[est.length],{
      pasos:lista.map((_,k)=>k<est.length?(est[k]?'si':'no'):k===est.length?'ya':''),puntos,
      etiqueta:`Pregunta ${est.length+1} de ${lista.length}`,
      ultima:est.length===lista.length-1,
      fin:(ok,p)=>{est.push(ok);if(ok)puntos+=p},sig});
  };sig();
}
function sinFin(){
  let cola=baraja(CANCIONES),bien=0,vidas=VIDAS;
  const antes=datos.racha;
  const sig=()=>{
    if(!vidas)return finSinFin(bien,antes);
    if(!cola.length)cola=baraja(CANCIONES);
    ronda(deOido(cola.pop(),CANCIONES),{
      pasos:Array.from({length:VIDAS},(_,k)=>k<vidas?'ya':'no'),puntos:bien,etiqueta:`Te quedan ${vidas} vidas`,
      vidas:true,get ultima(){return !vidas},
      fin:ok=>{if(ok){bien++;if(bien>datos.racha){datos.racha=bien;guarda()}}else vidas--},sig});
  };sig();
}

const tick='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>';
const cruz='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

function ronda(q,o){
  calla();
  let tramo=0,resp=false;
  app.innerHTML=`<div class="barra"><button class="salir" aria-label="Salir de la partida">${cruz}</button>
    <div class="pasos" role="img" aria-label="${o.etiqueta}">${o.pasos.map(c=>`<i class="${c}"></i>`).join('')}</div><span class="puntos num">${o.puntos}</span></div>
    <h1 class="enun" tabindex="-1">${q.c?'¿Qué canción es?':esc(q.p)}</h1>
    ${q.c?`<button class="disco" aria-label="Escuchar el fragmento"><svg viewBox="0 0 100 100" aria-hidden="true"><polygon class="f" points="${estrella(48)}"/><polygon class="aro" pathLength="100" points="${estrella(41)}"/><path class="ico" d=""/></svg></button>
    <button class="mas"></button>`:'<div class="cenefa" aria-hidden="true"></div>'}
    <div class="ops">${q.ops.map((x,k)=>`<button class="op" data-k="${k}">${esc(x.t)}</button>`).join('')}</div>
    <div class="tras" aria-live="polite"></div>`;
  scrollTo(0,0);
  $('.salir').onclick=()=>{if(confirm('¿Salir de la partida? Se pierde lo de esta ronda.'))inicio()};

  let pinta=()=>{},toca=()=>{};
  if(q.c){
    const disco=$('.disco'),ico=$('.ico'),aro=$('.aro'),mas=$('.mas');
    const PLAY='M41 34 L41 66 L67 50 Z',STOP='M39 38h22v24h-22z';
    let sonando=false,fallo=false;
    const limite=()=>resp?30:TRAMOS[tramo].s;
    pinta=()=>{
      ico.setAttribute('d',sonando?STOP:PLAY);disco.setAttribute('aria-label',sonando?'Parar':'Escuchar el fragmento');
      if(resp){mas.hidden=true;return}
      const s=TRAMOS[tramo+1];
      mas.disabled=!s&&!fallo;
      mas.textContent=fallo?'No carga el audio. Reintentar':s?`Escuchar ${s.s} segundos (vale ${s.p} puntos)`:`Fragmento completo (${TRAMOS[tramo].p} puntos)`;
    };
    const para=()=>{sonando=false;aro.style.strokeDashoffset=100;pinta()};
    audio.src=q.c.p;
    toca=()=>{
      calla();fallo=false;sonando=true;alParar=para;
      if(audio.error)audio.load();
      try{audio.currentTime=0}catch(e){}
      const yo=para;
      audio.play().catch(e=>{if(e.name!=='AbortError'&&alParar===yo){fallo=true;calla()}});
      const paso=()=>{
        if(alParar!==yo||!sonando)return;
        const f=audio.currentTime/limite();
        aro.style.strokeDashoffset=100-Math.min(f,1)*100;
        if(f>=1||audio.ended)return calla();
        requestAnimationFrame(paso)};
      pinta();requestAnimationFrame(paso);
    };
    disco.onclick=()=>sonando?calla():toca();
    mas.onclick=()=>{if(!fallo&&tramo<TRAMOS.length-1)tramo++;toca()};
    pinta();
  }

  $('.ops').onclick=e=>{
    const b=e.target.closest('.op');if(!b||resp)return;
    resp=true;
    const ok=q.ops[b.dataset.k].ok,p=q.c?TRAMOS[tramo].p:100;
    o.fin(ok,p);
    app.querySelectorAll('.op').forEach((x,k)=>{x.disabled=true;
      if(q.ops[k].ok){x.classList.add('bien');x.insertAdjacentHTML('beforeend',tick)}
      else if(x===b){x.classList.add('mal');x.insertAdjacentHTML('beforeend',cruz)}});
    const ya=[...app.querySelectorAll('.pasos .ya')].pop();if(ya&&(!o.vidas||!ok))ya.className=ok?'si':'no';
    $('.puntos').textContent=o.vidas?o.puntos+(ok?1:0):o.puntos+(ok?p:0);
    const c=q.c;
    if(c){$('.disco').insertAdjacentHTML('beforeend',`<img src="${esc(c.c)}" alt="Portada de ${esc(c.d)}" onerror="this.remove()">`);pinta();if(audio.paused)toca()}
    const texto=c?`${esc(c.t)}, de ${esc(c.a)}.${c.d!==c.t&&!c.d.startsWith(c.t+' ')?` Está en «${esc(c.d)}».`:''}`:esc(q.s);
    $('.tras').innerHTML=`<p><b>${ok?'¡Bien!':'Casi.'}</b>${texto}</p><div class="fila">
      ${c?`<a class="boton dos" target="_blank" rel="noopener" href="https://open.spotify.com/search/${encodeURIComponent(c.t+' '+c.a.split(/,| & | con /)[0])}">Spotify</a>`:''}
      <button class="boton" id="sig">${o.ultima?'Ver resultado':'Siguiente'}</button></div>`;
    $('#sig').onclick=o.sig;
    $('.tras').scrollIntoView({block:'end',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  };
  $('.enun').focus({preventScroll:true});
}

function pantalla(h){calla();app.innerHTML=`<section class="res">${h}</section>`;scrollTo(0,0)}
function resultado(i,b,p){
  const ok=b>=APROBADO,antes=total();
  datos.n[i]=Math.max(datos.n[i]||0,b);guarda();
  const todo=antes<8&&total()===8;
  pantalla(`<div class="tesela ${ok?'hecha':'abierta'} ${b===POR_NIVEL?'pleno':''}">${pieza}<span class="num">${b}/${POR_NIVEL}</span></div>
   <h1>${b===POR_NIVEL?'Pleno':ok?'Nivel superado':'Por poco'}</h1>
   <p>${ok?`${p} puntos en «${esc(NIVELES[i].n)}».${todo?' Y con esta, el mosaico está completo.':''}`:`Hacen falta ${APROBADO} aciertos. Las preguntas cambian en cada intento.`}</p>
   <button class="boton" id="a">${!ok?'Intentarlo otra vez':todo?'Abrir la estrella del centro':i<7?'Siguiente nivel':'Volver al mosaico'}</button>
   ${ok&&!todo&&i===7?'':'<button class="boton dos" id="b">Volver al mosaico</button>'}`);
  if(ok)sel=total()===8?'c':Math.min(i+1,7);
  $('#a').onclick=()=>!ok?nivel(i):todo?concierto():i<7?nivel(i+1):inicio();
  const v=$('#b');if(v)v.onclick=inicio;
}
function finSinFin(b,antes){
  pantalla(`<div class="tesela hecha">${pieza}<span class="num">${b}</span></div><h1>${b>antes?'Nuevo récord':'Se acabó'}</h1>
   <p>${b===1?'Una canción acertada':b+' canciones acertadas'}.${b<=antes&&antes?` Tu récord es ${antes}.`:''}</p>
   <button class="boton" id="a">Otra vez</button><button class="boton dos" id="b">Volver al mosaico</button>`);
  $('#a').onclick=sinFin;$('#b').onclick=inicio;
}
function concierto(){
  const c=new Date(CONFIG.concierto),d=dias();
  const f=c.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const chorros=[30,62,94,126].map((x,k)=>{const y=[92,62,36,16][k];
    return `<path d="M200 205 Q${200-x*.55} ${y-30} ${200-x} 222"/><path d="M200 205 Q${200+x*.55} ${y-30} ${200+x} 222"/>`}).join('');
  pantalla(`<svg class="fuente" viewBox="0 0 400 270" role="img" aria-label="Una fuente sobre una estrella de ocho puntas">
    <g transform="translate(0 163) scale(1 .3)"><polygon fill="var(--agua)" points="${estrella(195,200,200)}"/><polygon fill="var(--cal)" points="${estrella(168,200,200)}"/><polygon fill="var(--noche)" points="${estrella(154,200,200)}"/><polygon fill="var(--miel)" points="${estrella(34,200,160)}"/></g>
    ${chorros}<path class="g" d="M200 205V14"/></svg>
   <h1>${d>0?`Faltan ${d} días`:d===0?'Es hoy':'Qué noche'}</h1>
   <p>${f[0].toUpperCase()+f.slice(1)}<br>${esc(CONFIG.lugar)}</p>
   <p class="cita">${esc(CONFIG.final)}${CONFIG.firma?`<br>${esc(CONFIG.firma)}`:''}</p>
   <button class="boton" id="b">Volver al mosaico</button>`);
  $('#b').onclick=inicio;
}

document.addEventListener('visibilitychange',()=>{if(document.hidden)calla()});
sel=Math.max(0,NIVELES.findIndex((_,i)=>!hecho(i)));if(total()===8)sel='c';
inicio();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
}

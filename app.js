let teclas = [];
let audioCtx = null;
function sonar(nota){
  if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  let o = audioCtx.createOscillator();
  o.frequency.value = nota; o.type='sine';
  o.connect(audioCtx.destination); o.start();
  setTimeout(()=>o.stop(),500);
}
const notas = [
  {n:'Do',f:261},{n:'Re',f:293},{n:'Mi',f:329},{n:'Fa',f:349},{n:'Sol',f:392},{n:'La',f:440},{n:'Si',f:493},
  {n:'Do',f:523},{n:'Re',f:587},{n:'Mi',f:659},{n:'Fa',f:698},{n:'Sol',f:784},{n:'La',f:880},{n:'Si',f:987}
];
function crearPiano(id, detector){
  let p = document.getElementById(id);
  if(!p) return;
  notas.forEach((nota)=>{
    let t = document.createElement('div');
    t.className='tecla-blanca';
    t.onclick=()=>{
      sonar(nota.f);
      if(detector) agregar(nota.n, t);
      else { t.classList.add('activa'); setTimeout(()=>t.classList.remove('activa'),300); }
    };
    p.appendChild(t);
  });
}
crearPiano('piano-acordes', true);
crearPiano('piano-libre', false);
function agregar(n, el){
  if(!teclas.includes(n)) teclas.push(n);
  el.classList.add('activa');
  document.getElementById('teclas-txt').innerText = teclas.join(' - ');
  document.getElementById('teclas-txt2').innerText = teclas.join(' - ');
  let nombre = 'Ninguna';
  if(teclas.join(',')==='Do,Mi,Sol') nombre='Do Mayor';
  if(teclas.join(',')==='Do,Fa,La') nombre='Fa Mayor';
  if(teclas.join(',')==='Sol,Si,Re') nombre='Sol Mayor';
  document.getElementById('nombre-acorde').innerText = nombre;
}
function limpiar(){
  teclas=[];
  document.getElementById('teclas-txt').innerText='ninguna';
  document.getElementById('teclas-txt2').innerText='ninguna';
  document.getElementById('nombre-acorde').innerText='Ninguna';
  document.querySelectorAll('#piano-acordes .tecla-blanca').forEach(t=>t.classList.remove('activa'));
}
function escuchar(){
  teclas.forEach((n,i)=>{
    let nota = notas.find(x=>x.n===n);
    if(nota) setTimeout(()=>sonar(nota.f), i*300);
  });
}

// TU CODIGO, YA ARREGLADO
const botones = document.querySelectorAll('.bottom-nav button');
const secciones = document.querySelectorAll('.seccion');
botones.forEach(boton => {
  boton.addEventListener('click', () => {
    botones.forEach(b => {
      b.style.color = 'white';
      b.style.fontWeight = 'normal';
    });
    boton.style.color = '#F5C518';
    boton.style.fontWeight = 'bold';
    // Esto es lo que le faltaba para cambiar de sección
    secciones.forEach(s => s.style.display = 'none');
    let id = boton.innerText.trim().toLowerCase();
    if (id === 'configuración') id = 'config';
    if (id === 'piano') id = 'piano-sec';
    document.getElementById(id).style.display = 'block';
  });
});

// preferencias.js - Pantalla de preferencias, solo 1ra vez
let prefs = JSON.parse(localStorage.getItem('misPrefs') || '{"nivel":"nuevo","meta":"iglesia","estilo":"worship"}');

function crearPantallaPrefs(){
  if(document.getElementById('onboarding')) return;
  let div = document.createElement('div');
  div.id = 'onboarding';
  div.innerHTML = `
    <div style="max-width:480px;margin:0 auto;background:#FFF8E1;min-height:100vh;padding:22px;">
      <h1 style="font-size:26px;">¡Bienvenido! 🎹</h1>
      <p style="opacity:.7;">Elige tus preferencias para que la app aprenda contigo.</p>

      <h3>1. ¿Qué nivel tienes?</h3>
      <button class="prefBtn" onclick="elegirPref('nivel','nuevo',this)">Nunca he tocado</button>
      <button class="prefBtn" onclick="elegirPref('nivel','poquito',this)">Ya sé poquito</button>
      <button class="prefBtn" onclick="elegirPref('nivel','toco',this)">Ya toco</button>

      <h3>2. ¿Para qué quieres aprender?</h3>
      <button class="prefBtn" onclick="elegirPref('meta','iglesia',this)">⛪ Tocar en la iglesia</button>
      <button class="prefBtn" onclick="elegirPref('meta','canciones',this)">🎵 Tocar canciones</button>
      <button class="prefBtn" onclick="elegirPref('meta','teoria',this)">📖 Entender teoría</button>

      <h3>3. ¿Qué música te gusta?</h3>
      <button class="prefBtn" onclick="elegirPref('estilo','worship',this)">Worship / Gospel</button>
      <button class="prefBtn" onclick="elegirPref('estilo','balada',this)">Balada</button>
      <button class="prefBtn" onclick="elegirPref('estilo','pop',this)">Reggaetón / Pop</button>

      <button onclick="empezarApp()" style="width:100%;margin-top:22px;padding:16px;border-radius:16px;background:#FFD93D;border:none;font-size:17px;font-weight:800;">Empezar a tocar →</button>
      <p style="text-align:center;opacity:.5;font-size:13px;">Puedes cambiar esto luego en Inicio</p>
    </div>
  `;
  div.style.cssText = "position:fixed;inset:0;background:#FFF8E1;z-index:9999;overflow:auto;display:none;";
  document.body.appendChild(div);

  // estilo de los botones, para que no tengas que tocar style.css
  let style = document.createElement('style');
  style.innerHTML = ".prefBtn{display:block;width:100%;text-align:left;padding:13px;margin:6px 0;border-radius:14px;border:2px solid #FFE082;background:white;font-size:16px}.prefBtn.activo{background:#FFD93D;font-weight:800}";
  document.head.appendChild(style);
}

function elegirPref(tipo, valor, btn){
  prefs[tipo] = valor;
  localStorage.setItem('misPrefs', JSON.stringify(prefs));
  btn.classList.add('activo');
}

function empezarApp(){
  localStorage.setItem('misPrefs', JSON.stringify(prefs));
  localStorage.setItem('yaVioPrefs','si');
  document.getElementById('onboarding').style.display='none';
  actualizarInicio();
}

function volverPrefs(){
  document.getElementById('onboarding').style.display='block';
}

function actualizarInicio(){
  let el = document.getElementById('textoPref');
  if(!el) return;
  let nivelTxt = prefs.nivel=='nuevo' ? 'Nunca has tocado' : prefs.nivel=='poquito' ? 'Ya sabes poquito' : 'Ya tocas';
  let metaTxt = prefs.meta=='iglesia' ? 'tocar en la iglesia' : prefs.meta=='canciones' ? 'tocar canciones' : 'entender teoría';
  el.innerText = `Tu preferencia: ${nivelTxt} • Quieres ${metaTxt} • Te gusta ${prefs.estilo}`;
  let rec = document.getElementById('recomendado');
  if(rec){
    rec.innerText = prefs.meta=='teoria' ? '✨ Te recomiendo empezar con: Hoja con puntos' : '✨ Te recomiendo empezar con: C - G - Am - F';
  }
}

window.addEventListener('load', ()=>{
  crearPantallaPrefs();
  actualizarInicio();
  if(!localStorage.getItem('yaVioPrefs')){
    document.getElementById('onboarding').style.display='block';
  }
});

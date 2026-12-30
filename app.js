const botones = document.querySelectorAll('.bottom-nav button');
const secciones = document.querySelectorAll('.seccion');
botones.forEach(boton => {
  boton.addEventListener('click', () => {
    botones.forEach(b => { b.style.color = 'white'; b.style.fontWeight = 'normal'; });
    boton.style.color = '#F5C518';
    boton.style.fontWeight = 'bold';
    secciones.forEach(s => s.style.display = 'none');
    let id = boton.innerText.trim().toLowerCase();
    if (id === 'configuración') id = 'config';
    if (id === 'piano') id = 'piano-sec';
    document.getElementById(id).style.display = 'block';
  });
});

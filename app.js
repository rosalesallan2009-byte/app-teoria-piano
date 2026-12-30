const botones = document.querySelectorAll('.bottom-nav button');

botones.forEach(boton => {
  boton.addEventListener('click', () => {
    botones.forEach(b => {
      b.style.color = 'white';
      b.style.fontWeight = 'normal';
    });
    boton.style.color = '#F5C518';
    boton.style.fontWeight = 'bold';
  });
});

const $ = selector => document.querySelector(selector);
const photos = [...document.querySelectorAll('#gallery img')];
let current = 0;
document.querySelectorAll('[data-move]').forEach(button => {
  button.onclick = () => {
    current = (current + Number(button.dataset.move) + photos.length) % photos.length;
    $('#mainPic').src = photos[current].src;
    $('#mainPic').alt = photos[current].alt;
    $('#count').textContent = (current+1) + ' / ' + photos.length;
  };
});
const modal = $('dialog');
document.querySelectorAll('[data-clip],[data-photo]').forEach(button => {
  button.onclick = () => {
    const {clip,photo} = button.dataset;
    const item = clip === undefined ? photos[photo].cloneNode() : document.createElement('video');
    if (clip !== undefined) {
      item.src = 'media/clip' + clip + '.mp4';
      item.controls = item.playsInline = item.autoplay = true;
      item.setAttribute('aria-label', button.innerText);
    }
    $('#viewer').replaceChildren(item);
    modal.showModal();
  };
});
$('.close').onclick = () => modal.close();
modal.onclick = event => { if(event.target === modal) modal.close(); };
modal.onclose = () => $('#viewer').replaceChildren();
const date = $('#fecha');
date.min = new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Mexico_City'}).format(new Date());
$('form').onsubmit = event => {
  event.preventDefault();
  const day = date.value.split('-').reverse().join('/');
  const message = '¡Hola, Wiby Kids! Me gustaría celebrar un cumpleaños el '+day+' para '+$('#total').value+' personas. ¿Tienen disponibilidad? ¿Me comparten sus paquetes y precios?';
  window.open('https://wa.me/525533681406?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
};

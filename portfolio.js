const viewer = document.querySelector('#captura');
const caption = document.querySelector('#captura-titulo');
const preview = document.querySelector('#captura-imagen');

if (typeof viewer.showModal === 'function') {
  for (const link of document.querySelectorAll('[data-caption]')) {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      caption.textContent = link.dataset.caption;
      preview.alt = link.querySelector('img')?.alt ?? link.dataset.caption;
      preview.src = link.href;
      viewer.showModal();
    });
  }
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
}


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


const filters = document.querySelector('.filters');
const projects = document.querySelector('.projects');
const filterStatus = document.querySelector('#resultado-proyectos');
const filterButtons = [...filters.querySelectorAll('button')];
const projectCards = [...projects.querySelectorAll('.project')];

filters.hidden = false;
for (const button of filterButtons) {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    for (const option of filterButtons) {
      option.setAttribute('aria-pressed', String(option === button));
    }

    let shown = 0;
    for (const card of projectCards) {
      const matches = selected === 'todos' || card.dataset.stack.split(' ').includes(selected);
      card.hidden = !matches;
      if (matches) shown += 1;
    }
    projects.classList.toggle('is-filtered', selected !== 'todos');
    filterStatus.textContent = `${shown} proyectos visibles`;
  });
}


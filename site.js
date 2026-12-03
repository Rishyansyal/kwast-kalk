'use strict';
const form = document.querySelector('#quote-form');
const status = document.querySelector('#status');
form.addEventListener('submit', event => {
  event.preventDefault();
  form.reset();
  status.textContent = 'Demo afgerond. Er is niets verstuurd of opgeslagen.';
});
form.addEventListener('input', () => { status.textContent = ''; });
form.hidden = false;

const dialog = document.querySelector('#project-dialog');
const projects = {
  interieur: {title: 'Een warm interieur', text: 'Lichte wanden laten het hout en de haard opvallen. Bekijk bij een kleurkeuze altijd hoe het daglicht door de kamer beweegt.', src: 'assets/interieur-720.webp', alt: 'Woonkamer met haard en lichte wanden'},
  gevel: {title: 'Een voordeur die opvalt', text: 'Diepgroen naast warm baksteen geeft de entree karakter. Een witte omlijsting houdt het contrast fris.', src: 'assets/gevel-640.webp', alt: 'Donkergroene voordeur in een bakstenen gevel'}
};
if (typeof dialog.showModal === 'function') {
  for (const button of document.querySelectorAll('[data-project]')) {
    button.addEventListener('click', () => {
      const project = projects[button.dataset.project];
      const photo = document.querySelector('#project-photo');
      photo.src = project.src;
      photo.alt = project.alt;
      document.querySelector('#project-title').textContent = project.title;
      document.querySelector('#project-text').textContent = project.text;
      dialog.showModal();
    });
    button.hidden = false;
  }
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('#project-quote').addEventListener('click', () => dialog.close());
}

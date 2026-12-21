const shots = [...document.querySelectorAll('.captures a')];
const viewer = document.querySelector('#viewer');
const photo = viewer.querySelector('img');
const caption = viewer.querySelector('p');
let index = 0;

function showShot(n) {
  index = (n + shots.length) % shots.length;
  const link = shots[index];
  photo.src = link.href;
  photo.alt = link.textContent;
  caption.textContent = (index + 1) + ' / ' + shots.length + ' · ' + link.textContent;
}

if (typeof viewer.showModal === 'function') {
  shots.forEach((link, i) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    showShot(i);
    viewer.showModal();
  }));
  viewer.querySelector('[data-close]').onclick = () => viewer.close();
  viewer.querySelector('[data-prev]').onclick = () => showShot(index - 1);
  viewer.querySelector('[data-next]').onclick = () => showShot(index + 1);
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showShot(index - 1);
    if (event.key === 'ArrowRight') showShot(index + 1);
  });
}

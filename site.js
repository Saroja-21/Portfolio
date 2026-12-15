const menu = document.querySelector('#menu');
const nav = document.querySelector('#links');
function showMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.addEventListener('click', () => showMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width:850px)').addEventListener('change', () => showMenu(false));

const about = document.querySelector('#about');
const badge = document.querySelector('#pendulum');
function updateBadge() {
  const top = about.getBoundingClientRect().top;
  if (scrollY <= 0 || top >= innerHeight) badge.classList.remove('falling');
  else if (top < innerHeight - Math.min(80, about.offsetHeight * .22)) badge.classList.add('falling');
}
addEventListener('scroll', updateBadge, {passive:true});
addEventListener('resize', updateBadge);
addEventListener('pageshow', updateBadge);
function markCurrent() {
  for (const link of nav.querySelectorAll('a')) {
    if (link.hash === (location.hash || '#home')) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('hashchange', markCurrent);
markCurrent();

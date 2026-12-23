// Enhance the inline navigation only when scripting is available.
const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const links = [...navigation.querySelectorAll('a')];
const compact = matchMedia('(max-width: 50rem)');
const header = document.querySelector('.topbar');

function showMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  navigation.hidden = compact.matches && !open;
}

function setLayout() {
  toggle.hidden = !compact.matches;
  showMenu(false);
}

setLayout();
compact.addEventListener('change', setLayout);
toggle.addEventListener('click', () => showMenu(navigation.hidden));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !navigation.hidden) {
    showMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) showMenu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) showMenu(false);
});

// Use the same section offsets for keyboard navigation and scrolling.
const sections = links.map(link => document.querySelector(link.hash));
function setCurrent() {
  const cursor = header.offsetHeight + window.innerHeight * 0.2;
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
  const current = atEnd ? sections[sections.length - 1] :
    sections.filter(section => section.getBoundingClientRect().top <= cursor).pop();
  links.forEach((link, index) => {
    if (sections[index] === current) {
      if (!link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location');
    } else link.removeAttribute('aria-current');
  });
}
setCurrent();
window.addEventListener('scroll', setCurrent, { passive: true });
window.addEventListener('resize', setCurrent);

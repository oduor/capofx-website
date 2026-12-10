const header = document.querySelector('.onda-header');
function updateHeader() { header.classList.toggle('at-top', window.scrollY < 8); }
updateHeader();
window.addEventListener('scroll', updateHeader, {passive:true});
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const items = document.querySelectorAll('.reveal, .split-word');
  items.forEach(el => el.classList.remove('is-visible'));
  document.documentElement.classList.add('motion-ready');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:0.08});
  requestAnimationFrame(() => requestAnimationFrame(() => items.forEach(el => observer.observe(el))));
}

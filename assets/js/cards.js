document.querySelectorAll('.carousel').forEach((carousel) => {
  const nav = carousel.querySelector('.carousel-nav');
  if (!nav) return;
  const slides = carousel.querySelector('.slides');
  const [previous, next] = nav.querySelectorAll('button');
  const counter = nav.querySelector('span');
  const count = slides.children.length;
  const current = () => Math.round(slides.scrollLeft / slides.clientWidth) || 0;
  const update = () => {
    counter.textContent = `${current() + 1} / ${count}`;
    previous.disabled = current() === 0;
    next.disabled = current() === count - 1;
  };
  const move = (step) => slides.scrollTo({ left: (current() + step) * slides.clientWidth });
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  slides.addEventListener('scroll', update);
  update();
});

// Clicking a cover image opens the card, like clicking its text
document.querySelectorAll('.card:has(details) .cover .slides').forEach((cover) => {
  cover.addEventListener('click', () => {
    const details = cover.closest('.card').querySelector('details');
    details.open = !details.open;
  });
});

// A video on a cover plays by itself, unless the visitor prefers reduced motion
document.querySelectorAll('.cover video').forEach((video) => {
  video.controls = false;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play();
});

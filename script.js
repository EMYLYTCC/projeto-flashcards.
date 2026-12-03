document.querySelectorAll('.flip-card').forEach((card) => {
  const flip = () => {
    const active = card.classList.toggle('flipped');
    card.setAttribute('aria-pressed', String(active));
  };
  card.addEventListener('click', flip);
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      flip();
    }
  });
});

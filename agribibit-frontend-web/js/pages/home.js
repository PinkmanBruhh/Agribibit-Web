/* BERANDA */
Pages.home = function (view) {
  let activeTab = 'Semua Bibit';
  let loading = true;
  let loadTimer = null;

  const heroImg = view.querySelector('.hero__img');
  if (heroImg && typeof getHeroImage === 'function') {
    heroImg.src = getHeroImage();
  }

  const grid = view.querySelector('#home-grid');
  const empty = view.querySelector('#home-empty');
  const track = view.querySelector('#home-track');

  if (track) {
    const lovedPlants = [...products].filter((p) => p.stock > 0).sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 8);
    track.innerHTML = lovedPlants.map((p) => `<div class="carousel__slide">${ProductCard(p, { showAdd: false, showCategory: false })}</div>`).join('');
  }

  function drawGrid() {
    if (!grid) return;
    const filtered = activeTab === 'Semua Bibit' ? products : products.filter((p) => p.category === activeTab);
    const list = filtered.slice(0, 6);
    if (loading) {
      grid.innerHTML = Array.from({ length: 6 }, () => `
        <div class="skeleton-card" aria-hidden="true">
          <div class="skeleton skeleton-card__media"></div>
          <div class="skeleton skeleton-card__line"></div>
          <div class="skeleton skeleton-card__line skeleton-card__line--short"></div>
        </div>`).join('');
      if (empty) empty.innerHTML = '';
      return;
    }
    grid.innerHTML = list.map((p) => ProductCard(p)).join('');
    if (empty) {
      empty.innerHTML = list.length === 0 ? `
        <div class="empty-state">
          <span class="empty-state__icon">${icon('Search', { size: 28 })}</span>
          <h3 class="empty-state__title">Belum ada bibit di kategori ini</h3>
          <p class="empty-state__text">Coba pilih kategori lain atau lihat seluruh katalog kami.</p>
        </div>` : '';
    }
  }

  function startLoading() {
    loading = true;
    drawGrid();
    clearTimeout(loadTimer);
    loadTimer = setTimeout(() => { loading = false; drawGrid(); }, 350);
  }

  startLoading();

  function onClick(ev) {
    const t = ev.target.closest('[data-act], [data-tab]');
    if (!t) return;
    if (t.dataset.tab) {
      activeTab = t.dataset.tab;
      view.querySelectorAll('[data-tab]').forEach((b) => {
        const on = b.dataset.tab === activeTab;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      startLoading();
      return;
    }
    if (track && t.dataset.act === 'track-left') track.scrollBy({ left: -track.clientWidth * 0.8, behavior: 'smooth' });
    if (track && t.dataset.act === 'track-right') track.scrollBy({ left: track.clientWidth * 0.8, behavior: 'smooth' });
  }
  view.addEventListener('click', onClick);

  function onHeroStorage(ev) {
    if (ev.key === 'agribibit.heroImg' && heroImg) heroImg.src = getHeroImage();
  }
  window.addEventListener('storage', onHeroStorage);

  return () => {
    clearTimeout(loadTimer);
    view.removeEventListener('click', onClick);
    window.removeEventListener('storage', onHeroStorage);
  };
};

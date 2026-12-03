/* BLOG */
Pages.blog = function (view) {
  const tabs = Array.from(view.querySelectorAll('[data-tab]'));
  const cards = Array.from(view.querySelectorAll('.blog-card[data-category]'));
  const empty = view.querySelector('[data-blog-empty]');

  function applyFilter(category) {
    let visibleCount = 0;
    cards.forEach((card) => {
      const visible = category === 'Semua' || card.dataset.category === category;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    if (empty) empty.hidden = visibleCount > 0;
  }

  function onClick(ev) {
    const tab = ev.target.closest('[data-tab]');
    if (!tab || !tabs.includes(tab)) return;
    tabs.forEach((b) => {
      const on = b === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    applyFilter(tab.dataset.tab);
  }

  const activeTab = tabs.find((tab) => tab.classList.contains('is-active'));
  applyFilter(activeTab ? activeTab.dataset.tab : 'Semua');
  view.addEventListener('click', onClick);
  return () => view.removeEventListener('click', onClick);
};

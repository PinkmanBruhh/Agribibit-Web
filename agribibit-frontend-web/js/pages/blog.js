/* BLOG */
Pages.blog = function (view) {
  function onClick(ev) {
    const tab = ev.target.closest('[data-tab]');
    if (!tab) return;
    view.querySelectorAll('[data-tab]').forEach((b) => {
      const on = b === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
  }
  view.addEventListener('click', onClick);
  return () => view.removeEventListener('click', onClick);
};

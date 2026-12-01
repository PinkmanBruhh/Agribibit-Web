/* HUBUNGI KAMI */
Pages.contact = function (view) {
  const formEl = view.querySelector('#contact-form');
  const okEl = view.querySelector('#contact-success');

  function onSubmit(ev) {
    if (ev.target !== formEl) return;
    ev.preventDefault();
    if (formEl) formEl.hidden = true;
    if (okEl) okEl.hidden = false;
    toast('Pesan terkirim', 'Tim AgriBibit akan merespons dalam 1x24 jam kerja.');
  }
  function onClick(ev) {
    if (ev.target.closest('[data-act="again"]')) {
      if (formEl) { formEl.reset(); formEl.hidden = false; }
      if (okEl) okEl.hidden = true;
    }
  }
  view.addEventListener('submit', onSubmit);
  view.addEventListener('click', onClick);
  return () => {
    view.removeEventListener('submit', onSubmit);
    view.removeEventListener('click', onClick);
  };
};

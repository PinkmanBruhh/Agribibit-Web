/* HUBUNGI KAMI */
Pages.contact = function (view) {
  const formEl = view.querySelector('#contact-form');

  function onSubmit(ev) {
    if (ev.target !== formEl) return;
    ev.preventDefault();
    if (formEl) formEl.reset();
    toast('Pesan terkirim', 'Tim AgriBibit akan merespons dalam 1x24 jam kerja.');
  }
  view.addEventListener('submit', onSubmit);
  return () => {
    view.removeEventListener('submit', onSubmit);
  };
};

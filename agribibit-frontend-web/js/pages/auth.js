/* LOGIN, REGISTER & BERHASIL DAFTAR */
Pages.login = function (view) {
  document.body.classList.add('is-auth-page');

  const pw = view.querySelector('#login-password');
  const togglePw = view.querySelector('#togglePw');
  const form = view.querySelector('#loginForm');
  const email = view.querySelector('#login-email');
  const fieldEmail = view.querySelector('#fieldEmail');
  const fieldPassword = view.querySelector('#fieldPassword');
  const btnGoogle = view.querySelector('#btnGoogle');
  const btnGuest = view.querySelector('#btnGuest');

  togglePw.addEventListener('click', () => {
    const show = pw.type === 'password';
    pw.type = show ? 'text' : 'password';
    togglePw.setAttribute('aria-label', show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailVal = email.value.trim();
    const emailEmpty = emailVal === '';
    const pwEmpty = pw.value === '';
    fieldEmail.classList.toggle('invalid', emailEmpty);
    fieldPassword.classList.toggle('invalid', pwEmpty);
    if (!emailEmpty && !pwEmpty) {
      const displayName = emailVal.includes('@') ? emailVal.split('@')[0] : emailVal;
      AuthUser.set({ name: displayName, email: emailVal });
      toast('Berhasil masuk!', `Selamat datang kembali, ${displayName}`);
      const next = sessionStorage.getItem('agribibit.redirectAfterLogin') || '/';
      sessionStorage.removeItem('agribibit.redirectAfterLogin');
      Router.go(next);
    }
  });

  btnGoogle.addEventListener('click', () => {
    AuthUser.set({ name: 'Sumi Hartati', email: 'sumi.hartati@gmail.com' });
    toast('Berhasil masuk dengan Google!', 'Selamat datang, Sumi Hartati');
    const next = sessionStorage.getItem('agribibit.redirectAfterLogin') || '/';
    sessionStorage.removeItem('agribibit.redirectAfterLogin');
    Router.go(next);
  });

  btnGuest.addEventListener('click', () => {
    AuthUser.clear();
    sessionStorage.removeItem('agribibit.redirectAfterLogin');
    toast('Mode Guest aktif', 'Anda dapat menjelajahi katalog. Login diperlukan saat Checkout.');
    Router.go('/');
  });

  [email, pw].forEach((input) => {
    input.addEventListener('input', () => input.closest('.auth-field').classList.remove('invalid'));
  });

  return () => document.body.classList.remove('is-auth-page');
};

Pages.register = function (view) {
  document.body.classList.add('is-auth-page');

  view.querySelectorAll('.auth-toggle-pw').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = view.querySelector('#' + btn.dataset.target);
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.setAttribute('aria-label', show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
    });
  });

  const pw = view.querySelector('#reg-password');
  const confirm = view.querySelector('#reg-confirm');
  const strength = view.querySelector('#strength');
  const strengthLabel = view.querySelector('#strengthLabel');
  const labels = ['', 'Lemah', 'Cukup', 'Baik', 'Kuat'];

  function scorePassword(v) {
    let s = 0;
    if (v.length >= 8) s++;
    if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++;
    if (/\d/.test(v)) s++;
    if (/[^A-Za-z0-9]/.test(v)) s++;
    return v.length === 0 ? 0 : Math.max(1, s);
  }

  pw.addEventListener('input', () => {
    const level = scorePassword(pw.value);
    strength.dataset.level = level;
    strengthLabel.textContent = labels[level];
    pw.closest('.auth-field').classList.remove('invalid');
  });

  const form = view.querySelector('#registerForm');
  const name = view.querySelector('#reg-name');
  const contact = view.querySelector('#reg-contact');
  const terms = view.querySelector('#reg-terms');
  const fields = {
    name: view.querySelector('#fieldName'),
    contact: view.querySelector('#fieldContact'),
    password: view.querySelector('#fieldPassword'),
    confirm: view.querySelector('#fieldConfirm'),
    terms: view.querySelector('#fieldTerms'),
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const errors = {
      name: name.value.trim() === '',
      contact: contact.value.trim() === '',
      password: pw.value.length < 8,
      confirm: confirm.value === '' || confirm.value !== pw.value,
      terms: !terms.checked,
    };
    Object.keys(errors).forEach((k) => fields[k].classList.toggle('invalid', errors[k]));

    if (!Object.values(errors).some(Boolean)) {
      const fullName = name.value.trim();
      const firstName = fullName.split(/\s+/)[0];
      AuthUser.set({ name: fullName, firstName, email: contact.value.trim() });
      Router.go('/register-success?nama=' + encodeURIComponent(firstName));
    }
  });

  [name, contact, pw, confirm].forEach((input) => {
    input.addEventListener('input', () => input.closest('.auth-field').classList.remove('invalid'));
  });
  terms.addEventListener('change', () => fields.terms.classList.remove('invalid'));

  return () => document.body.classList.remove('is-auth-page');
};

Pages.registerSuccess = function (view) {
  document.body.classList.add('is-auth-page');

  const queryPart = location.search.slice(1) || location.hash.split('?')[1] || '';
  const params = new URLSearchParams(queryPart);
  const savedUser = AuthUser.get();
  const nama = (params.get('nama') || (savedUser && (savedUser.firstName || savedUser.name)) || 'Sahabat Tani').trim();
  const redir = sessionStorage.getItem('agribibit.redirectAfterLogin');
  const nextHref = Router.toHref(redir || '/shop');

  const nameEl = view.querySelector('#regSuccessName');
  const btnStart = view.querySelector('#btnStartShop');
  const btnLbl = view.querySelector('#btnStartShopLabel');
  if (nameEl) nameEl.textContent = nama;
  if (btnLbl) btnLbl.textContent = redir === '/checkout' ? 'Lanjutkan Checkout' : 'Mulai Belanja';
  if (btnStart) {
    btnStart.setAttribute('href', nextHref);
    btnStart.addEventListener('click', () => sessionStorage.removeItem('agribibit.redirectAfterLogin'));
  }

  return () => document.body.classList.remove('is-auth-page');
};

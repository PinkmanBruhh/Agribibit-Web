/* LAYOUT — HEADER & FOOTER */

const NAV_LINKS = [
  { label: 'Home', to: '/', href: 'index.html' },
  { label: 'Shop', to: '/shop', href: 'shop.html' },
  { label: 'About Us', to: '/about', href: 'tentang-kami.html' },
  { label: 'Blog', to: '/blog', href: 'blog.html' },
  { label: 'Contact Us', to: '/contact', href: 'hubungi-kami.html' },
];

function isActivePath(current, to, end) {
  if (end || to === '/') return current === to;
  return current === to || current.startsWith(to + '/');
}

const Header = (() => {
  let drawerRoot = null;
  let query = '';

  const drawerHTML = () => `
    <div class="hd-drawer__overlay" data-act="close-menu"></div>
    <aside class="hd-drawer" aria-label="Menu">
      <div class="hd-drawer__top">
        <a href="index.html" class="hd-logo" data-act="close-menu" aria-label="AgriBibit beranda">
          <img src="./assets/logo.png" alt="" class="hd-logo__img" onerror="this.classList.add('is-hidden')" />
          <span class="hd-logo__text">Agri<span>Bibit</span></span>
        </a>
        <button class="icon-btn icon-btn--ghost" data-act="close-menu" aria-label="Tutup menu">${icon('X', { size: 22 })}</button>
      </div>
      <form class="search-field" data-search role="search">
        ${icon('Search', { size: 18 })}
        <input type="search" placeholder="Cari bibit..." aria-label="Cari tanaman" value="${esc(query)}" />
      </form>
      <nav class="hd-drawer__nav">
        ${NAV_LINKS.map((l) => `<a href="${l.href}" data-nav="${l.to}" data-act="close-menu" class="hd-drawer__link">${l.label}</a>`).join('')}
        <hr style="border:0;border-top:1px solid #DCE8DD;margin:8px 0" />
        ${AuthUser.isLoggedIn()
          ? `<a href="riwayat-pesanan.html" data-act="close-menu" class="hd-drawer__link">Akun Saya (${esc(AuthUser.get().name)})</a>
             <a href="index.html" data-act="logout-drawer" class="hd-drawer__link" style="color:#D32F2F">Keluar dari Akun</a>`
          : `<a href="login.html" data-act="close-menu" class="hd-drawer__link">Masuk</a>
             <a href="register.html" data-act="close-menu" class="hd-drawer__link">Daftar Akun</a>`}
      </nav>
    </aside>`;

  function openMenu() {
    drawerRoot.innerHTML = drawerHTML();
    document.body.classList.add('no-scroll');
    updateActive();
  }
  function closeMenu() {
    if (drawerRoot) drawerRoot.innerHTML = '';
    document.body.classList.remove('no-scroll');
  }

  function updateBadges() {
    const n = Cart.totalItems;
    const cartLink = document.querySelector('.hd__cart');
    if (cartLink) {
      cartLink.setAttribute('aria-label', `Keranjang, ${n} item`);
      let b = cartLink.querySelector('.hd__badge');
      if (n > 0) {
        if (!b) { b = document.createElement('span'); b.className = 'hd__badge'; cartLink.appendChild(b); }
        b.textContent = n;
      } else if (b) b.remove();
    }
    const slot = document.querySelector('[data-bnav-badge]');
    if (slot) slot.outerHTML = n > 0 ? `<span class="bnav__badge" data-bnav-badge>${n}</span>` : '<span data-bnav-badge></span>';
  }

  function updateAuthUI() {
    const slot = document.getElementById('hd-auth-slot');
    const loggedIn = AuthUser.isLoggedIn();
    const user = AuthUser.get();
    if (slot) {
      if (loggedIn) {
        slot.innerHTML = `
          <a href="riwayat-pesanan.html" class="icon-btn icon-btn--primary hd__avatar" aria-label="Akun saya (${esc(user.name)})" title="${esc(user.name)}">
            ${icon('User', { size: 18 })}
          </a>`;
      } else {
        slot.innerHTML = `<a href="login.html" class="btn btn-primary btn-sm hd__login-btn">Masuk</a>`;
      }
    }
    const bnavAccount = document.querySelector('.bnav__item[data-bnav-account]');
    if (bnavAccount) {
      bnavAccount.setAttribute('href', loggedIn ? 'riwayat-pesanan.html' : 'login.html');
      bnavAccount.dataset.nav = loggedIn ? '/account/transactions' : '/login';
      bnavAccount.setAttribute('aria-label', loggedIn ? 'Akun' : 'Masuk');
    }
  }

  function updateActive() {
    updateAuthUI();
    const current = Router.path();
    document.querySelectorAll('[data-nav]').forEach((a) => {
      const active = isActivePath(current, a.dataset.nav, a.dataset.end === '1');
      a.classList.toggle('is-active', active);
    });
  }

  function mount() {
    drawerRoot = document.createElement('div');
    document.body.appendChild(drawerRoot);

    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.type = 'button';
    scrollTopBtn.id = 'scroll-top-btn';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.setAttribute('aria-label', 'Kembali ke atas');
    scrollTopBtn.setAttribute('title', 'Kembali ke atas');
    scrollTopBtn.innerHTML = icon('ArrowUp', { size: 20, sw: 2.3 });
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(scrollTopBtn);

    function onScroll() {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const hd = document.getElementById('site-header');
      if (hd) hd.classList.toggle('hd--scrolled', y > 10);
      scrollTopBtn.classList.toggle('is-visible', y > 280);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    document.addEventListener('click', (ev) => {
      const t = ev.target.closest('[data-act]');
      if (!t) return;
      if (t.dataset.act === 'open-menu') openMenu();
      else if (t.dataset.act === 'close-menu') closeMenu();
      else if (t.dataset.act === 'logout-drawer') {
        ev.preventDefault();
        AuthUser.clear();
        closeMenu();
        toast('Berhasil keluar dari akun');
        Router.go('/');
      }
    });

    AuthUser.subscribe(updateAuthUI);
    document.addEventListener('input', (ev) => {
      if (ev.target.matches('[data-search] input')) query = ev.target.value;
    });
    document.addEventListener('submit', (ev) => {
      if (!ev.target.matches('[data-search]')) return;
      ev.preventDefault();
      closeMenu();
      Router.go('/shop');
    });

    Cart.subscribe(updateBadges);
    updateBadges();
    updateActive();
  }

  return { mount, updateActive, closeMenu };
})();

const Footer = { mount() {} };

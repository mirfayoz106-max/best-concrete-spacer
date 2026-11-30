(() => {
  const items = [
    ['index.html', 'Главная', 'home'],
    ['catalog.html', 'Каталог', 'catalog'],
    ['products.html', 'Продукция', 'products'],
    ['about.html', 'О компании', 'about'],
    ['delivery.html', 'Доставка', 'delivery'],
    ['certificates.html', 'Сертификаты', 'certificates'],
    ['cart.html', 'Корзина', 'cart'],
    ['register.html', 'Оформить заказ', 'order'],
    ['contact.html', 'Контакты', 'contacts']
  ];
  const current = location.pathname.split('/').pop() || 'index.html';
  const activePage = current === 'product-25.html' ? 'products.html' : current;
  const oldSidebar = document.querySelector('.sidebar');
  const oldHeader = document.querySelector('.subpage-header');
  if (oldSidebar) oldSidebar.remove();
  if (oldHeader) oldHeader.remove();

  const sidebar = document.createElement('aside');
  sidebar.className = 'sidebar';
  sidebar.innerHTML = `
    <a class="logo" href="index.html" aria-label="BEST CONCRETE SPACER">BEST <span>CONCRETE</span></a>
    <div class="language-switcher" aria-label="Выбор языка">
      <button type="button" data-lang="ru">RU</button>
      <button type="button" data-lang="uz">UZ</button>
      <button type="button" data-lang="en">EN</button>
    </div>
    <p class="menu-title" data-i18n="menu">ГЛАВНОЕ МЕНЮ</p>
    <nav class="sidebar-nav" aria-label="Основная навигация">
      ${items.map(([href,label,key]) => `<a href="${href}" data-i18n="${key}" class="${activePage===href?'active':''}" ${activePage===href?'aria-current="page"':''}>${label}</a>`).join('')}
    </nav>
    <div class="sidebar-bottom">BEST CONCRETE SPACER<br>© 2026</div>`;

  document.body.insertBefore(sidebar, document.body.firstChild);
  const main = document.querySelector('main');
  if (main) {
    main.classList.add('main');
    if (main.classList.contains('subpage-main')) main.classList.remove('subpage-main');
  }
  document.body.classList.add('has-global-sidebar');
})();

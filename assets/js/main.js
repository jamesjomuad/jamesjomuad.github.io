lucide.createIcons();

  // Mobile menu
  var menuBtn = document.getElementById('menuBtn');
  var mobileMenu = document.getElementById('mobileMenu');
  menuBtn.addEventListener('click', function () {
    var open = mobileMenu.classList.toggle('hidden') === false;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mobileMenu.addEventListener('click', function (e) {
    if (e.target.closest('a')) {
      mobileMenu.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Experience tabs (event delegation, state lives in data-active)
  var xp = document.getElementById('xp');
  xp.addEventListener('click', function (e) {
    var tab = e.target.closest('[data-tab]');
    if (tab) { xp.setAttribute('data-active', tab.getAttribute('data-tab')); }
  });

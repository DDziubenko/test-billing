(function () {
  'use strict';

  var tabButtons = document.querySelectorAll('.tabs__btn');
  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      tabButtons.forEach(function (b) { b.classList.remove('tabs__btn--active'); });
      btn.classList.add('tabs__btn--active');
    });
  });

  var sidebarButtons = document.querySelectorAll('.sidebar__btn');
  sidebarButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      sidebarButtons.forEach(function (b) { b.classList.remove('sidebar__btn--active'); });
      btn.classList.add('sidebar__btn--active');
      document.body.classList.remove('menu-open');
    });
  });

  var menuToggle = document.querySelector('.js-menu-toggle');
  var sidebarClose = document.querySelector('.js-sidebar-close');
  var overlay = document.querySelector('.sidebar-overlay');
  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      document.body.classList.toggle('menu-open');
    });
  }
  if (sidebarClose) {
    sidebarClose.addEventListener('click', function () {
      document.body.classList.remove('menu-open');
    });
  }
  if (overlay) {
    overlay.addEventListener('click', function () {
      document.body.classList.remove('menu-open');
    });
  }
})();

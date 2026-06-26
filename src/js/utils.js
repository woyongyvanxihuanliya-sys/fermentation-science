/**
 * utils.js — 工具函数
 * 进度条、回到顶部按钮、导航栏滚动、汉堡菜单、视频懒加载
 */

export function initProgressBar() {
  var bar = document.getElementById('progress-bar');
  if (!bar) return;

  function update() {
    var scrollTop = window.scrollY;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = Math.min(progress, 100) + '%';
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

export function initBackToTop() {
  var btn = document.getElementById('back-to-top');
  if (!btn) return;

  function toggle() {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', toggle, { passive: true });

  btn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

export function initNavbarScroll() {
  var navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}

export function initHamburgerMenu() {
  var hamburger = document.getElementById('hamburger-btn');
  var navLinks = document.getElementById('nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', function() {
    var isOpen = navLinks.classList.contains('open');
    if (isOpen) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    } else {
      navLinks.classList.add('open');
      hamburger.classList.add('active');
    }
  });

  navLinks.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    });
  });
}

export function initVideoLazyLoad() {
  var cover = document.querySelector('.video-cover');
  var video = document.getElementById('ferm-video');
  if (!cover || !video) return;

  cover.addEventListener('click', function() {
    cover.classList.add('hidden');
    video.play().catch(function() {
      cover.classList.remove('hidden');
    });
  });

  video.addEventListener('error', function() {
    cover.classList.remove('hidden');
  });
}

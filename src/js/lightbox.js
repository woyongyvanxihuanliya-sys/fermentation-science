/**
 * lightbox.js — 图片灯箱
 * 点击画廊图片全屏查看，支持左右切换和 ESC 关闭
 * 纯原生 JS，无需额外库
 */
var currentIndex = 0;
var galleryImages = [];
var overlay = null;
var lightboxImg = null;

function collectImages() {
  var cards = document.querySelectorAll('.gallery-card');
  galleryImages = [];

  cards.forEach(function(card) {
    var img = card.querySelector('img');
    if (img && img.src) {
      galleryImages.push({ src: img.src, alt: img.alt || 'AI 生成图片' });
    }
  });
}

function createLightboxDOM() {
  overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', '图片查看器');

  var closeBtn = document.createElement('button');
  closeBtn.className = 'lightbox-close';
  closeBtn.innerHTML = '&times;';
  closeBtn.setAttribute('aria-label', '关闭');
  overlay.appendChild(closeBtn);

  var prevBtn = document.createElement('button');
  prevBtn.className = 'lightbox-prev';
  prevBtn.innerHTML = '&#8249;';
  prevBtn.setAttribute('aria-label', '上一张');
  overlay.appendChild(prevBtn);

  var nextBtn = document.createElement('button');
  nextBtn.className = 'lightbox-next';
  nextBtn.innerHTML = '&#8250;';
  nextBtn.setAttribute('aria-label', '下一张');
  overlay.appendChild(nextBtn);

  lightboxImg = document.createElement('img');
  lightboxImg.alt = '';
  overlay.appendChild(lightboxImg);

  document.body.appendChild(overlay);

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', showPrev);
  nextBtn.addEventListener('click', showNext);
  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) closeLightbox();
  });
}

function openLightbox(index) {
  if (!overlay || !lightboxImg || galleryImages.length === 0) return;
  currentIndex = index;
  var img = galleryImages[currentIndex];
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!overlay) return;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function showPrev() {
  if (galleryImages.length === 0) return;
  currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
  if (lightboxImg) {
    var img = galleryImages[currentIndex];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
  }
}

function showNext() {
  if (galleryImages.length === 0) return;
  currentIndex = (currentIndex + 1) % galleryImages.length;
  if (lightboxImg) {
    var img = galleryImages[currentIndex];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
  }
}

function handleKeyboard(e) {
  if (!overlay || !overlay.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  else if (e.key === 'ArrowLeft') showPrev();
  else if (e.key === 'ArrowRight') showNext();
}

export function initLightbox() {
  collectImages();
  if (galleryImages.length === 0) return;

  createLightboxDOM();

  var cards = document.querySelectorAll('.gallery-card');
  cards.forEach(function(card, index) {
    card.addEventListener('click', function() {
      openLightbox(index);
    });
  });

  document.addEventListener('keydown', handleKeyboard);
}

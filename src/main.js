/**
 * main.js — 发酵探秘 网站入口
 * 导入全局样式、初始化所有交互模块
 */
import './style.css';
import { initTheme } from './js/theme.js';
import { initTyped, initScrollAnimations, initScrollIndicator } from './js/animations.js';
import { initCharts } from './js/charts.js';
import { initTimeline } from './js/timeline.js';
import { initLightbox } from './js/lightbox.js';
import {
  initProgressBar,
  initBackToTop,
  initNavbarScroll,
  initHamburgerMenu,
  initVideoLazyLoad,
} from './js/utils.js';

function bootstrap() {
  initProgressBar();
  initBackToTop();
  initNavbarScroll();
  initHamburgerMenu();
  initTheme();
  initTyped();
  initScrollIndicator();
  initCharts();
  initTimeline();
  initLightbox();
  initVideoLazyLoad();
  markAnimationTargets();
  initScrollAnimations();
}

function markAnimationTargets() {
  document.querySelectorAll('.section-header').forEach(function(el) { el.classList.add('gsap-reveal'); });
  var introText = document.querySelector('.intro-text');
  if (introText) introText.classList.add('gsap-reveal');
  document.querySelectorAll('.icon-card').forEach(function(el) { el.classList.add('gsap-reveal'); });
  document.querySelectorAll('.split-layout').forEach(function(el) { el.classList.add('gsap-reveal'); });
  document.querySelectorAll('.stat-card').forEach(function(el) { el.classList.add('gsap-reveal'); });
  document.querySelectorAll('.reflection-card').forEach(function(el) { el.classList.add('gsap-reveal'); });
  document.querySelectorAll('.safety-card').forEach(function(el) { el.classList.add('gsap-reveal'); });
  document.querySelectorAll('.gallery-card').forEach(function(el) { el.classList.add('gsap-reveal'); });
  var videoArea = document.querySelector('.video-area');
  if (videoArea) videoArea.classList.add('gsap-reveal');
  document.querySelectorAll('.chart-container').forEach(function(el) { el.classList.add('gsap-reveal'); });
  document.querySelectorAll('.table-wrapper').forEach(function(el) {
    el.classList.add('gsap-reveal');
    el.classList.add('gsap-stagger');
  });
  var timeline = document.querySelector('.timeline-wrapper');
  if (timeline) timeline.classList.add('gsap-reveal');
  var cultureNote = document.querySelector('.culture-note');
  if (cultureNote) cultureNote.classList.add('gsap-reveal');
  document.querySelectorAll('.video-meta .meta-item').forEach(function(el) { el.classList.add('gsap-reveal'); });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}

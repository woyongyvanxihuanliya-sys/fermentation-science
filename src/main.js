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
  initProgressBar, initBackToTop, initNavbarScroll,
  initHamburgerMenu, initVideoLazyLoad,
} from './js/utils.js';
// 新增模块
import { initThreeModel } from './js/three-model.js';
import { initParticles } from './js/particles.js';
import { initSimulator } from './js/simulator.js';
import { initQuiz } from './js/quiz.js';
import { initSound } from './js/sound.js';
import { initModal } from './js/modal.js';

function bootstrap() {
  // 基础 UI
  initProgressBar();
  initBackToTop();
  initNavbarScroll();
  initHamburgerMenu();
  initTheme();

  // Hero 动画
  initTyped();
  initScrollIndicator();
  initParticles();

  // 数据可视化
  initCharts();

  // 交互组件
  initTimeline();
  initLightbox();
  initVideoLazyLoad();

  // Three.js 3D 模型
  initThreeModel();

  // 发酵模拟器
  initSimulator();

  // 知识问答
  initQuiz();

  // 数据卡片弹窗
  initModal();

  // 滚动音效
  initSound();

  // GSAP 滚动动画（最后，确保所有 DOM 已标记）
  markAnimationTargets();
  initScrollAnimations();
}

function markAnimationTargets() {
  var selectors = [
    '.section-header', '.icon-card', '.split-layout',
    '.stat-card', '.reflection-card', '.safety-card',
    '.gallery-card', '.chart-container', '.table-wrapper',
    '.video-meta .meta-item', '.simulator-card', '.quiz-card',
    '.three-section',
  ];
  selectors.forEach(function(sel) {
    document.querySelectorAll(sel).forEach(function(el) { el.classList.add('gsap-reveal'); });
  });

  var singleTargets = ['.intro-text', '.timeline-wrapper', '.culture-note', '.video-area'];
  singleTargets.forEach(function(sel) {
    var el = document.querySelector(sel);
    if (el) el.classList.add('gsap-reveal');
  });

  // 表格添加 stagger 类
  document.querySelectorAll('.table-wrapper').forEach(function(el) {
    el.classList.add('gsap-stagger');
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}

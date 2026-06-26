/**
 * animations.js — GSAP 滚动动画 + Typed.js 打字机效果
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Typed from 'typed.js';

gsap.registerPlugin(ScrollTrigger);

export function initScrollAnimations() {
  var reveals = gsap.utils.toArray('.gsap-reveal');

  reveals.forEach(function(el) {
    gsap.fromTo(el,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  // 表格行 stagger 动画
  var tableRows = gsap.utils.toArray('.gsap-stagger tbody tr');
  if (tableRows.length > 0) {
    gsap.fromTo(tableRows,
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: {
          trigger: '.gsap-stagger',
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }

  // 统计卡片数字递增（使用 onEnter 回调，避免 fromTo 立即覆盖文本）
  var statCards = gsap.utils.toArray('.stat-card');
  statCards.forEach(function(card) {
    var numberEl = card.querySelector('.stat-number');
    if (!numberEl) return;

    var originalText = numberEl.textContent || '';
    var numMatch = originalText.match(/[\d.]+/);
    if (!numMatch) return;

    var targetNum = parseFloat(numMatch[0]);
    var suffix = originalText.replace(numMatch[0], '');
    var animated = false;

    ScrollTrigger.create({
      trigger: card,
      start: 'top 85%',
      onEnter: function() {
        if (animated) return;
        animated = true;
        numberEl.textContent = '0' + suffix;
        gsap.to(numberEl, {
          textContent: targetNum,
          duration: 2,
          ease: 'power2.out',
          snap: { textContent: 1 },
          onUpdate: function() {
            var val = Math.round(parseFloat(numberEl.textContent || '0'));
            numberEl.textContent = val + suffix;
          },
        });
      },
    });
  });
}

export function initTyped() {
  var el = document.getElementById('typed-subtitle');
  if (!el) return;

  new Typed('#typed-subtitle', {
    strings: [
      '运用AI技术，可视化微生物的神奇力量',
      '探索酸奶与泡菜的发酵奥秘',
      '从厨房到实验室，发现科学的乐趣',
    ],
    typeSpeed: 60,
    backSpeed: 30,
    backDelay: 2000,
    startDelay: 500,
    loop: true,
    showCursor: true,
    cursorChar: '|',
  });
}

export function initScrollIndicator() {
  var indicator = document.querySelector('.scroll-indicator');
  if (!indicator) return;

  gsap.to(indicator, {
    y: -10,
    duration: 1,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
  });
}

/**
 * timeline.js — 交互式时间线
 * 点击节点切换对应内容面板，GSAP 过渡动画
 */
import gsap from 'gsap';

function switchToPanel(index) {
  var nodes = document.querySelectorAll('.timeline-node');
  var panels = document.querySelectorAll('.timeline-panel');

  nodes.forEach(function(node, i) {
    node.classList.toggle('active', i === index);
  });

  panels.forEach(function(panel, i) {
    if (i === index) {
      panel.classList.add('active');
      gsap.fromTo(panel,
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' }
      );
    } else {
      panel.classList.remove('active');
    }
  });
}

export function initTimeline() {
  var nodes = document.querySelectorAll('.timeline-node');
  if (nodes.length === 0) return;

  // 默认显示第一个
  switchToPanel(0);

  nodes.forEach(function(node, index) {
    node.addEventListener('click', function() {
      switchToPanel(index);
    });
  });
}

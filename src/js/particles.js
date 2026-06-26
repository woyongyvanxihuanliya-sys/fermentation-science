/**
 * particles.js — Canvas 2D 粒子背景
 * Hero 首屏叠加漂浮粒子：80-120个青绿色圆点，近距离连线，鼠标推开
 */
var canvas = null;
var ctx = null;
var particles = [];
var mouse = { x: -1000, y: -1000 };
var animId = null;
var PARTICLE_COUNT = 100;
var CONNECT_DIST = 120;
var REPEL_DIST = 80;
var COLORS = ['rgba(2,128,144,', 'rgba(0,168,150,', 'rgba(2,195,154,'];

function randomFloat(min, max) {
  return Math.random() * (max - min) + min;
}

function createParticle(cw, ch) {
  return {
    x: Math.random() * cw,
    y: Math.random() * ch,
    vx: randomFloat(-0.3, 0.3),
    vy: randomFloat(-0.3, 0.3),
    radius: randomFloat(2, 5),
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    alpha: randomFloat(0.3, 0.6),
  };
}

function resetParticleArray() {
  var cw = canvas.width;
  var ch = canvas.height;
  particles = [];
  for (var i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(createParticle(cw, ch));
  }
}

function drawParticles() {
  if (!ctx) return;
  var cw = canvas.width;
  var ch = canvas.height;
  ctx.clearRect(0, 0, cw, ch);

  // 更新和绘制粒子
  for (var i = 0; i < particles.length; i++) {
    var p = particles[i];

    // 更新位置
    p.x += p.vx;
    p.y += p.vy;

    // 边界反弹
    if (p.x < 0 || p.x > cw) p.vx *= -1;
    if (p.y < 0 || p.y > ch) p.vy *= -1;
    p.x = Math.max(0, Math.min(cw, p.x));
    p.y = Math.max(0, Math.min(ch, p.y));

    // 鼠标排斥
    var dx = p.x - mouse.x;
    var dy = p.y - mouse.y;
    var dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < REPEL_DIST && dist > 0) {
      var force = (REPEL_DIST - dist) / REPEL_DIST;
      p.x += (dx / dist) * force * 3;
      p.y += (dy / dist) * force * 3;
    }

    // 绘制粒子
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = p.color + p.alpha + ')';
    ctx.fill();

    // 粒子间连线
    for (var j = i + 1; j < particles.length; j++) {
      var p2 = particles[j];
      var dx2 = p.x - p2.x;
      var dy2 = p.y - p2.y;
      var dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
      if (dist2 < CONNECT_DIST) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = 'rgba(2,195,154,' + (0.15 * (1 - dist2 / CONNECT_DIST)) + ')';
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function loop() {
  drawParticles();
  animId = requestAnimationFrame(loop);
}

function onResize() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  resetParticleArray();
}

function onMouseMove(e) {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
}

/** 初始化 Canvas 粒子背景 */
export function initParticles() {
  canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  resetParticleArray();
  loop();

  window.addEventListener('resize', onResize);
  window.addEventListener('mousemove', onMouseMove, { passive: true });
}

/** 销毁粒子背景 */
export function disposeParticles() {
  if (animId) cancelAnimationFrame(animId);
  window.removeEventListener('resize', onResize);
  window.removeEventListener('mousemove', onMouseMove);
}

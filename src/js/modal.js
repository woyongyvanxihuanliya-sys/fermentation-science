/**
 * modal.js — 数据卡片弹窗详情
 * 点击4个统计卡片弹出模态框，显示详细内容
 * 1500+：历史时间线 / 220亿：柱状图 / 1/3：SVG地图 / ISO：文字说明
 */
import {
  Chart, BarController, BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend,
} from 'chart.js';

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend);

var overlayEl = null;
var contentEl = null;
var currentChart = null;

/** 创建模态框 DOM */
function ensureModalDOM() {
  if (overlayEl) return;

  overlayEl = document.createElement('div');
  overlayEl.className = 'modal-overlay';
  overlayEl.setAttribute('role', 'dialog');

  var inner = document.createElement('div');
  inner.className = 'modal-inner';

  var closeBtn = document.createElement('button');
  closeBtn.className = 'modal-close';
  closeBtn.innerHTML = '&times;';
  closeBtn.addEventListener('click', closeModal);
  inner.appendChild(closeBtn);

  contentEl = document.createElement('div');
  contentEl.className = 'modal-content';
  inner.appendChild(contentEl);

  overlayEl.appendChild(inner);
  document.body.appendChild(overlayEl);

  overlayEl.addEventListener('click', function(e) {
    if (e.target === overlayEl) closeModal();
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeModal();
  });
}

function openModal(key) {
  ensureModalDOM();
  if (!overlayEl || !contentEl) return;

  // 销毁旧图表
  if (currentChart) { currentChart.destroy(); currentChart = null; }

  var html = '';
  switch (key) {
    case 'history':
      html = renderHistory();
      break;
    case 'industry':
      html = renderIndustry();
      break;
    case 'market':
      html = renderMarket();
      break;
    case 'iso':
      html = renderISO();
      break;
  }
  contentEl.innerHTML = html;
  overlayEl.classList.add('open');
  document.body.style.overflow = 'hidden';

  // 柱状图延迟渲染（等 DOM 就绪）
  if (key === 'industry') {
    setTimeout(renderIndustryChart, 200);
  }
}

function closeModal() {
  if (!overlayEl) return;
  overlayEl.classList.remove('open');
  document.body.style.overflow = '';
  if (currentChart) { currentChart.destroy(); currentChart = null; }
}

/** 1500+ 年历史时间线 */
function renderHistory() {
  return '<h3>📜 中国泡菜千年历史</h3>' +
    '<div class="history-timeline">' +
    '<div class="ht-item"><div class="ht-dot"></div><div class="ht-text"><strong>先秦</strong><br>《诗经》记载"是剥是菹"，最早的泡菜文字记录</div></div>' +
    '<div class="ht-item"><div class="ht-dot"></div><div class="ht-text"><strong>北魏</strong><br>贾思勰《齐民要术》详细记述泡菜制作方法</div></div>' +
    '<div class="ht-item"><div class="ht-dot"></div><div class="ht-text"><strong>唐代</strong><br>泡菜技术随鉴真东渡传入日本，形成"渍物"文化</div></div>' +
    '<div class="ht-item"><div class="ht-dot"></div><div class="ht-text"><strong>宋代</strong><br>东坡泡菜起源，苏东坡赞"百菜唯白菜美"</div></div>' +
    '<div class="ht-item"><div class="ht-dot"></div><div class="ht-text"><strong>现代</strong><br>眉山东坡泡菜入选四川省非物质文化遗产</div></div>' +
    '</div>';
}

/** 220亿 产业数据 */
function renderIndustry() {
  return '<h3>📊 东坡泡菜产业发展</h3>' +
    '<div class="chart-container" style="box-shadow:none;padding:0;"><canvas id="modal-bar-chart"></canvas></div>' +
    '<p style="text-align:center;color:var(--text-muted);margin-top:8px;font-size:0.85rem;">数据来源：眉山市统计局</p>';
}

function renderIndustryChart() {
  var canvas = document.getElementById('modal-bar-chart');
  if (!canvas) return;
  var textColor = getComputedStyle(document.documentElement).getPropertyValue('--text-muted').trim() || '#6B7280';

  currentChart = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: ['2015', '2017', '2019', '2021', '2023', '2025'],
      datasets: [{
        label: '产值（亿元）',
        data: [130, 150, 170, 190, 210, 220],
        backgroundColor: ['#028090', '#028090', '#028090', '#00A896', '#00A896', '#02C39A'],
        borderRadius: 8,
      }],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: textColor } },
        y: {
          beginAtZero: false, min: 100,
          ticks: { color: textColor, callback: function(v) { return v + '亿'; } },
        },
      },
    },
  });
}

/** 1/3 中国地图高亮四川 */
function renderMarket() {
  return '<h3>🗺️ 东坡泡菜市场份额</h3>' +
    '<p style="text-align:center;color:var(--text-muted);margin-bottom:16px;">四川眉山东坡泡菜占全国市场份额 <strong style="color:var(--primary);">1/3</strong></p>' +
    '<svg viewBox="0 0 600 500" style="width:100%;max-height:350px;">' +
    // 简化中国地图轮廓 + 四川高亮
    '<rect x="50" y="30" width="500" height="440" rx="10" fill="var(--gray-100)" stroke="var(--border-color)" stroke-width="2"/>' +
    '<text x="300" y="260" text-anchor="middle" fill="var(--accent)" font-size="28" font-weight="bold">四川</text>' +
    '<text x="300" y="295" text-anchor="middle" fill="var(--text-muted)" font-size="14">眉山·东坡区</text>' +
    '<circle cx="300" cy="210" r="60" fill="var(--accent-light)" stroke="var(--accent)" stroke-width="2" stroke-dasharray="8,4"/>' +
    '<text x="300" y="195" text-anchor="middle" fill="var(--primary)" font-size="20" font-weight="bold">33%</text>' +
    '<text x="300" y="215" text-anchor="middle" fill="var(--text-muted)" font-size="12">全国市场份额</text>' +
    '</svg>';
}

/** ISO 国际标准 */
function renderISO() {
  return '<h3>🏅 主导ISO国际标准</h3>' +
    '<div style="line-height:1.8;color:var(--text-muted);">' +
    '<p>2020年，由中国主导制定的泡菜国际标准 <strong>ISO 24220:2020</strong> 正式发布。</p>' +
    '<p style="margin-top:12px;">这是中国在传统发酵食品领域首个主导制定的ISO国际标准，标准规定了泡菜的术语定义、分类、技术要求、检验方法等核心内容。</p>' +
    '<p style="margin-top:12px;">四川眉山东坡区泡菜研究院牵头标准起草工作，联合中国食品发酵工业研究院等多家单位，历时5年完成。</p>' +
    '<p style="margin-top:12px;">该标准的发布，标志着中国泡菜产业从"跟跑"到"领跑"的转变，为东坡泡菜走向世界提供了"通行证"。</p>' +
    '</div>';
}

/** 初始化数据卡片点击事件 */
export function initModal() {
  var cardMap = {
    'stat-history': 'history',
    'stat-industry': 'industry',
    'stat-market': 'market',
    'stat-iso': 'iso',
  };

  Object.keys(cardMap).forEach(function(cardId) {
    var card = document.getElementById(cardId);
    if (!card) return;
    var key = cardMap[cardId];
    card.style.cursor = 'pointer';
    card.addEventListener('click', function() { openModal(key); });
  });
}

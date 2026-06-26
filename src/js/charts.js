/**
 * charts.js — Chart.js 数据可视化
 * 乳酸含量折线图 + 酸奶vs泡菜雷达图
 */
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  RadarController,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

Chart.register(
  LineController, LineElement, PointElement, LinearScale, CategoryScale,
  RadarController, RadialLinearScale, Title, Tooltip, Legend, Filler
);

function getCSSVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#E5E7EB';
}

export function initLacticAcidChart() {
  var canvas = document.getElementById('lactic-acid-chart');
  if (!canvas) return;

  var primaryColor = '#028090';
  var accentColor = '#02C39A';
  var gridColor = getCSSVar('--border-color');

  new Chart(canvas, {
    type: 'line',
    data: {
      labels: ['1', '3', '5', '7', '9', '12', '15'],
      datasets: [{
        label: '乳酸含量 (%)',
        data: [0.05, 0.2, 0.45, 0.65, 0.7, 0.72, 0.7],
        borderColor: primaryColor,
        backgroundColor: 'rgba(2, 128, 144, 0.1)',
        borderWidth: 3,
        pointBackgroundColor: accentColor,
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 9,
        tension: 0.4,
        fill: true,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function(ctx) { return '乳酸含量: ' + ctx.parsed.y + '%'; },
          },
        },
      },
      scales: {
        x: {
          title: { display: true, text: '发酵天数', color: '#6B7280' },
          grid: { color: gridColor },
        },
        y: {
          title: { display: true, text: '乳酸含量 (%)', color: '#6B7280' },
          min: 0, max: 0.9,
          ticks: {
            callback: function(value) { return (Number(value) * 100).toFixed(0) + '%'; },
          },
          grid: { color: gridColor },
        },
      },
    },
  });
}

export function initRadarChart() {
  var canvas = document.getElementById('radar-chart');
  if (!canvas) return;

  var style = getComputedStyle(document.documentElement);
  var gridColor = style.getPropertyValue('--border-color').trim() || '#E5E7EB';
  var textColor = style.getPropertyValue('--text-muted').trim() || '#6B7280';

  new Chart(canvas, {
    type: 'radar',
    data: {
      labels: ['发酵速度', '风味复杂度', '营养价值', '制作难度', '保存期限'],
      datasets: [
        {
          label: '酸奶',
          data: [85, 65, 80, 60, 45],
          borderColor: '#3B82F6',
          backgroundColor: 'rgba(59, 130, 246, 0.15)',
          borderWidth: 2,
          pointBackgroundColor: '#3B82F6',
        },
        {
          label: '泡菜',
          data: [45, 88, 70, 75, 90],
          borderColor: '#02C39A',
          backgroundColor: 'rgba(2, 195, 154, 0.15)',
          borderWidth: 2,
          pointBackgroundColor: '#02C39A',
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: textColor, padding: 20, usePointStyle: true },
        },
      },
      scales: {
        r: {
          min: 0, max: 100,
          ticks: { display: false, stepSize: 20 },
          grid: { color: gridColor },
          angleLines: { color: gridColor },
          pointLabels: { color: textColor, font: { size: 12 } },
        },
      },
    },
  });
}

export function initCharts() {
  requestAnimationFrame(function() {
    initLacticAcidChart();
    initRadarChart();
  });
}

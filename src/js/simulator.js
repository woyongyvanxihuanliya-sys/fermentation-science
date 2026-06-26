/**
 * simulator.js — 发酵模拟器
 * 温度滑块 + 时间滑块 → 实时计算乳酸含量、pH、风味状态
 * SVG 泡菜坛子颜色随参数变化
 */
var state = { temp: 22, days: 5 };

function calcLactic(temp, days) {
  return Math.min(days * (temp / 40) * 0.08, 1.5);
}

function calcPH(temp, days) {
  return Math.max(6.5 - days * (temp / 40) * 0.15, 3.0);
}

function calcFlavor(temp, days) {
  var lactic = calcLactic(temp, days);
  if (lactic < 0.2) return '太生';
  if (lactic < 0.65) return '最佳';
  return '过酸';
}

function updateDisplay() {
  var t = state.temp;
  var d = state.days;
  var lactic = calcLactic(t, d);
  var ph = calcPH(t, d);
  var flavor = calcFlavor(t, d);

  // 更新文本
  var lacticEl = document.getElementById('sim-lactic');
  if (lacticEl) lacticEl.textContent = (lactic * 100).toFixed(1) + '%';
  var phEl = document.getElementById('sim-ph');
  if (phEl) phEl.textContent = ph.toFixed(2);
  var flavorEl = document.getElementById('sim-flavor');
  if (flavorEl) {
    flavorEl.textContent = flavor;
    flavorEl.className = 'flavor-value flavor-' + flavor;
  }

  // SVG 坛子颜色：浅绿→深绿→暗红
  var jarColor;
  if (flavor === '太生') {
    jarColor = '#90EE90'; // 浅绿
  } else if (flavor === '最佳') {
    jarColor = '#02C39A'; // 青绿
  } else {
    jarColor = '#8B4513'; // 暗红棕
  }

  var jarBody = document.getElementById('sim-jar-body');
  if (jarBody) jarBody.setAttribute('fill', jarColor);

  // 更新滑块值
  var tempVal = document.getElementById('sim-temp-val');
  if (tempVal) tempVal.textContent = t + '℃';
  var daysVal = document.getElementById('sim-days-val');
  if (daysVal) daysVal.textContent = '第' + d + '天';
}

function onTempInput(e) {
  state.temp = parseInt(e.target.value, 10);
  updateDisplay();
}

function onDaysInput(e) {
  state.days = parseInt(e.target.value, 10);
  updateDisplay();
}

/** 初始化发酵模拟器 */
export function initSimulator() {
  var tempSlider = document.getElementById('sim-temp');
  var daysSlider = document.getElementById('sim-days');
  if (!tempSlider || !daysSlider) return;

  state.temp = parseInt(tempSlider.value, 10) || 22;
  state.days = parseInt(daysSlider.value, 10) || 5;

  tempSlider.addEventListener('input', onTempInput);
  daysSlider.addEventListener('input', onDaysInput);

  updateDisplay();
}

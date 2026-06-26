/**
 * sound.js — 滚动音效
 * Web Audio API：滚动到新 section 播放轻微提示音
 * C大调音阶依次上升，音量 0.05，默认关闭
 */
var audioCtx = null;
var isEnabled = false;
var currentSectionIndex = -1;

// C大调音阶频率 (C4 ~ C6)
var NOTES = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25,
  587.33, 659.25, 698.46, 783.99, 880.00, 987.77, 1046.5];

function playNote(freq) {
  if (!audioCtx || !isEnabled) return;
  try {
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(audioCtx.currentTime);
    osc.stop(audioCtx.currentTime + 0.15);
  } catch (e) {
    // 静默失败
  }
}

function onScroll() {
  if (!isEnabled) return;
  var sections = document.querySelectorAll('.section');
  var newIndex = -1;

  sections.forEach(function(sec, i) {
    var rect = sec.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.5 && rect.bottom > 0) {
      newIndex = i;
    }
  });

  if (newIndex !== currentSectionIndex && newIndex >= 0) {
    currentSectionIndex = newIndex;
    var noteIndex = Math.min(newIndex, NOTES.length - 1);
    playNote(NOTES[noteIndex]);
  }
}

function updateToggleBtn() {
  var btn = document.getElementById('sound-toggle');
  if (btn) {
    btn.textContent = isEnabled ? '🔊' : '🔇';
    btn.title = isEnabled ? '关闭音效' : '开启音效';
  }
}

function toggleSound() {
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      return;
    }
  }
  isEnabled = !isEnabled;
  updateToggleBtn();
}

/** 询问用户是否启用音效 */
function askUser() {
  // 已设置过则跳过
  if (localStorage.getItem('ferm-sound-asked')) return;

  var allow = confirm('是否开启页面滚动音效？（可在导航栏随时切换）');
  localStorage.setItem('ferm-sound-asked', '1');
  if (allow) {
    if (!audioCtx) {
      try {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        return;
      }
    }
    isEnabled = true;
  }
  updateToggleBtn();
}

/** 初始化滚动音效 */
export function initSound() {
  var btn = document.getElementById('sound-toggle');
  if (btn) {
    btn.addEventListener('click', toggleSound);
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // 首次访问询问
  setTimeout(askUser, 1000);
}

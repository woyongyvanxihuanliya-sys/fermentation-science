/**
 * theme.js — 深色/浅色主题切换
 * 切换 body 上的 .dark 类，偏好保存到 localStorage
 */
var STORAGE_KEY = 'ferm-theme-preference';

function systemPrefersDark() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function getStoredTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    return null;
  }
}

function storeTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch (e) {
    // 静默失败
  }
}

function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  updateToggleIcon(dark);
}

function updateToggleIcon(isDark) {
  var toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.textContent = isDark ? '☀️' : '🌙';
  }
}

function toggleTheme() {
  var isDark = document.body.classList.contains('dark');
  var newDark = !isDark;
  applyTheme(newDark);
  storeTheme(newDark ? 'dark' : 'light');
}

export function initTheme() {
  var stored = getStoredTheme();
  var dark;

  if (stored === 'dark') {
    dark = true;
  } else if (stored === 'light') {
    dark = false;
  } else {
    dark = systemPrefersDark();
  }

  applyTheme(dark);

  var btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.addEventListener('click', toggleTheme);
  }

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
    if (!getStoredTheme()) {
      applyTheme(e.matches);
    }
  });
}

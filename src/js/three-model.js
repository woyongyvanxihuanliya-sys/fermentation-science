/**
 * three-model.js — Three.js 3D 乳酸杆菌模型
 * 简化细菌模型（球形球菌 + 杆状杆菌），可拖拽旋转、滚轮缩放
 * 标签切换"保加利亚乳杆菌"/"嗜热链球菌"
 */
import * as THREE from 'three';

var container = null;
var scene = null;
var camera = null;
var renderer = null;
var bacteriaGroup = null;
var animationId = null;
var isDragging = false;
var previousMouse = { x: 0, y: 0 };
var rotationSpeed = { x: 0.003, y: 0.005 };

/** 创建球菌（球形） */
function createCoccus(color) {
  var geo = new THREE.SphereGeometry(0.8, 32, 32);
  var mat = new THREE.MeshPhongMaterial({
    color: color,
    shininess: 60,
    specular: 0x444444,
  });
  var mesh = new THREE.Mesh(geo, mat);
  // 链状排列
  var group = new THREE.Group();
  for (var i = 0; i < 4; i++) {
    var c = mesh.clone();
    c.position.set(i * 1.2 - 1.8, 0, 0);
    c.scale.set(0.9 + Math.random() * 0.2, 0.9 + Math.random() * 0.2, 0.9 + Math.random() * 0.2);
    group.add(c);
  }
  return group;
}

/** 创建杆菌（杆状） */
function createBacillus(color) {
  var geo = new THREE.CapsuleGeometry(0.3, 1.5, 8, 16);
  var mat = new THREE.MeshPhongMaterial({
    color: color,
    shininess: 50,
    specular: 0x333333,
  });
  var mesh = new THREE.Mesh(geo, mat);
  var group = new THREE.Group();
  for (var i = 0; i < 3; i++) {
    var b = mesh.clone();
    b.position.set(i * 1.5 - 1.5, (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.4);
    b.rotation.z = (Math.random() - 0.5) * 0.5;
    group.add(b);
  }
  return group;
}

/** 创建背景环境 */
function createEnvironment() {
  // 环境光
  scene.add(new THREE.AmbientLight(0x404060, 1.2));
  // 主方向光
  var light1 = new THREE.DirectionalLight(0xffffff, 1.5);
  light1.position.set(5, 8, 5);
  scene.add(light1);
  // 补光
  var light2 = new THREE.DirectionalLight(0x02c39a, 0.8);
  light2.position.set(-3, -1, -2);
  scene.add(light2);
  // 半透明液体环境
  var liquidGeo = new THREE.SphereGeometry(3.5, 32, 32);
  var liquidMat = new THREE.MeshPhongMaterial({
    color: 0xe6f9f5,
    transparent: true,
    opacity: 0.12,
    wireframe: false,
  });
  var liquid = new THREE.Mesh(liquidGeo, liquidMat);
  scene.add(liquid);
}

/** 切换到指定细菌类型 */
function switchModel(type) {
  if (!bacteriaGroup || !scene) return;
  // 清除旧模型
  while (bacteriaGroup.children.length > 0) {
    bacteriaGroup.remove(bacteriaGroup.children[0]);
  }
  // 添加新模型
  var model;
  if (type === 'coccus') {
    model = createCoccus(0xf472b6);
  } else {
    model = createBacillus(0x60a5fa);
  }
  bacteriaGroup.add(model);

  // 更新标签样式
  document.querySelectorAll('.bacteria-toggle .toggle-btn').forEach(function(btn) {
    btn.classList.remove('active');
  });
  var activeBtn = document.querySelector('.bacteria-toggle .toggle-btn[data-type="' + type + '"]');
  if (activeBtn) activeBtn.classList.add('active');
}

/** 鼠标事件 */
function onMouseDown(e) {
  isDragging = true;
  previousMouse.x = e.clientX;
  previousMouse.y = e.clientY;
}
function onMouseMove(e) {
  if (!isDragging || !bacteriaGroup) return;
  var dx = e.clientX - previousMouse.x;
  var dy = e.clientY - previousMouse.y;
  bacteriaGroup.rotation.y += dx * 0.005;
  bacteriaGroup.rotation.x += dy * 0.005;
  previousMouse.x = e.clientX;
  previousMouse.y = e.clientY;
}
function onMouseUp() { isDragging = false; }
function onWheel(e) {
  if (!bacteriaGroup) return;
  e.preventDefault();
  var scale = bacteriaGroup.scale.x + (e.deltaY > 0 ? -0.05 : 0.05);
  scale = Math.max(0.5, Math.min(2.5, scale));
  bacteriaGroup.scale.set(scale, scale, scale);
}

/** 动画循环 */
function animate() {
  animationId = requestAnimationFrame(animate);
  if (bacteriaGroup && !isDragging) {
    bacteriaGroup.rotation.y += rotationSpeed.y;
    bacteriaGroup.rotation.x += rotationSpeed.x;
  }
  renderer.render(scene, camera);
}

/** 响应式调整 */
function onResize() {
  if (!container || !camera || !renderer) return;
  var w = container.clientWidth;
  var h = container.clientHeight;
  camera.aspect = w / Math.max(h, 1);
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}

/** 初始化 Three.js 场景 */
export function initThreeModel() {
  container = document.getElementById('three-container');
  if (!container) return;

  // 场景
  scene = new THREE.Scene();

  // 相机
  var w = container.clientWidth || 400;
  var h = container.clientHeight || 400;
  camera = new THREE.PerspectiveCamera(45, w / Math.max(h, 1), 0.1, 20);
  camera.position.set(4, 2, 6);
  camera.lookAt(0, 0, 0);

  // 渲染器
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  // 环境
  createEnvironment();

  // 细菌组
  bacteriaGroup = new THREE.Group();
  scene.add(bacteriaGroup);

  // 默认球菌
  switchModel('coccus');

  // 事件
  renderer.domElement.addEventListener('mousedown', onMouseDown);
  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('mouseup', onMouseUp);
  renderer.domElement.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('resize', onResize);

  // 动画
  animate();

  // 绑定标签切换
  document.querySelectorAll('.bacteria-toggle .toggle-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var type = this.getAttribute('data-type');
      if (type) switchModel(type);
    });
  });
}

/** 销毁 Three.js 场景 */
export function disposeThreeModel() {
  if (animationId) cancelAnimationFrame(animationId);
  if (renderer) {
    renderer.dispose();
    if (container && renderer.domElement) {
      container.removeChild(renderer.domElement);
    }
  }
  window.removeEventListener('mousemove', onMouseMove);
  window.removeEventListener('mouseup', onMouseUp);
  window.removeEventListener('resize', onResize);
}

/* hero3d.js — Medical Holographic Core */

(function () {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  // ─── SETUP ───────────────────────────────────
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 4;

  // ─── LIGHTS ───────────────────────────────────
  const ambient = new THREE.AmbientLight(0x0a1628, 1.5);
  scene.add(ambient);

  const coreLight = new THREE.PointLight(0x0a84ff, 4, 8);
  coreLight.position.set(0, 0, 2);
  scene.add(coreLight);

  const cyanLight = new THREE.PointLight(0x00d4e8, 2, 10);
  cyanLight.position.set(3, 2, 1);
  scene.add(cyanLight);

  const rimLight = new THREE.PointLight(0x002266, 1.5, 12);
  rimLight.position.set(-3, -2, -2);
  scene.add(rimLight);

  // ─── CORE SPHERE ───────────────────────────────────
  const coreGeo = new THREE.IcosahedronGeometry(0.72, 4);
  const coreMat = new THREE.MeshPhongMaterial({
    color: 0x030d1e,
    emissive: 0x020810,
    specular: 0x0a84ff,
    shininess: 80,
    transparent: true,
    opacity: 0.92,
    wireframe: false,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  scene.add(coreMesh);

  // ─── WIREFRAME SHELL ───────────────────────────────────
  const wireGeo = new THREE.IcosahedronGeometry(0.76, 2);
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x0a84ff,
    wireframe: true,
    transparent: true,
    opacity: 0.15,
  });
  const wireMesh = new THREE.Mesh(wireGeo, wireMat);
  scene.add(wireMesh);

  // ─── OUTER RING SYSTEM ───────────────────────────────────
  function createRing(radius, tubeRadius, color, opacity) {
    const geo = new THREE.TorusGeometry(radius, tubeRadius, 6, 80);
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
    });
    return new THREE.Mesh(geo, mat);
  }

  const ring1 = createRing(1.15, 0.006, 0x00d4e8, 0.6);
  ring1.rotation.x = Math.PI / 2.2;
  scene.add(ring1);

  const ring2 = createRing(1.32, 0.004, 0x0a84ff, 0.35);
  ring2.rotation.x = Math.PI / 4;
  ring2.rotation.z = Math.PI / 6;
  scene.add(ring2);

  const ring3 = createRing(1.5, 0.003, 0x00d4e8, 0.18);
  ring3.rotation.x = -Math.PI / 3;
  ring3.rotation.y = Math.PI / 5;
  scene.add(ring3);

  // ─── FLOATING DATA POINTS ───────────────────────────────────
  const pointsGeo = new THREE.BufferGeometry();
  const pointCount = 120;
  const positions = new Float32Array(pointCount * 3);
  const sphereRadius = 1.9;

  for (let i = 0; i < pointCount; i++) {
    const phi = Math.acos(-1 + (2 * i) / pointCount);
    const theta = Math.sqrt(pointCount * Math.PI) * phi;
    positions[i * 3] = sphereRadius * Math.cos(theta) * Math.sin(phi);
    positions[i * 3 + 1] = sphereRadius * Math.sin(theta) * Math.sin(phi);
    positions[i * 3 + 2] = sphereRadius * Math.cos(phi);
  }

  pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const pointsMat = new THREE.PointsMaterial({
    color: 0x00d4e8,
    size: 0.018,
    transparent: true,
    opacity: 0.45,
    sizeAttenuation: true,
  });

  const points = new THREE.Points(pointsGeo, pointsMat);
  scene.add(points);

  // ─── PULSING INNER GLOW ───────────────────────────────────
  const glowGeo = new THREE.SphereGeometry(0.68, 32, 32);
  const glowMat = new THREE.MeshBasicMaterial({
    color: 0x0a84ff,
    transparent: true,
    opacity: 0.06,
  });
  const glow = new THREE.Mesh(glowGeo, glowMat);
  scene.add(glow);

  // ─── MOUSE INTERACTION ───────────────────────────────────
  let targetRotX = 0, targetRotY = 0;
  let currentRotX = 0, currentRotY = 0;

  document.addEventListener('mousemove', (e) => {
    targetRotY = ((e.clientX / window.innerWidth) - 0.5) * 0.6;
    targetRotX = ((e.clientY / window.innerHeight) - 0.5) * -0.4;
  }, { passive: true });

  // ─── RESIZE ───────────────────────────────────
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ─── ANIMATE ───────────────────────────────────
  let time = 0;

  function animate() {
    requestAnimationFrame(animate);
    time += 0.008;

    // Smooth mouse follow
    currentRotX += (targetRotX - currentRotX) * 0.04;
    currentRotY += (targetRotY - currentRotY) * 0.04;

    // Core rotation
    coreMesh.rotation.y = time * 0.12 + currentRotY;
    coreMesh.rotation.x = Math.sin(time * 0.07) * 0.08 + currentRotX;

    // Wire rotation (counter)
    wireMesh.rotation.y = -time * 0.08 + currentRotY * 0.7;
    wireMesh.rotation.x = currentRotX * 0.5;

    // Rings orbit
    ring1.rotation.z = time * 0.2;
    ring2.rotation.y = time * 0.15;
    ring3.rotation.x = -time * 0.1;

    // Points drift
    points.rotation.y = time * 0.04;
    points.rotation.x = Math.sin(time * 0.05) * 0.05;

    // Gentle float
    const floatY = Math.sin(time * 0.6) * 0.05;
    coreMesh.position.y = floatY;
    wireMesh.position.y = floatY;
    ring1.position.y = floatY * 0.8;
    glow.position.y = floatY;

    // Pulse glow
    const pulse = Math.sin(time * 1.2) * 0.5 + 0.5;
    glowMat.opacity = 0.04 + pulse * 0.05;
    glowGeo.scale = 1 + pulse * 0.02;

    // Light drift
    coreLight.intensity = 3.5 + Math.sin(time * 0.8) * 0.5;

    renderer.render(scene, camera);
  }

  animate();
})();

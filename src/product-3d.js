import * as THREE from 'three';

const PI = Math.PI;
const rad = (value) => value * PI / 180;
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smooth = (a, b, value) => {
  const t = clamp((value - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => a + (b - a) * t;

function track(keys, p) {
  const n = keys.length;
  const delta = [];
  const tangent = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i += 1) delta[i] = (keys[i + 1][1] - keys[i][1]) / (keys[i + 1][0] - keys[i][0]);
  tangent[0] = delta[0];
  tangent[n - 1] = delta[n - 2];
  for (let i = 1; i < n - 1; i += 1) tangent[i] = delta[i - 1] * delta[i] <= 0 ? 0 : (delta[i - 1] + delta[i]) / 2;
  for (let i = 0; i < n - 1; i += 1) {
    if (delta[i] === 0) { tangent[i] = 0; tangent[i + 1] = 0; continue; }
    const a = tangent[i] / delta[i];
    const b = tangent[i + 1] / delta[i];
    const length = a * a + b * b;
    if (length > 9) { const scale = 3 / Math.sqrt(length); tangent[i] = scale * a * delta[i]; tangent[i + 1] = scale * b * delta[i]; }
  }
  if (p <= keys[0][0]) return keys[0][1];
  if (p >= keys[n - 1][0]) return keys[n - 1][1];
  let i = 0;
  while (p > keys[i + 1][0]) i += 1;
  const [from, start] = keys[i];
  const [to, end] = keys[i + 1];
  const span = to - from;
  const t = (p - from) / span;
  const t2 = t * t;
  const t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * start + (t3 - 2 * t2 + t) * span * tangent[i]
    + (-2 * t3 + 3 * t2) * end + (t3 - t2) * span * tangent[i + 1];
}

const cubicOut = t => 1 - (1 - clamp(t)) ** 3;

function makeLabelTexture(image) {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  ctx.moveTo(384, 22);
  ctx.bezierCurveTo(655, 16, 730, 108, 694, 365);
  ctx.bezierCurveTo(660, 573, 515, 716, 384, 752);
  ctx.bezierCurveTo(253, 716, 108, 573, 74, 365);
  ctx.bezierCurveTo(38, 108, 113, 16, 384, 22);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = '#47102e';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (image) {
    const scale = Math.max(canvas.width / image.width, canvas.height / image.height);
    const width = image.width * scale;
    const height = image.height * scale;
    ctx.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
  } else {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f4efe6';
    ctx.font = '700 110px Georgia, serif';
    ctx.fillText('Açaí', 384, 340);
    ctx.fillStyle = '#f2c94c';
    ctx.font = '700 76px sans-serif';
    ctx.fillText('IMPÉRIO', 384, 435);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function makePulpTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(100, 76, 8, 128, 128, 144);
  gradient.addColorStop(0, '#8a5793');
  gradient.addColorStop(0.42, '#61266e');
  gradient.addColorStop(1, '#35103a');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 34; i += 1) {
    const x = (i * 83) % 256;
    const y = (i * 137) % 256;
    ctx.fillStyle = `rgba(244,239,230,${0.025 + (i % 4) * 0.012})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 8 + (i % 5) * 3, 2 + (i % 3), (i % 7) * 0.4, 0, PI * 2);
    ctx.fill();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeBackLabelTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 768;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 768, 768);
  ctx.beginPath();
  ctx.moveTo(384, 22);
  ctx.bezierCurveTo(655, 16, 730, 108, 694, 365);
  ctx.bezierCurveTo(660, 573, 515, 716, 384, 752);
  ctx.bezierCurveTo(253, 716, 108, 573, 74, 365);
  ctx.bezierCurveTo(38, 108, 113, 16, 384, 22);
  ctx.closePath();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#47102e';
  ctx.fillRect(0, 0, 768, 768);
  ctx.strokeStyle = '#f2c94c';
  ctx.lineWidth = 5;
  for (const y of [245, 272, 299, 469, 496, 523]) {
    ctx.beginPath();
    ctx.moveTo(188, y);
    ctx.lineTo(580, y);
    ctx.stroke();
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f4efe6';
  ctx.font = '700 54px Georgia, serif';
  ctx.fillText('AÇAÍ IMPÉRIO', 384, 405);
  ctx.fillStyle = '#b8d935';
  ctx.font = '500 30px sans-serif';
  ctx.fillText('AÇAÍ', 384, 449);
  ctx.restore();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function makeLabelGeometry(centerAngle = 0, reverse = false) {
  const columns = 40;
  const rows = 36;
  const vertices = [];
  const uvs = [];
  const indices = [];
  for (let row = 0; row <= rows; row += 1) {
    const v = row / rows;
    const y = mix(-0.39, 0.37, v);
    const bodyY = y + 0.58;
    const radius = 0.493 + Math.max(0, bodyY - 0.065) * 0.148 + 0.013;
    for (let column = 0; column <= columns; column += 1) {
      const u = column / columns;
      const angle = centerAngle + mix(-0.58, 0.58, u);
      vertices.push(radius * Math.sin(angle), y, radius * Math.cos(angle));
      uvs.push(reverse ? 1 - u : u, v);
      if (row < rows && column < columns) {
        const a = row * (columns + 1) + column;
        const b = a + columns + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function makeCup() {
  const group = new THREE.Group();
  const shellMaterial = new THREE.MeshPhysicalMaterial({
    color: '#57205e', roughness: 0.25, metalness: 0.12, clearcoat: 0.8, clearcoatRoughness: 0.19,
  });
  const profile = [
    [0.524, 0.035], [0.539, 0.032], [0.539, 0.065], [0.631, 1.045],
    [0.635, 1.085], [0.596, 1.085], [0.579, 1.035], [0.452, 0.17], [0.416, 0.145], [0, 0.145],
  ].map(([radius, y]) => new THREE.Vector2(radius, y));
  const shell = new THREE.Mesh(new THREE.LatheGeometry(profile, 96), shellMaterial);
  shell.position.y = -0.58;
  shell.castShadow = true;
  shell.receiveShadow = true;
  group.add(shell);

  const lip = new THREE.Mesh(
    new THREE.TorusGeometry(0.617, 0.035, 16, 96),
    new THREE.MeshPhysicalMaterial({ color: '#9a6fa2', roughness: 0.2, metalness: 0.2, clearcoat: 1 }),
  );
  lip.rotation.x = PI / 2;
  lip.position.y = 0.49;
  lip.castShadow = true;
  group.add(lip);

  const innerRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.566, 0.016, 12, 96),
    new THREE.MeshStandardMaterial({ color: '#250a2c', roughness: 0.55, side: THREE.DoubleSide }),
  );
  innerRim.rotation.x = PI / 2;
  innerRim.position.y = 0.475;
  group.add(innerRim);

  const pulp = new THREE.Mesh(
    new THREE.CircleGeometry(0.555, 96),
    new THREE.MeshPhysicalMaterial({ map: makePulpTexture(), roughness: 0.24, metalness: 0.02, clearcoat: 0.6 }),
  );
  pulp.rotation.x = -PI / 2;
  pulp.position.y = 0.465;
  group.add(pulp);

  const bottomRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.462, 0.022, 12, 96),
    new THREE.MeshStandardMaterial({ color: '#210925', roughness: 0.3, metalness: 0.18 }),
  );
  bottomRing.rotation.x = PI / 2;
  bottomRing.position.y = -0.535;
  group.add(bottomRing);

  const logoImage = new Image();
  logoImage.src = '/assets/brand/acai-imperio-logo.webp';
  const labelMaterial = new THREE.MeshStandardMaterial({
    map: makeLabelTexture(null), roughness: 0.55, metalness: 0.02, side: THREE.DoubleSide, transparent: true, alphaTest: 0.015, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -1,
  });
  const label = new THREE.Mesh(makeLabelGeometry(), labelMaterial);
  label.castShadow = false;
  group.add(label);
  const backLabel = new THREE.Mesh(
    makeLabelGeometry(PI, true),
    new THREE.MeshStandardMaterial({ map: makeBackLabelTexture(), roughness: 0.58, side: THREE.DoubleSide, transparent: true, alphaTest: 0.015, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 }),
  );
  group.add(backLabel);
  const applyLogo = () => {
    labelMaterial.map.dispose();
    labelMaterial.map = makeLabelTexture(logoImage);
    labelMaterial.needsUpdate = true;
  };
  logoImage.onload = applyLogo;
  if (logoImage.complete && logoImage.naturalWidth) applyLogo();

  const lidHinge = new THREE.Group();
  lidHinge.position.set(0, 0.53, 0);
  group.add(lidHinge);
  const lid = new THREE.Group();
  lidHinge.add(lid);

  const lidSkirt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.709, 0.709, 0.14, 96, 1, false),
    new THREE.MeshPhysicalMaterial({ color: '#38103f', roughness: 0.24, metalness: 0.2, clearcoat: 0.75 }),
  );
  lidSkirt.castShadow = true;
  lid.add(lidSkirt);
  const lidTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.665, 0.665, 0.045, 96),
    new THREE.MeshPhysicalMaterial({ color: '#683571', roughness: 0.28, metalness: 0.18, clearcoat: 0.8 }),
  );
  lidTop.position.y = 0.087;
  lid.add(lidTop);
  const lidRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.675, 0.018, 12, 96),
    new THREE.MeshStandardMaterial({ color: '#b68cbe', roughness: 0.22, metalness: 0.2 }),
  );
  lidRim.position.y = 0.075;
  lidRim.rotation.x = PI / 2;
  lid.add(lidRim);
  const tab = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.035, 0.08),
    new THREE.MeshStandardMaterial({ color: '#b58b45', roughness: 0.3, metalness: 0.5 }),
  );
  tab.position.set(0, -0.04, 0.672);
  lid.add(tab);

  return { group, lidHinge, lid, shellMaterial };
}

function makeBowl() {
  const bowl = new THREE.Group();
  const shape = [
    [0, -0.18], [0.26, -0.17], [0.37, -0.105], [0.43, 0.02],
    [0.435, 0.085], [0.408, 0.105], [0.379, 0.07], [0.34, -0.035], [0, -0.055],
  ].map(([radius, y]) => new THREE.Vector2(radius, y));
  const body = new THREE.Mesh(
    new THREE.LatheGeometry(shape, 80),
    new THREE.MeshPhysicalMaterial({ color: '#4c1a53', roughness: 0.28, metalness: 0.2, clearcoat: 0.8 }),
  );
  body.castShadow = true;
  body.receiveShadow = true;
  bowl.add(body);
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(0.418, 0.025, 12, 80),
    new THREE.MeshPhysicalMaterial({ color: '#b188b8', roughness: 0.2, metalness: 0.22, clearcoat: 0.8 }),
  );
  rim.rotation.x = PI / 2;
  rim.position.y = 0.075;
  bowl.add(rim);
  const filling = new THREE.Mesh(
    new THREE.CircleGeometry(0.375, 80),
    new THREE.MeshPhysicalMaterial({ map: makePulpTexture(), roughness: 0.2, clearcoat: 0.72 }),
  );
  filling.rotation.x = -PI / 2;
  filling.position.y = 0.084;
  bowl.add(filling);
  bowl.visible = false;
  return bowl;
}

export async function createAcaiProduct(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(20, 1, 0.1, 50);
  camera.position.set(0, 0, 17);
  camera.lookAt(0, 0, 0);
  scene.add(new THREE.HemisphereLight('#f5e7ff', '#18051d', 2.05));
  const key = new THREE.DirectionalLight('#fff0d5', 4.0);
  key.position.set(-3.4, 4.5, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -3;
  key.shadow.camera.right = 3;
  key.shadow.camera.top = 3;
  key.shadow.camera.bottom = -3;
  key.shadow.bias = -0.0003;
  scene.add(key);
  const violetRim = new THREE.DirectionalLight('#a35cac', 2.2);
  violetRim.position.set(3, 1.8, -3);
  scene.add(violetRim);
  const fill = new THREE.DirectionalLight('#f2c94c', 0.75);
  fill.position.set(2, 1, 4);
  scene.add(fill);

  const isMobile = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches;
  const rig = new THREE.Group();
  scene.add(rig);
  const pot = new THREE.Group();
  rig.add(pot);
  const model = makeCup();
  pot.add(model.group);
  const bowl = makeBowl();
  scene.add(bowl);

  const streamMaterial = new THREE.MeshPhysicalMaterial({
    color: '#702b7c', roughness: 0.19, metalness: 0.04, clearcoat: 0.92,
    transparent: true, opacity: 0, depthWrite: false,
  });
  const stream = new THREE.Mesh(new THREE.BufferGeometry(), streamMaterial);
  stream.visible = false;
  scene.add(stream);

  const normalizeProgress = (p) => clamp(Number.isFinite(p) ? p : 0);
  const update = (progress) => {
    const p = normalizeProgress(progress);
    const mobile = isMobile;
    const spin = track([[0, -15], [0.17, -15], [0.41, 345], [0.50, 360], [1, 360]], p);
    const flip = track([[0, 9], [0.17, 9], [0.40, 34], [0.45, 70], [0.525, 270], [0.55, 270], [0.605, 450], [0.64, 450], [0.70, 426], [0.78, 382], [1, 380]], p);
    const tilt = track([[0, 0], [0.44, 0], [0.49, -9], [0.555, 7], [0.61, 0], [0.665, 0], [0.785, 106], [1, 108]], p);
    const desktopHeight = track([[0, 0.49], [0.15, 0.49], [0.25, 0.60], [0.33, 0.57], [0.42, 0.50], [0.50, 0.48], [0.665, 0.45], [0.77, 0.46], [1, 0.46]], p);
    const portraitHeight = track([[0, 0.29], [0.15, 0.29], [0.25, 0.31], [0.42, 0.29], [0.50, 0.24], [0.665, 0.24], [0.77, 0.26], [1, 0.26]], p);
    const desktopY = track([[0, -0.13], [0.15, -0.13], [0.25, -0.02], [0.42, -0.02], [0.50, -0.05], [0.665, -0.05], [0.77, 0.12], [1, 0.12]], p);
    const portraitY = track([[0, 0.03], [0.15, 0.03], [0.25, 0.48], [0.42, 0.48], [0.50, 0.21], [0.665, 0.21], [0.77, -0.42], [1, -0.42]], p);
    const horizontal = track([[0, 0], [0.15, 0], [0.25, 0.45], [0.42, 0.45], [0.50, 0], [0.665, 0], [0.77, 0.40], [1, 0.40]], p);
    const fov = camera.fov * Math.PI / 360;
    const halfHeight = camera.position.z * Math.tan(fov);
    const halfWidth = halfHeight * camera.aspect;
    const portraitBlend = 1 - smooth(0.70, 0.95, camera.aspect);
    const narrowBlend = 1 - clamp((camera.aspect - 0.95) / 0.40);
    const opening = narrowBlend * (1 - smooth(0.15, 0.25, p));
    const pourFit = narrowBlend * smooth(0.665, 0.77, p);
    const h = mix(desktopHeight * (1 - 0.12 * narrowBlend - 0.15 * opening - 0.05 * pourFit), portraitHeight, portraitBlend);
    const scale = Math.min((h * 2 * halfHeight) / 1.38, (0.92 * 2 * halfWidth) / 1.6);
    const xMax = Math.max(0, halfWidth - scale * 1.6 * 0.52);
    const screenX = clamp((horizontal + 0.10 * pourFit) * halfWidth * (1 - portraitBlend), -xMax, xMax);
    const screenY = mix(desktopY + 0.06 * opening, portraitY, portraitBlend) * halfHeight;
    rig.position.set(screenX, screenY, 0);
    rig.scale.setScalar(scale);
    pot.rotation.order = 'ZXY';
    pot.rotation.set(rad(flip), rad(spin), rad(tilt), 'ZXY');

    const lidQ = clamp((p - 0.595) / (0.69 - 0.595));
    const anticipation = smooth(0, 0.25, lidQ);
    const flight = clamp((lidQ - 0.25) / 0.75);
    const flightEase = cubicOut(flight);
    const tremble = Math.sin(lidQ * 70) * 0.035 * anticipation * (1 - flight);
    const offset = new THREE.Vector3(1.6 * flight, 2.3 * flight + 1.4 * flight * flight, 0.9 * flight)
      .applyQuaternion(pot.quaternion.clone().invert());
    model.lidHinge.position.set(offset.x, 0.53 + 0.035 * anticipation + 0.45 * flightEase + offset.y, offset.z);
    model.lid.rotation.set(tremble + 1.9 * flightEase, 3.2 * flightEase, tremble * 0.6 - 0.9 * flightEase);
    model.lid.visible = lidQ < 1;

    const pour = p > 0.755 ? 1 : 0;
    bowl.visible = p >= 0.755;
    const bowlX = mobile ? -0.10 : 0.38;
    bowl.position.set(bowlX, mobile ? -1.00 : -0.79, 0.08);
    bowl.scale.setScalar(mix(0.01, 1, smooth(0.70, 0.80, p)));
    streamMaterial.opacity = pour * (1 - smooth(0.985, 1, p));

    if (p >= 0.755 && streamMaterial.opacity > 0.01) {
      const down = new THREE.Vector3(0, -1, 0).applyQuaternion(pot.quaternion.clone().invert());
      down.y = 0;
      if (down.lengthSq() < 0.01) down.set(-1, 0, 0);
      down.normalize();
      const sourceLocal = new THREE.Vector3(down.x * 0.60, 0.505, down.z * 0.60);
      const start = pot.localToWorld(sourceLocal);
      const end = new THREE.Vector3(bowlX, mobile ? -0.90 : -0.68, 0.12);
      const pourProgress = clamp((p - 0.755) / (0.985 - 0.755));
      const fall = clamp((pourProgress - 0.07) / 0.38);
      end.lerp(start, 1 - Math.max(0.03, fall ** 1.8));
      const control = start.clone().lerp(end, 0.56);
      control.y += 0.08;
      const curve = new THREE.QuadraticBezierCurve3(start, control, end);
      const previousGeometry = stream.geometry;
      stream.geometry = new THREE.TubeGeometry(curve, 32, mobile ? 0.04 : 0.05, 12, false);
      previousGeometry.dispose();
      stream.visible = true;
    } else {
      stream.visible = false;
    }
    renderer.render(scene, camera);
  };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    update(canvas._progress || 0);
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();
  return {
    progress(value) { canvas._progress = normalizeProgress(value); update(canvas._progress); },
    destroy() {
      resizeObserver.disconnect();
      scene.traverse((object) => {
        object.geometry?.dispose();
        if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
        else object.material?.dispose();
      });
      renderer.dispose();
    },
  };
}

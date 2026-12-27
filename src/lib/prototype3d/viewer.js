import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import modelUrl from "./WellsMiniFarm.glb?url";

// Use the supplied Blender-exported model and its authored Explode animation.
export async function mountViewer({ canvas, stage, journey, onProgress = () => {}, inline = false }) {
  const gltf = await new GLTFLoader().loadAsync(modelUrl);
  const clip = gltf.animations.find((a) => a.name === "Explode");
  if (!clip) throw new Error("제품 구조 분해 애니메이션을 찾지 못했습니다.");
  const controller = new AbortController();
  const listen = (target, event, fn) =>
    target.addEventListener(event, fn, { signal: controller.signal });
  let stopped = false,
    raf = 0;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
  } catch (e) {
    throw new Error("WebGL을 지원하는 브라우저에서 3D 화면을 열어 주세요.", {
      cause: e,
    });
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(33, 1, 0.1, 100);
  camera.position.set(0, 1.1, 15);
  camera.lookAt(0, 0, 0);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x71838b, 2.3));
  const key = new THREE.DirectionalLight(0xffffff, 3.8);
  key.position.set(-5, 8, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -10;
  key.shadow.camera.right = 10;
  key.shadow.camera.top = 10;
  key.shadow.camera.bottom = -10;
  key.shadow.normalBias = 0.04;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xd2e9ff, 2);
  fill.position.set(6, 3, -5);
  scene.add(fill);
  const root = new THREE.Group();
  root.rotation.set(0.08, -0.55, 0);
  scene.add(root);
  const model = gltf.scene;
  // The front photo is a separate plane over an already-transparent glass pane.
  // Hide only that plane, preserving the glass, door frame and all other parts.
  const photoCard = model.getObjectByName("photocard");
  if (photoCard) photoCard.visible = false;
  canvas.dataset.photoCardTransparent = String(Boolean(photoCard && !photoCard.visible));
  const ledMaterials = new Map();
  model.traverse((object) => {
    if (!object.isMesh) return;
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    for (const material of materials) {
      if (material.name === "warmled" && !ledMaterials.has(material)) {
        ledMaterials.set(material, { color: material.color.clone(), intensity: material.emissiveIntensity });
      }
    }
    object.castShadow = materials.some((m) => !m.transparent);
    object.receiveShadow = true;
  });
  const mixer = new THREE.AnimationMixer(model);
  const action = mixer.clipAction(clip);
  action.setLoop(THREE.LoopOnce, 1);
  action.clampWhenFinished = true;
  action.play();
  action.paused = true;
  const pose = (progress) => {
    action.time = THREE.MathUtils.clamp(progress, 0, 1) * clip.duration;
    mixer.update(0);
    model.updateMatrixWorld(true);
  };
  // Fit the model without changing its authored proportions or part transforms.
  pose(0);
  const rawBounds = new THREE.Box3().setFromObject(model, true);
  const center = rawBounds.getCenter(new THREE.Vector3());
  const size = rawBounds.getSize(new THREE.Vector3());
  const scale = 4.3 / Math.max(size.x, size.y, size.z);
  model.scale.setScalar(scale);
  model.position.copy(center).multiplyScalar(-scale);
  model.updateMatrixWorld(true);
  const assembledBounds = new THREE.Box3().setFromObject(model, true);
  pose(1);
  const explodedBounds = new THREE.Box3().setFromObject(model, true);
  pose(0);
  root.add(model);
  const cameraBounds = new THREE.Box3();
  const point = new THREE.Vector3();
  const cameraTilt = .10;
  const viewRotation = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), cameraTilt);
  const defaultZoom = inline ? 9 : 15;
  const minZoom = inline ? 6 : 10;
  const maxZoom = inline ? 15 : 24;
  // Fit both the assembled and exploded positions, including rotated views.
  function positionCamera(progress) {
    const curve = progress * progress * (3 - 2 * progress);
    cameraBounds.min.copy(assembledBounds.min).lerp(explodedBounds.min, curve);
    cameraBounds.max.copy(assembledBounds.max).lerp(explodedBounds.max, curve);
    const tangent = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    let distance = 0;
    for (const x of [cameraBounds.min.x, cameraBounds.max.x])
      for (const y of [cameraBounds.min.y, cameraBounds.max.y])
        for (const z of [cameraBounds.min.z, cameraBounds.max.z]) {
          point.set(x, y, z).applyQuaternion(root.quaternion).applyQuaternion(viewRotation);
          distance = Math.max(distance, point.z + Math.abs(point.x) * 1.10 / (tangent * Math.max(camera.aspect, .1)), point.z + Math.abs(point.y) * 1.12 / tangent);
        }
    distance = Math.max(distance, 3) * zoom / defaultZoom;
    camera.position.set(0, Math.sin(cameraTilt) * distance, Math.cos(cameraTilt) * distance);
    camera.lookAt(0, 0, 0);
  }
  canvas.dataset.model = "WellsMiniFarm.glb";
  const topPart = model.getObjectByName("top001") || model.getObjectByName("top.001");
  // Four authored LED strips sit in the moving top cover. Illuminate the
  // matching interior from the cover itself as the reader scrolls into view.
  const growLights = [-1.1, 0, 1.1].map((x) => {
    const light = new THREE.PointLight(0xffdc85, 0, 4, 2);
    light.position.set(x, 2.68, .08);
    (topPart || model).add(light);
    return light;
  });
  // The inside wall panels pick up a gentle yellow tint from the LEDs.
  // Clone just these three inner-facing materials; the casing stays white.
  const innerSurfaces = [];
  const innerPanelNames = new Set(["b001", "b002", "b003"]);
  model.traverse((object) => {
    if (!object.isMesh || !innerPanelNames.has(object.name.replace(/[._-]/g, ""))) return;
    const clone = (material) => {
      if (!material?.isMeshStandardMaterial) return material;
      const copy = material.clone();
      innerSurfaces.push({ material: copy, color: copy.color.clone() });
      return copy;
    };
    object.material = Array.isArray(object.material) ? object.material.map(clone) : clone(object.material);
  });
  const ledOffColor = new THREE.Color(0xf4eee0);
  const surfaceWarm = new THREE.Color(0xffdd91);
  const neutral = new THREE.Color(0xffffff);
  const surfaceTint = new THREE.Color();
  let lightAmount = inline ? 0 : 1;
  let targetLightAmount = lightAmount;
  function updateGrowLight(power) {
    for (const [material, original] of ledMaterials) {
      material.color.copy(ledOffColor).lerp(original.color, power);
      material.emissiveIntensity = .015 + (original.intensity * 2.1 - .015) * power;
    }
    for (const light of growLights) light.intensity = 13.5 * power;
    surfaceTint.copy(neutral).lerp(surfaceWarm, .30 * power);
    for (const { material, color } of innerSurfaces) {
      material.color.copy(color).multiply(surfaceTint);
      material.emissive.copy(surfaceWarm);
      material.emissiveIntensity = .18 * power;
    }
    canvas.dataset.growLight = power.toFixed(3);
    canvas.dataset.warmPanelCount = String(innerSurfaces.length);
  }
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.ShadowMaterial({ opacity: 0.12 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = Math.min(assembledBounds.min.y, explodedBounds.min.y) - .12;
  floor.receiveShadow = true;
  scene.add(floor);
  let amount = 0,
    targetAmount = 0,
    zoom = defaultZoom,
    drag = false,
    lastX = 0,
    lastY = 0,
    angleX = 0.08,
    angleY = -0.55;
  // Keep the supplied model driven by the host page's scroll rather than an iframe.
  function updateScroll() {
    const rect = journey.getBoundingClientRect();
    // Inline: open while scrolling down across the middle of the viewport,
    // stay open below that point, and close when scrolling back up.
    // The full viewer keeps its existing manual slider behavior.
    const centerRatio = (rect.top + rect.height / 2) / Math.max(1, innerHeight);
    targetAmount = inline
      ? 1 - THREE.MathUtils.smoothstep(centerRatio, .48, .67)
      : THREE.MathUtils.clamp(-rect.top / Math.max(1, rect.height - innerHeight), 0, 1);
    targetLightAmount = inline ? 1 - THREE.MathUtils.smoothstep(centerRatio, .66, .88) : 1;
    onProgress(targetAmount);
  }
  listen(window, "scroll", updateScroll);
  if(!inline)listen(journey,"wheel",e=>{targetAmount=THREE.MathUtils.clamp(targetAmount+e.deltaY/900,0,1);onProgress(targetAmount)});
  listen(window, "resize", updateScroll);
  updateScroll();
  if (inline) { amount = targetAmount; lightAmount = targetLightAmount; }
  updateGrowLight(lightAmount);
  listen(canvas, "pointerdown", (e) => {
    drag = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    canvas.classList.add("dragging");
  });
  listen(canvas, "pointermove", (e) => {
    if (!drag) return;
    angleY += (e.clientX - lastX) * 0.008;
    angleX = Math.max(
      -0.6,
      Math.min(0.65, angleX + (e.clientY - lastY) * 0.004),
    );
    lastX = e.clientX;
    lastY = e.clientY;
    root.rotation.set(angleX, angleY, 0);
  });
  function release() {
    drag = false;
    canvas.classList.remove("dragging");
  }
  listen(canvas, "pointerup", release);
  listen(canvas, "pointercancel", release);
  listen(canvas, "keydown", (e) => {
    if (
      [
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "+",
        "-",
        "=",
      ].includes(e.key)
    ) {
      e.preventDefault();
      if (e.key === "ArrowLeft") angleY -= 0.15;
      if (e.key === "ArrowRight") angleY += 0.15;
      if (e.key === "ArrowUp") angleX -= 0.1;
      if (e.key === "ArrowDown") angleX += 0.1;
      if (e.key === "+" || e.key === "=") zoom = Math.max(minZoom, zoom - 1);
      if (e.key === "-") zoom = Math.min(maxZoom, zoom + 1);
      angleX = THREE.MathUtils.clamp(angleX, -0.6, 0.65);
      root.rotation.set(angleX, angleY, 0);
      resize();
    }
  });
  function resize() {
    const w = stage.clientWidth,
      h = stage.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    positionCamera(amount);
    camera.updateProjectionMatrix();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);
  resize();
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  let last = performance.now();
  function frame(now) {
    if (stopped) return;
    raf = requestAnimationFrame(frame);
    const rect = stage.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > innerHeight) {
      last = now;
      return;
    }
    const dt = Math.min(inline ? 0.12 : 0.06, (now - last) / 1000);
    last = now;
    amount = motionPreference.matches
      ? targetAmount
      : amount + (targetAmount - amount) * (1 - Math.exp(-dt * (inline ? 9 : 7)));
    if (Math.abs(targetAmount - amount) < (inline ? 0.008 : 0.0001)) amount = targetAmount;
    lightAmount = motionPreference.matches
      ? targetLightAmount
      : lightAmount + (targetLightAmount-lightAmount) * (1-Math.exp(-dt*6));
    if(Math.abs(lightAmount-targetLightAmount)<.008)lightAmount=targetLightAmount;
    updateGrowLight(lightAmount);
    pose(amount);
    positionCamera(amount);
    renderer.render(scene, camera);
    canvas.dataset.progress = amount.toFixed(3);
    canvas.dataset.animationTime = action.time.toFixed(3);
    if (topPart) canvas.dataset.topOffset = topPart.position.y.toFixed(3);
    canvas.dataset.zoom = String(zoom);
    canvas.dataset.rotation = `${angleX.toFixed(3)},${angleY.toFixed(3)}`;
    canvas.dataset.ready = "true";
  }
  raf = requestAnimationFrame(frame);
  return {
    setProgress(value) {
      targetAmount = THREE.MathUtils.clamp(value, 0, 1);
      onProgress(targetAmount);
    },
    zoomBy(direction) {
      zoom = THREE.MathUtils.clamp(zoom + direction, minZoom, maxZoom);
      resize();
      return zoom;
    },
    setView(view) {
      angleX = 0.08;
      angleY =
        { front: 0, back: Math.PI, side: -Math.PI / 2, all: -0.55 }[view] ??
        -0.55;
      root.rotation.set(angleX, angleY, 0);
    },
    reset() {
      targetAmount = 0;
      angleX = 0.08;
      angleY = -0.55;
      zoom = defaultZoom;
      root.rotation.set(angleX, angleY, 0);
      onProgress(0);
      resize();
    },
    dispose() {
      stopped = true;
      cancelAnimationFrame(raf);
      controller.abort();
      resizeObserver.disconnect();
      mixer.stopAllAction();
      mixer.uncacheRoot(model);
      const geometries = new Set(),
        materials = new Set(), textures = new Set();
      scene.traverse((o) => {
        if (o.geometry) geometries.add(o.geometry);
        if (o.material)
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) =>
            materials.add(m),
          );
      });
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => {
        for (const value of Object.values(m)) if (value?.isTexture) textures.add(value);
        m.dispose();
      });
      textures.forEach((texture) => texture.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}

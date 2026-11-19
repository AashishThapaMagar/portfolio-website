// The fighter who walks the page: Ananta from Who Won?, in three.js, on a
// fixed transparent canvas. Each section that wants him carries a
// data-fighter key ({x, y, s, yaw, clip}: x across and y the height of his
// feet, in viewport units -1..1); he
// glides to the key of whichever section is under the middle of the screen,
// throwing a blow whenever he arrives somewhere new.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

type Key = { x: number; y: number; s: number; yaw: number; clip: string };
const HIDDEN: Key = { x: 0, y: -0.9, s: 0, yaw: 0, clip: "idle" };
const ARRIVALS = ["kick", "uppercut", "kick_spin", "hook", "cross"];
const PHONE = 760;

export type FighterStage = {
  play: (clip: string) => void;
  dispose: () => void;
};

export function startFighter(canvas: HTMLCanvasElement, url: string, onProgress: (p: number) => void): Promise<FighterStage> {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < PHONE ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, 0.1, 100);
  camera.position.set(0, 0, 10);
  scene.add(new THREE.HemisphereLight(0xfff1dc, 0x2a2440, 1.6));
  const key = new THREE.DirectionalLight(0xffd9a0, 3.2);
  key.position.set(3, 5, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x8fb4ff, 2.6);
  rim.position.set(-5, 3, -4);
  scene.add(rim);

  // flight: where on the page; turn: which way he faces.
  const flight = new THREE.Group();
  const turn = new THREE.Group();
  flight.add(turn);
  scene.add(flight);

  // A soft pool of shadow under his feet.
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = shadowCanvas.height = 128;
  const sc = shadowCanvas.getContext("2d")!;
  const grad = sc.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(0,0,0,0.55)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  sc.fillStyle = grad;
  sc.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.75, 0.75),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  flight.add(shadow);

  let mixer: THREE.AnimationMixer | null = null;
  const actions = new Map<string, THREE.AnimationAction>();
  let base: THREE.AnimationAction | null = null;
  let baseName = "idle";
  let busyUntil = 0;
  const clock = new THREE.Clock();

  function play(clip: string) {
    const action = actions.get(clip);
    if (!action || !mixer) return;
    const once = !["idle", "block"].includes(clip);
    if (!once) {
      if (base === action) return;
      action.reset().fadeIn(0.3).play();
      base?.fadeOut(0.3);
      base = action;
      baseName = clip;
      return;
    }
    // A one-shot: play it over the stance, then settle back.
    action.reset();
    action.setLoop(THREE.LoopOnce, 1);
    action.clampWhenFinished = clip === "victory" || clip === "taunt";
    action.fadeIn(0.12).play();
    base?.fadeOut(0.12);
    busyUntil = clock.elapsedTime + action.getClip().duration;
    const settle = () => {
      mixer?.removeEventListener("finished", onDone);
      if (clip === "victory" || clip === "taunt") return;
      const back = actions.get(baseName)!;
      back.reset().fadeIn(0.25).play();
      action.fadeOut(0.25);
      base = back;
    };
    const onDone = (e: { action: THREE.AnimationAction }) => {
      if (e.action === action) settle();
    };
    mixer.addEventListener("finished", onDone);
  }

  // Which key the page asks for now.
  function wanted(): { key: Key; el: Element | null } {
    const middle = innerHeight * 0.5;
    for (const el of document.querySelectorAll<HTMLElement>("[data-fighter]")) {
      const r = el.getBoundingClientRect();
      if (r.top <= middle && r.bottom >= middle) {
        const k = JSON.parse(el.dataset.fighter!) as Partial<Key> & { phone?: Partial<Key> };
        const merged = { ...HIDDEN, ...k, ...(innerWidth < PHONE ? k.phone : {}) } as Key;
        return { key: merged, el };
      }
    }
    return { key: HIDDEN, el: null };
  }

  const cur = { x: 0, y: -0.9, s: 0, yaw: 0 };
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  let lastEl: Element | null = null;
  let arrival = 0;
  let frame = 0;
  let disposed = false;
  let model: THREE.Object3D | null = null;

  const onPointer = (e: PointerEvent) => {
    mouse.x = (e.clientX / innerWidth) * 2 - 1;
    mouse.y = -((e.clientY / innerHeight) * 2 - 1);
  };
  const onResize = () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight, false);
  };
  addEventListener("pointermove", onPointer, { passive: true });
  addEventListener("resize", onResize);
  onResize();

  function loop() {
    if (disposed) return;
    frame = requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    if (!model || !mixer) return;
    const { key: target, el } = wanted();
    if (el !== lastEl) {
      // Somewhere new: a blow on the way in, then that section's stance.
      if (el && lastEl && cur.s > 0.2 && !reduced) play(ARRIVALS[arrival++ % ARRIVALS.length]);
      lastEl = el;
      if (el && !["idle", "block"].includes(target.clip)) {
        const clip = target.clip;
        setTimeout(() => {
          if (lastEl === el) play(clip);
        }, 700);
      } else if (t > busyUntil) {
        play(target.clip);
      }
    }
    const k = 1 - Math.exp(-dt * (reduced ? 20 : 3.4));
    cur.x += (target.x - cur.x) * k;
    cur.y += (target.y - cur.y) * k;
    cur.s += (target.s - cur.s) * k;
    cur.yaw += (target.yaw - cur.yaw) * (1 - Math.exp(-dt * 2.8));
    mouse.sx += (mouse.x - mouse.sx) * (1 - Math.exp(-dt * 2));
    mouse.sy += (mouse.y - mouse.sy) * (1 - Math.exp(-dt * 2));
    const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    const halfW = halfH * camera.aspect;
    const height = halfH * 2 * 0.62 * cur.s;
    flight.visible = cur.s > 0.01;
    flight.scale.setScalar(Math.max(height, 0.0001));
    flight.position.set(cur.x * halfW, cur.y * halfH, 0);
    turn.rotation.y = THREE.MathUtils.degToRad(cur.yaw + mouse.sx * 14);
    turn.rotation.x = THREE.MathUtils.degToRad(-mouse.sy * 3);
    mixer.update(reduced ? 0 : dt);
    renderer.render(scene, camera);
  }
  loop();

  return new Promise((resolve, reject) => {
    new GLTFLoader().load(
      url,
      (gltf) => {
        model = gltf.scene;
        model.traverse((o) => {
          const mesh = o as THREE.Mesh;
          if (mesh.isMesh) mesh.frustumCulled = false;
        });
        // One unit tall, feet on the floor, centred.
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        model.scale.setScalar(1 / size.y);
        box.setFromObject(model);
        const centre = box.getCenter(new THREE.Vector3());
        model.position.set(-centre.x, -box.min.y, -centre.z);
        turn.add(model);
        mixer = new THREE.AnimationMixer(model);
        for (const clip of gltf.animations) actions.set(clip.name, mixer.clipAction(clip));
        play("idle");
        onProgress(1);
        resolve({
          play,
          dispose: () => {
            disposed = true;
            cancelAnimationFrame(frame);
            removeEventListener("pointermove", onPointer);
            removeEventListener("resize", onResize);
            renderer.dispose();
          },
        });
      },
      (e) => {
        if (e.total) onProgress(e.loaded / e.total);
      },
      reject,
    );
  });
}

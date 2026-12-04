import { useEffect, useRef, useState } from "react";
import { desktopMotion } from "@/lib/motion";
import { openBooking } from "@/lib/popups";

const IDLE = "Why are you just standing there looking? Scroll down, don't be shy.";
const BACK = "Oh, you're back again.";
const TOUCH = "OII, DON'T TOUCH ME.";

/**
 * The NyxGen guy: a low-poly 3D character (public/models/nyx-guy.glb, built in Blender
 * from the character sheet and textured with it) standing in the hero. His head follows
 * the cursor; hovering him makes him flinch and offer a call. He talks when you idle at
 * the top of the page and when you come back. Desktop with motion only; three.js is
 * fetched when he mounts.
 */
export function Mascot() {
  const box = useRef<HTMLDivElement>(null);
  const [on] = useState(desktopMotion);
  const [line, setLine] = useState<string | null>(null);
  const hide = useRef<ReturnType<typeof setTimeout>>(undefined);
  const said = useRef(line);
  said.current = line;
  const touched = line === TOUCH;

  useEffect(() => {
    const el = box.current;
    if (!on || !el) return;
    let dead = false;
    let stop = () => {};
    const speak = (text: string, ms: number) => {
      if (said.current) return; // never talk over another line
      setLine(text);
      clearTimeout(hide.current);
      hide.current = setTimeout(() => setLine((l) => (l === text ? null : l)), ms);
    };

    // Returning visitors get a greeting; everyone gets nudged after idling at the top.
    let back: ReturnType<typeof setTimeout> | undefined;
    try {
      if (localStorage.getItem("nyx-guy")) back = setTimeout(() => speak(BACK, 4000), 1400);
      localStorage.setItem("nyx-guy", "1");
    } catch {
      /* storage blocked: skip the greeting */
    }
    let idle: ReturnType<typeof setTimeout>;
    const nudge = () => {
      clearTimeout(idle);
      idle = setTimeout(() => {
        if (window.scrollY < 80) speak(IDLE, 5000);
        nudge();
      }, 9000);
    };
    nudge();
    window.addEventListener("scroll", nudge, { passive: true });

    void Promise.all([import("three"), import("three/examples/jsm/loaders/GLTFLoader.js")]).then(([THREE, { GLTFLoader }]) => {
      if (dead) return;
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      el.prepend(renderer.domElement);
      renderer.domElement.className = "absolute inset-0 h-full w-full";
      renderer.domElement.setAttribute("aria-hidden", "true");
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 50);
      camera.position.set(0, 1.0, 5.6);
      camera.lookAt(0, 0.92, 0);
      const resize = () => {
        const { width, height } = el.getBoundingClientRect();
        renderer.setSize(width, height, false);
        camera.aspect = width / Math.max(1, height);
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      let body: import("three").Object3D | null = null;
      let head: import("three").Object3D | null = null;
      new GLTFLoader().load("/models/nyx-guy.glb", (gltf) => {
        if (dead) return;
        body = gltf.scene;
        body.traverse((o) => {
          const mesh = o as import("three").Mesh;
          if (!mesh.isMesh) return;
          const map = (mesh.material as import("three").MeshStandardMaterial).map;
          if (map) map.magFilter = THREE.NearestFilter;
          mesh.material = new THREE.MeshBasicMaterial({ map }); // the sheet already carries the shading
          if (o.name.startsWith("Head")) head = o;
        });
        scene.add(body);
        el.dataset.ready = "1";
      });

      // Cursor: where he looks, and whether it is on him.
      const ray = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      let lookX = 0;
      let lookY = 0;
      let hover = false;
      let flinch = 0;
      const move = (e: PointerEvent) => {
        lookX = (e.clientX / window.innerWidth) * 2 - 1;
        lookY = (e.clientY / window.innerHeight) * 2 - 1;
        const r = el.getBoundingClientRect();
        if (!body || e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return setHover(false);
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ndc, camera);
        setHover(ray.intersectObject(body, true).length > 0);
      };
      const setHover = (h: boolean) => {
        if (h && !hover) {
          flinch = 1;
          clearTimeout(hide.current);
          setLine(TOUCH);
        }
        if (!h && hover) hide.current = setTimeout(() => setLine((l) => (l === TOUCH ? null : l)), 1800);
        hover = h;
        el.style.cursor = h ? "pointer" : "";
      };
      window.addEventListener("pointermove", move, { passive: true });

      let raf = 0;
      let visible = true;
      let yaw = 0;
      let pitch = 0;
      let last = performance.now();
      const frame = () => {
        raf = visible ? requestAnimationFrame(frame) : 0;
        const now = performance.now();
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        const t = now / 1000;
        yaw += (lookX * 0.55 - yaw) * Math.min(1, dt * 6);
        pitch += (lookY * 0.25 - pitch) * Math.min(1, dt * 6);
        flinch = Math.max(0, flinch - dt * 2.2);
        if (body) {
          const jolt = Math.sin(flinch * Math.PI) * flinch;
          body.rotation.y = yaw * 0.35 + Math.sin(t * 0.6) * 0.04;
          body.rotation.x = -jolt * 0.12;
          body.position.set(Math.sin(t * 40) * jolt * 0.03, jolt * 0.08, -jolt * 0.25);
          body.scale.y = 1 + Math.sin(t * 1.8) * 0.006;
        }
        if (head) {
          head.rotation.y = yaw * 0.7;
          head.rotation.x = pitch;
        }
        renderer.render(scene, camera);
      };
      raf = requestAnimationFrame(frame);
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(frame);
      });
      io.observe(el);

      stop = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", move);
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      dead = true;
      clearTimeout(hide.current);
      clearTimeout(back);
      clearTimeout(idle);
      window.removeEventListener("scroll", nudge);
      stop();
    };
  }, [on]);

  if (!on) return null;
  return (
    <div ref={box} className="absolute bottom-[34%] right-[2vw] top-16 z-[1] hidden w-[min(24vw,22rem)] lg:block">
      {line && (
        <div
          role="status"
          className="absolute right-[60%] top-[3%] z-10 w-max max-w-[16rem] rounded-2xl border border-white/15 bg-[#faf7f2] px-4 py-3 text-[0.875rem] font-semibold leading-snug text-[#0b0b0f] shadow-[0_20px_50px_-20px_rgb(0_0_0/0.8)] reel-in"
          onPointerEnter={() => clearTimeout(hide.current)}
          onPointerLeave={() => touched && (hide.current = setTimeout(() => setLine(null), 1200))}
        >
          {line}
          {touched && (
            <button type="button" onClick={openBooking} className="mt-2 block rounded-full bg-[var(--orange)] px-3 py-1.5 text-[0.8125rem] font-bold text-black">
              Book a call ↗
            </button>
          )}
          <span aria-hidden="true" className="absolute -right-1.5 top-5 h-3 w-3 rotate-45 border-r border-t border-white/15 bg-[#faf7f2]" />
        </div>
      )}
    </div>
  );
}

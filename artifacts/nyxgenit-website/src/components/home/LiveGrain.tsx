import { useEffect, useRef } from "react";

const POINTS = 8; // length of the trail behind the pointer

const VERT = `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0, 1); }`;

// The grain drifts like wind over sand. Around the trail it slides outward, thins in the middle and piles up at the rim.
const FRAG = `#version 300 es
precision highp float;
uniform sampler2D grain;
uniform vec2 size;
uniform float time, force;
uniform vec4 reach; // left, top, right, bottom of everything the trail can touch
uniform vec2 trail[${POINTS}];
out vec4 color;
void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  float near = 1e9;
  vec2 away = vec2(0);
  bool touched = force > 0.01 && all(greaterThan(p, reach.xy)) && all(lessThan(p, reach.zw));
  if (touched) for (int i = 1; i < ${POINTS}; i++) {
    vec2 a = trail[i - 1], ab = trail[i] - a;
    float along = clamp(dot(p - a, ab) / max(dot(ab, ab), 1.0), 0.0, 1.0);
    vec2 d = p - a - ab * along;
    float taper = 1.0 - 0.6 * (float(i - 1) + along) / ${POINTS - 1}.0;
    float dist = length(d) / (110.0 * taper);
    if (dist < near) { near = dist; away = d / max(length(d), 1.0); }
  }
  float push = exp(-near * near * 2.0) * force;
  float rim = exp(-pow((near - 1.15) * 3.5, 2.0)) * force;
  vec2 drift = vec2(time * 9.0, time * -5.0) + 16.0 * vec2(sin(p.y / 150.0 + time * 0.6), cos(p.x / 190.0 + time * 0.5));
  vec4 g = texture(grain, (p - away * push * 70.0 - drift) / vec2(textureSize(grain, 0)));
  float strength = 0.45 * (1.0 - push) + 0.5 * rim;
  float dark = (g.a - g.r) * strength, light = g.r * strength;
  color = vec4(vec3(0.54, 0.2, 0.04) * dark + light, dark + light); // burnt-orange and white specks
}`;

/** Draws the parent section's --grain on a canvas so it drifts and parts around the pointer. The still CSS grain stays for reduced motion, Safari or no GPU. */
export function LiveGrain() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    // Safari halves its frame rate redrawing a canvas this tall, so it keeps the still grain too.
    if (!cv || matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.safari !== undefined) return;
    // No GPU: the caveat flag returns null, so the still grain stays instead of a slideshow.
    const gl = cv.getContext("webgl2", { antialias: false, failIfMajorPerformanceCaveat: true });
    if (!gl) return;
    const host = cv.parentElement!;

    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.enable(gl.SCISSOR_TEST);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uSize = uniform("size"), uTime = uniform("time"), uForce = uniform("force"), uTrail = uniform("trail"), uReach = uniform("reach");

    let raf = 0, last = 0, lag = 0, time = 0, force = 0, inside = false, seen = false, ready = false;
    let mx = 0, my = 0; // pointer on screen, so the trail stays under it while the page scrolls
    const trail = new Float32Array(POINTS * 2);

    const tick = (now: number) => {
      if (now - last < 10) { raf = requestAnimationFrame(tick); return; } // 120 and 144 Hz screens: every other frame is plenty
      const gap = Math.min(now - last, 250), dt = Math.min(gap, 50);
      last = now;
      // About 1.5 s net below 25 fps and this device gets the still grain. 30 fps passes: battery savers cap there.
      lag = Math.max(0, lag + (gap > 40 ? gap : -gap));
      if (lag > 1500) return still();
      time += dt / 1000;
      const box = cv.getBoundingClientRect();
      const x = mx - box.left, y = my - box.top;
      if (inside && force < 0.02) for (let i = 0; i < POINTS; i++) trail.set([x, y], i * 2); // start here, no streak from the last visit
      force += ((inside ? 1 : 0) - force) * (1 - Math.exp(-dt / 220));
      // Each point chases the one ahead of it, so the grain closes up slowly behind the pointer.
      const chase = 1 - Math.exp(-dt / 70);
      for (let i = 0; i < POINTS * 2; i++) {
        const goal = i > 1 ? trail[i - 2]! : !inside ? trail[i]! : i ? y : x;
        trail[i] = trail[i]! + (goal - trail[i]!) * chase;
      }
      gl.uniform1f(uTime, time);
      gl.uniform1f(uForce, force);
      gl.uniform2fv(uTrail, trail);
      const xs = trail.filter((_, i) => i % 2 === 0), ys = trail.filter((_, i) => i % 2 === 1);
      gl.uniform4f(uReach, Math.min(...xs) - 260, Math.min(...ys) - 260, Math.max(...xs) + 260, Math.max(...ys) + 260);
      // Draw only what is on screen, plus a margin for scrolling between frames. Canvas rows count from the bottom.
      gl.scissor(0, Math.floor(box.bottom - innerHeight - 200), cv.width, innerHeight + 400);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(tick);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (!seen || !ready) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; inside = true; };
    const leave = () => { inside = false; };
    const still = () => { ready = false; run(); cv.hidden = true; delete host.dataset.liveGrain; };
    const io = new IntersectionObserver(([e]) => { seen = !!e?.isIntersecting; run(); });
    const ro = new ResizeObserver(() => {
      // CSS pixels, not device pixels: the grain tile is drawn at 1x and this keeps the whole-section redraw cheap.
      cv.width = cv.clientWidth;
      cv.height = cv.clientHeight;
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(uSize, cv.width, cv.height);
    });

    const img = new Image();
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      // Nearest keeps the grains crisp while they move; smoothing would blur them between pixels.
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      host.dataset.liveGrain = ""; // index.css drops the still grain
      cv.hidden = false;
      ready = true;
      run();
    };
    img.src = getComputedStyle(document.documentElement).getPropertyValue("--grain").trim().replace(/^url\((["']?)(.*)\1\)$/, "$2");

    io.observe(cv);
    ro.observe(cv);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerdown", move);
    host.addEventListener("pointerleave", leave);
    cv.addEventListener("webglcontextlost", still);
    return () => {
      img.onload = null;
      still();
      io.disconnect();
      ro.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerdown", move);
      host.removeEventListener("pointerleave", leave);
      cv.removeEventListener("webglcontextlost", still);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />;
}

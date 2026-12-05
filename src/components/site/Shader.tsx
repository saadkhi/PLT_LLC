"use client";

import { useEffect, useRef } from "react";

/**
 * One full-bleed WebGL ground with film grain. Each variant draws a different subject, so the
 * page reads as one system with a picture of its own per section:
 *   0  a soft beam of light that leans toward the pointer (hero, page heroes)
 *   1  a field of nodes and links that light up in turn (AI and automation)
 *   2  falling columns of glyph-like cells (web and app development)
 *   3  contour lines over a moving surface (data and analytics)
 *   4  rings spreading from a source (marketing)
 *   5  a low, dim beam (services, footer)
 * The context starts only when the canvas nears the viewport, fades in on its first frame, and
 * stops drawing off screen or while a later panel covers it ([data-covered], set by Motion).
 */
const FRAG = `
precision highp float;
uniform vec2 r;
uniform float t;
uniform vec2 m;
uniform int v;
uniform vec3 c0;
uniform vec3 c1;
uniform vec3 c2;

float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1.0, 0.0)), u.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 5; i++) { s += a * n(p); p *= 2.02; a *= 0.5; }
  return s;
}

float beam(vec2 uv, float k){
  vec2 q = uv;
  q.x += (m.x - 0.5) * 0.35 * k;
  float w = fbm(q * 1.6 + vec2(t * 0.05, -t * 0.04));
  float d = q.x * 0.85 + q.y * 0.55 + sin(q.y * 2.2 + t * 0.25) * 0.18 + (w - 0.5) * 0.7;
  float b = exp(-pow((d - 0.55) * 3.3, 2.0));
  float b2 = exp(-pow((d - 1.3) * 4.4, 2.0)) * 0.45;
  return clamp(b + b2, 0.0, 1.2);
}

void main(){
  vec2 uv = gl_FragCoord.xy / r.xy;
  vec2 a = vec2(uv.x * r.x / r.y, uv.y);
  float L = 0.0;

  if (v == 0) {
    L = beam(uv, 1.0);
  } else if (v == 5) {
    L = beam(uv * vec2(1.0, 0.8) + vec2(0.1, 0.0), 0.4) * 0.55;
  } else if (v == 1) {
    vec2 g = a * 6.0;
    vec2 id = floor(g);
    float glow = 0.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 c = id + vec2(float(x), float(y));
      vec2 p = c + 0.5 + 0.38 * sin(t * 0.4 + 6.2831 * vec2(h(c), h(c + 7.0)));
      float d = length(g - p);
      float pulse = 0.5 + 0.5 * sin(t * 1.3 + h(c) * 30.0);
      glow += 0.016 / (d * d + 0.002) * (0.25 + pulse);
      vec2 c2b = c + vec2(1.0, 0.0);
      vec2 p2 = c2b + 0.5 + 0.38 * sin(t * 0.4 + 6.2831 * vec2(h(c2b), h(c2b + 7.0)));
      vec2 pa = g - p, ba = p2 - p;
      float hh = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
      float ld = length(pa - ba * hh);
      float run = fract(hh - t * 0.35 + h(c) * 3.0);
      glow += smoothstep(0.035, 0.0, ld) * (0.18 + 0.9 * smoothstep(0.9, 1.0, run));
    }
    L = clamp(glow * 0.55, 0.0, 1.3) * (0.7 + 0.6 * beam(uv, 0.3));
  } else if (v == 2) {
    vec2 g = vec2(a.x * 34.0, a.y * 22.0);
    vec2 id = floor(g);
    float speed = 0.6 + h(vec2(id.x, 3.0)) * 1.6;
    float head = fract(-t * speed * 0.12 + h(vec2(id.x, 9.0)));
    float row = fract(uv.y);
    float trail = smoothstep(0.55, 0.0, fract(row - head + 1.0));
    float cell = step(0.35, h(id + floor(t * 2.0 + h(id) * 10.0)));
    vec2 f = fract(g);
    float box = step(0.18, f.x) * step(f.x, 0.82) * step(0.22, f.y) * step(f.y, 0.78);
    L = trail * cell * box * 0.95 + beam(uv, 0.2) * 0.25;
  } else if (v == 3) {
    float s = fbm(a * 2.2 + vec2(t * 0.06, t * 0.03)) + 0.25 * sin(a.x * 3.0 + t * 0.3);
    float k = fract(s * 9.0);
    float line = smoothstep(0.08, 0.0, abs(k - 0.5) - 0.42);
    L = line * (0.35 + 0.9 * smoothstep(0.3, 0.9, s)) + beam(uv, 0.2) * 0.2;
  } else {
    vec2 o = vec2(r.x / r.y * 0.72, 0.42);
    float d = length(a - o);
    float wave = sin(d * 38.0 - t * 2.2);
    float rings = smoothstep(0.55, 1.0, wave) * exp(-d * 1.7);
    float d2 = length(a - vec2(r.x / r.y * 0.2, 0.75));
    rings += smoothstep(0.7, 1.0, sin(d2 * 30.0 - t * 1.6)) * exp(-d2 * 2.6) * 0.6;
    L = rings * 1.4 + beam(uv, 0.2) * 0.2;
  }

  // A fixed, fine grain: it never changes from frame to frame, so the ground moves without shimmer.
  float grain = h(floor(gl_FragCoord.xy));
  L += (grain - 0.5) * 0.05;
  vec3 col = mix(c0, c1, smoothstep(0.0, 0.55, L));
  col = mix(col, c2, smoothstep(0.5, 1.15, L));
  float vig = smoothstep(1.25, 0.25, length(uv - 0.5));
  gl_FragColor = vec4(col * (0.35 + 0.65 * vig), 1.0);
}`;

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}";

function hex(value: string): [number, number, number] {
    const s = value.replace("#", "");
    return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16) / 255) as [number, number, number];
}

export default function Shader({
    variant = 0,
    className = "",
    colors = ["#030405", "#18293a", "#b4c3cf"],
}: {
    variant?: number;
    className?: string;
    colors?: [string, string, string];
}) {
    const ref = useRef<HTMLCanvasElement>(null);
    const [k0, k1, k2] = colors;

    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let gl: WebGLRenderingContext | null = null;
        let raf = 0;
        let visible = false;
        let started = false;
        let uR: WebGLUniformLocation | null = null;
        let uT: WebGLUniformLocation | null = null;
        let uM: WebGLUniformLocation | null = null;
        const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
        const t0 = performance.now() - Math.random() * 20000;

        const size = () => {
            if (!gl) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
            const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
            const hgt = Math.max(1, Math.round(canvas.clientHeight * dpr));
            if (canvas.width !== w || canvas.height !== hgt) {
                canvas.width = w;
                canvas.height = hgt;
                gl.viewport(0, 0, w, hgt);
            }
            gl.uniform2f(uR, w, hgt);
        };

        const draw = () => {
            if (!gl) return;
            mouse.x += (mouse.tx - mouse.x) * 0.04;
            mouse.y += (mouse.ty - mouse.y) * 0.04;
            gl.uniform1f(uT, (performance.now() - t0) / 1000);
            gl.uniform2f(uM, mouse.x, mouse.y);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
        };

        const covered = () => Boolean(canvas.closest("[data-covered]"));
        const loop = () => {
            raf = 0;
            if (!visible) return;
            if (!covered()) draw();
            raf = requestAnimationFrame(loop);
        };

        const start = () => {
            if (started) return;
            started = true;
            gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power", preserveDrawingBuffer: false });
            if (!gl) {
                canvas.dataset.failed = "1";
                return;
            }
            const sh = (type: number, src: string) => {
                const s = gl!.createShader(type)!;
                gl!.shaderSource(s, src);
                gl!.compileShader(s);
                return s;
            };
            const prog = gl.createProgram()!;
            gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
            gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
            gl.linkProgram(prog);
            if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
                canvas.dataset.failed = "1";
                return;
            }
            gl.useProgram(prog);
            const buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
            const loc = gl.getAttribLocation(prog, "p");
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
            uR = gl.getUniformLocation(prog, "r");
            uT = gl.getUniformLocation(prog, "t");
            uM = gl.getUniformLocation(prog, "m");
            gl.uniform1i(gl.getUniformLocation(prog, "v"), variant);
            gl.uniform3fv(gl.getUniformLocation(prog, "c0"), hex(k0));
            gl.uniform3fv(gl.getUniformLocation(prog, "c1"), hex(k1));
            gl.uniform3fv(gl.getUniformLocation(prog, "c2"), hex(k2));
            size();
            draw();
            requestAnimationFrame(() => (canvas.dataset.ready = "1"));
        };

        const io = new IntersectionObserver(
            ([entry]) => {
                visible = entry.isIntersecting;
                if (visible) start();
                if (visible && !still && !raf) raf = requestAnimationFrame(loop);
            },
            { rootMargin: "200px 0px" },
        );
        io.observe(canvas);

        // Resizing clears the canvas, so draw again at once rather than show an empty frame.
        const ro = new ResizeObserver(() => {
            size();
            draw();
        });
        ro.observe(canvas);

        const onMove = (e: PointerEvent) => {
            mouse.tx = e.clientX / window.innerWidth;
            mouse.ty = 1 - e.clientY / window.innerHeight;
        };
        window.addEventListener("pointermove", onMove, { passive: true });

        return () => {
            io.disconnect();
            ro.disconnect();
            window.removeEventListener("pointermove", onMove);
            if (raf) cancelAnimationFrame(raf);
            gl?.getExtension("WEBGL_lose_context")?.loseContext();
        };
    }, [variant, k0, k1, k2]);

    return <canvas ref={ref} className={`shader ${className}`.trim()} aria-hidden="true" />;
}

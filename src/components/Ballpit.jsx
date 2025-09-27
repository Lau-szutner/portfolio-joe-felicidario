import { useRef, useEffect } from "react";
import {
  Clock as e,
  PerspectiveCamera as t,
  Scene as i,
  WebGLRenderer as s,
  SRGBColorSpace as n,
  MathUtils as o,
  Vector2 as r,
  Vector3 as a,
  MeshPhysicalMaterial as c,
  ShaderChunk as h,
  Color as l,
  Object3D as m,
  InstancedMesh as d,
  PMREMGenerator as p,
  SphereGeometry as g,
  AmbientLight as f,
  PointLight as u,
  ACESFilmicToneMapping as v,
  Raycaster as y,
  Plane as w,
  InstancedBufferAttribute as q,
} from "three";
import { RoomEnvironment as z } from "three/examples/jsm/environments/RoomEnvironment.js";

function clamp01(x) {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}
function easeOutCubic(t) {
  t = clamp01(t);
  return 1 - Math.pow(1 - t, 3);
}
function easeOutSine(t) {
  t = clamp01(t);
  return Math.sin((t * Math.PI) / 2);
}
function easeOutBack(t, s = 1.70158) {
  t = clamp01(t);
  return 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2);
}

class x {
  #e;
  canvas;
  camera;
  cameraMinAspect;
  cameraMaxAspect;
  cameraFov;
  maxPixelRatio;
  minPixelRatio;
  scene;
  renderer;
  #t;
  size = {
    width: 0,
    height: 0,
    wWidth: 0,
    wHeight: 0,
    ratio: 0,
    pixelRatio: 0,
  };
  render = this.#i.bind(this);
  onBeforeRender = () => {};
  onAfterRender = () => {};
  onAfterResize = () => {};
  #s = false;
  #n = false;
  isDisposed = false;
  #o;
  #r;
  #a;
  #c = new e();
  #h = { elapsed: 0, delta: 0 };
  #l = 0;
  #onResize;
  #onVisibility;
  #onIntersect;
  #targetW = 0;
  #targetH = 0;
  #curW = 0;
  #curH = 0;
  #isResizing = false;
  smoothResize = true;
  resizeLerp = 0.18;
  deferDPRDuringResize = true;
  #frozenDPR = null;

  constructor(ea) {
    this.#e = { ...ea };
    this.#m();
    this.#d();
    this.#p();
    this.#onResize = this.#f.bind(this);
    this.#onVisibility = this.#v.bind(this);
    this.#onIntersect = this.#u.bind(this);
    this.resize();
    this.#g();
  }

  #m() {
    this.camera = new t();
    this.cameraFov = this.camera.fov;
  }

  #d() {
    this.scene = new i();
  }

  #p() {
    if (this.#e.canvas) {
      this.canvas = this.#e.canvas;
    } else if (this.#e.id) {
      const el = document.getElementById(this.#e.id);
      if (!el) throw new Error("Three: Missing canvas element for given id");
      this.canvas = el;
    } else {
      throw new Error("Three: Missing canvas or id parameter");
    }
    this.canvas.style.display = "block";
    const opts = {
      canvas: this.canvas,
      powerPreference: "high-performance",
      ...(this.#e.rendererOptions ?? {}),
    };
    this.renderer = new s(opts);
    this.renderer.outputColorSpace = n;
  }

  #g() {
    if (!(this.#e.size instanceof Object)) {
      window.addEventListener("resize", this.#onResize, { passive: true });
      if (this.#e.size === "parent" && this.canvas.parentNode) {
        this.#r = new ResizeObserver(this.#onResize);
        this.#r.observe(this.canvas.parentNode);
      }
    }
    this.#o = new IntersectionObserver(this.#onIntersect, {
      root: null,
      rootMargin: "0px",
      threshold: 0,
    });
    this.#o.observe(this.canvas);
    document.addEventListener("visibilitychange", this.#onVisibility);
  }

  #y() {
    window.removeEventListener("resize", this.#onResize);
    this.#r?.disconnect();
    this.#o?.disconnect();
    document.removeEventListener("visibilitychange", this.#onVisibility);
  }

  #u(e) {
    this.#s = e[0].isIntersecting;
    this.#s ? this.#w() : this.#z();
  }

  #v() {
    if (this.#s) document.hidden ? this.#z() : this.#w();
  }

  #f() {
    this.#isResizing = true;
    if (this.#a) window.clearTimeout(this.#a);
    this.resize();
    this.#a = window.setTimeout(() => {
      this.#isResizing = false;
      this.#applyFinalResize();
    }, 150);
  }

  resize() {
    let eW, eH;
    if (this.#e.size instanceof Object) {
      eW = this.#e.size.width;
      eH = this.#e.size.height;
    } else if (this.#e.size === "parent" && this.canvas.parentNode) {
      const p = this.canvas.parentNode;
      eW = p.offsetWidth;
      eH = p.offsetHeight;
    } else {
      eW = window.innerWidth;
      eH = window.innerHeight;
    }
    this.size.width = eW;
    this.size.height = eH;
    this.size.ratio = eW / eH;
    this.#targetW = eW;
    this.#targetH = eH;
    this.#x(this.#targetW, this.#targetH);
    this.#b(true);
    this.onAfterResize(this.size);
  }

  #x(w = this.size.width, h = this.size.height) {
    this.camera.aspect = w / h;
    if (this.camera.isPerspectiveCamera && this.cameraFov) {
      if (this.cameraMinAspect && this.camera.aspect < this.cameraMinAspect) {
        this.#A(this.cameraMinAspect);
      } else if (
        this.cameraMaxAspect &&
        this.camera.aspect > this.cameraMaxAspect
      ) {
        this.#A(this.cameraMaxAspect);
      } else {
        this.camera.fov = this.cameraFov;
      }
    }
    this.camera.updateProjectionMatrix();
    this.updateWorldSize();
  }

  #A(ea) {
    const tV =
      Math.tan(o.degToRad(this.cameraFov / 2)) / (this.camera.aspect / ea);
    this.camera.fov = 2 * o.radToDeg(Math.atan(tV));
  }

  updateWorldSize() {
    const cam = this.camera;
    if (cam.isPerspectiveCamera) {
      const eF = (this.camera.fov * Math.PI) / 180;
      this.size.wHeight = 2 * Math.tan(eF / 2) * this.camera.position.length();
      this.size.wWidth = this.size.wHeight * this.camera.aspect;
    } else if (cam.isOrthographicCamera) {
      this.size.wHeight = cam.top - cam.bottom;
      this.size.wWidth = cam.right - cam.left;
    }
  }

  #b(soft = false) {
    this.#t?.setSize?.(this.size.width, this.size.height);
    let dpr = window.devicePixelRatio || 1;
    if (this.maxPixelRatio && dpr > this.maxPixelRatio)
      dpr = this.maxPixelRatio;
    else if (this.minPixelRatio && dpr < this.minPixelRatio)
      dpr = this.minPixelRatio;
    if (this.deferDPRDuringResize && this.#isResizing) {
      if (this.#frozenDPR == null) {
        const current = this.renderer.getPixelRatio();
        this.#frozenDPR = current || dpr;
      }
    } else {
      this.#frozenDPR = null;
      this.renderer.setPixelRatio(dpr);
      this.size.pixelRatio = dpr;
    }
    if (!soft || this.#curW === 0 || this.#curH === 0) {
      this.#curW =
        this.renderer.domElement.width ||
        Math.max(
          1,
          Math.floor(this.size.width * (this.renderer.getPixelRatio() || 1))
        );
      this.#curH =
        this.renderer.domElement.height ||
        Math.max(
          1,
          Math.floor(this.size.height * (this.renderer.getPixelRatio() || 1))
        );
    }
  }

  _effectiveDPR() {
    const base =
      this.#frozenDPR != null ? this.#frozenDPR : this.renderer.getPixelRatio();
    return base || 1;
  }

  #applySmoothResizeStep() {
    if (!this.smoothResize) return;
    const effDPR = this._effectiveDPR();
    const targetW = Math.max(1, Math.floor(this.#targetW * effDPR));
    const targetH = Math.max(1, Math.floor(this.#targetH * effDPR));
    const lerp = this.resizeLerp;
    this.#curW = Math.round(this.#curW + (targetW - this.#curW) * lerp);
    this.#curH = Math.round(this.#curH + (targetH - this.#curH) * lerp);
    if (Math.abs(this.#curW - targetW) <= 2) this.#curW = targetW;
    if (Math.abs(this.#curH - targetH) <= 2) this.#curH = targetH;
    const bw = this.renderer.domElement.width;
    const bh = this.renderer.domElement.height;
    if (bw !== this.#curW || bh !== this.#curH) {
      this.renderer.setSize(this.#curW, this.#curH, false);
    }
  }

  #applyFinalResize() {
    if (this.#frozenDPR != null) {
      let dpr = window.devicePixelRatio || 1;
      if (this.maxPixelRatio && dpr > this.maxPixelRatio)
        dpr = this.maxPixelRatio;
      else if (this.minPixelRatio && dpr < this.minPixelRatio)
        dpr = this.minPixelRatio;
      this.renderer.setPixelRatio(dpr);
      this.size.pixelRatio = dpr;
      this.#frozenDPR = null;
    }
    const finalW = Math.max(
      1,
      Math.floor(this.#targetW * (this.renderer.getPixelRatio() || 1))
    );
    const finalH = Math.max(
      1,
      Math.floor(this.#targetH * (this.renderer.getPixelRatio() || 1))
    );
    this.#curW = finalW;
    this.#curH = finalH;
    this.renderer.setSize(finalW, finalH, false);
  }

  get postprocessing() {
    return this.#t;
  }
  set postprocessing(ea) {
    this.#t = ea;
    this.render = ea.render.bind(ea);
  }

  #w() {
    if (this.#n) return;
    const animate = () => {
      this.#l = requestAnimationFrame(animate);
      this.#h.delta = this.#c.getDelta();
      this.#h.elapsed += this.#h.delta;
      this.#applySmoothResizeStep();
      this.onBeforeRender(this.#h);
      this.render();
      this.onAfterRender(this.#h);
    };
    this.#n = true;
    this.#c.start();
    animate();
  }

  #z() {
    if (this.#n) {
      cancelAnimationFrame(this.#l);
      this.#n = false;
      this.#c.stop();
    }
  }

  #i() {
    this.renderer.render(this.scene, this.camera);
  }

  clear() {
    this.scene.traverse((e) => {
      if (e.isMesh && e.material) {
        for (const k of Object.keys(e.material)) {
          const v = e.material[k];
          if (v && typeof v === "object" && typeof v.dispose === "function")
            v.dispose();
        }
        e.material.dispose?.();
        e.geometry?.dispose?.();
      }
    });
    this.scene.clear();
  }

  dispose() {
    this.#y();
    this.#z();
    this.clear();
    this.#t?.dispose?.();
    this.renderer.dispose();
    this.isDisposed = true;
  }
}

const b = new Map();
const A = new r();
let R = false;

function S(e) {
  const t = {
    position: new r(),
    nPosition: new r(),
    hover: false,
    touching: false,
    onEnter() {},
    onMove() {},
    onClick() {},
    onLeave() {},
    ...e,
  };
  (function (el, cfg) {
    if (!b.has(el)) {
      b.set(el, cfg);
      if (!R) {
        document.body.addEventListener("pointermove", M, { passive: true });
        document.body.addEventListener("pointerleave", L, { passive: true });
        document.body.addEventListener("click", C, { passive: true });
        document.body.addEventListener("touchstart", TouchStart, {
          passive: true,
        });
        document.body.addEventListener("touchmove", TouchMove, {
          passive: true,
        });
        document.body.addEventListener("touchend", TouchEnd, { passive: true });
        document.body.addEventListener("touchcancel", TouchEnd, {
          passive: true,
        });
        R = true;
      }
    }
  })(e.domElement, t);
  t.dispose = () => {
    const el = e.domElement;
    b.delete(el);
    if (b.size === 0) {
      document.body.removeEventListener("pointermove", M);
      document.body.removeEventListener("pointerleave", L);
      document.body.removeEventListener("click", C);
      document.body.removeEventListener("touchstart", TouchStart);
      document.body.removeEventListener("touchmove", TouchMove);
      document.body.removeEventListener("touchend", TouchEnd);
      document.body.removeEventListener("touchcancel", TouchEnd);
      R = false;
    }
  };
  return t;
}
function M(e) {
  A.x = e.clientX;
  A.y = e.clientY;
  processInteraction();
}
function processInteraction() {
  for (const [elem, t] of b) {
    const i = elem.getBoundingClientRect();
    if (D(i)) {
      P(t, i);
      if (!t.hover) {
        t.hover = true;
        t.onEnter(t);
      }
      t.onMove(t);
    } else if (t.hover && !t.touching) {
      t.hover = false;
      t.onLeave(t);
    }
  }
}
function C(e) {
  A.x = e.clientX;
  A.y = e.clientY;
  for (const [elem, t] of b) {
    const i = elem.getBoundingClientRect();
    P(t, i);
    if (D(i)) t.onClick(t);
  }
}
function L() {
  for (const t of b.values()) {
    if (t.hover) {
      t.hover = false;
      t.onLeave(t);
    }
  }
}
function TouchStart(e) {
  if (e.touches.length > 0) {
    A.x = e.touches[0].clientX;
    A.y = e.touches[0].clientY;
    for (const [elem, t] of b) {
      const rect = elem.getBoundingClientRect();
      if (D(rect)) {
        t.touching = true;
        P(t, rect);
        if (!t.hover) {
          t.hover = true;
          t.onEnter(t);
        }
        t.onMove(t);
      }
    }
  }
}
function TouchMove(e) {
  if (e.touches.length > 0) {
    A.x = e.touches[0].clientX;
    A.y = e.touches[0].clientY;
    for (const [elem, t] of b) {
      const rect = elem.getBoundingClientRect();
      P(t, rect);
      if (D(rect)) {
        if (!t.hover) {
          t.hover = true;
          t.touching = true;
          t.onEnter(t);
        }
        t.onMove(t);
      } else if (t.hover && t.touching) {
        t.onMove(t);
      }
    }
  }
}
function TouchEnd() {
  for (const [, t] of b) {
    if (t.touching) {
      t.touching = false;
      if (t.hover) {
        t.hover = false;
        t.onLeave(t);
      }
    }
  }
}
function P(e, t) {
  const { position: i, nPosition: s } = e;
  i.x = A.x - t.left;
  i.y = A.y - t.top;
  s.x = (i.x / t.width) * 2 - 1;
  s.y = (-i.y / t.height) * 2 + 1;
}
function D(e) {
  const { x: t, y: i } = A;
  const { left: s, top: n, width: oW, height: oH } = e;
  return t >= s && t <= s + oW && i >= n && i <= n + oH;
}

const { randFloat: k, randFloatSpread: E } = o;
const F = new a();
const I = new a();
const O = new a();
const V = new a();
const B = new a();
const N = new a();
const _ = new a();
const j = new a();
const H = new a();
const T = new a();

class W {
  constructor(e) {
    this.config = e;
    this.positionData = new Float32Array(3 * e.count).fill(0);
    this.velocityData = new Float32Array(3 * e.count).fill(0);
    this.sizeData = new Float32Array(e.count).fill(1);
    this.center = new a();
    this.birthTimes = new Float32Array(e.count).fill(0);
    this.activated = new Uint8Array(e.count).fill(0);
    this.#R();
    this.setSizes();
  }
  #R() {
    const { config: e, positionData: t } = this;
    this.center.toArray(t, 0);
    for (let i = 1; i < e.count; i++) {
      const s = 3 * i;
      t[s] = E(2 * e.maxX);
      t[s + 1] = E(2 * e.maxY);
      t[s + 2] = E(2 * e.maxZ);
    }
    this.activated[0] = 1;
    this.birthTimes[0] = 0;
    const rate = Math.max(1, e.spawnPerSecond || 40);
    for (let i = 1; i < e.count; i++) this.birthTimes[i] = i / rate;
  }
  #activateAtTop(idx) {
    const { config: t, positionData: s, velocityData: v, sizeData: n } = this;
    const base = 3 * idx;
    const radius = n[idx];
    const x = k(-(t.maxX - radius), t.maxX - radius);
    const overshoot = Math.max(radius * 1.5, t.spawnOvershoot ?? 2);
    const spawnY = t.maxY + radius + overshoot;
    const z = E(2 * t.maxZ);
    s[base] = x;
    s[base + 1] = spawnY;
    s[base + 2] = z;
    v[base] = 0;
    v[base + 1] = 0;
    v[base + 2] = 0;
    this.activated[idx] = 1;
  }
  #activateAtCenter(idx) {
    const { config: t, positionData: s, velocityData: v, sizeData: n } = this;
    const base = 3 * idx;
    const radius = n[idx];
    const x = k(-Math.min(1, t.maxX - radius), Math.min(1, t.maxX - radius));
    const z = E(2 * t.maxZ);
    s[base] = x;
    s[base + 1] = 0;
    s[base + 2] = z;
    v[base] = 0;
    v[base + 1] = -0.02;
    v[base + 2] = 0;
    this.activated[idx] = 1;
  }
  setSizes() {
    const { config: e, sizeData: t } = this;
    t[0] = e.size0;
    for (let i = 1; i < e.count; i++) t[i] = k(e.minSize, e.maxSize);
  }
  update(e) {
    const {
      config: t,
      center: i,
      positionData: s,
      sizeData: n,
      velocityData: o,
    } = this;
    let rStart = 0;
    if (t.controlSphere0) {
      rStart = 1;
      F.fromArray(s, 0);
      F.lerp(i, 0.1).toArray(s, 0);
      V.set(0, 0, 0).toArray(o, 0);
    }
    const elapsed = e.elapsed ?? 0;
    for (let idx = Math.max(rStart, 1); idx < t.count; idx++) {
      if (!this.activated[idx] && elapsed >= this.birthTimes[idx]) {
        switch (t.spawnOrigin) {
          case "top":
            this.#activateAtTop(idx);
            break;
          case "center":
            this.#activateAtCenter(idx);
            break;
          default:
            this.activated[idx] = 1;
            break;
        }
      }
    }
    for (let idx = rStart; idx < t.count; idx++) {
      if (!this.activated[idx]) continue;
      const base = 3 * idx;
      I.fromArray(s, base);
      B.fromArray(o, base);
      B.y -= e.delta * t.gravity * n[idx];
      B.multiplyScalar(t.friction);
      B.clampLength(0, t.maxVelocity);
      I.add(B);
      I.toArray(s, base);
      B.toArray(o, base);
    }
    for (let idx = rStart; idx < t.count; idx++) {
      if (!this.activated[idx]) continue;
      const base = 3 * idx;
      I.fromArray(s, base);
      B.fromArray(o, base);
      const radius = n[idx];
      for (let jdx = idx + 1; jdx < t.count; jdx++) {
        if (!this.activated[jdx]) continue;
        const otherBase = 3 * jdx;
        O.fromArray(s, otherBase);
        N.fromArray(o, otherBase);
        const otherRadius = n[jdx];
        _.copy(O).sub(I);
        const dist = _.length();
        const sumRadius = radius + otherRadius;
        if (dist < sumRadius) {
          const overlap = sumRadius - dist;
          j.copy(_)
            .normalize()
            .multiplyScalar(0.5 * overlap);
          H.copy(j).multiplyScalar(Math.max(B.length(), 1));
          T.copy(j).multiplyScalar(Math.max(N.length(), 1));
          I.sub(j);
          B.sub(H);
          I.toArray(s, base);
          B.toArray(o, base);
          O.add(j);
          N.add(T);
          O.toArray(s, otherBase);
          N.toArray(o, otherBase);
        }
      }
      if (t.controlSphere0) {
        _.copy(F).sub(I);
        const dist = _.length();
        const sumRadius0 = radius + n[0];
        if (dist < sumRadius0) {
          const diff = sumRadius0 - dist;
          j.copy(_.normalize()).multiplyScalar(diff);
          H.copy(j).multiplyScalar(Math.max(B.length(), 2));
          I.sub(j);
          B.sub(H);
        }
      }
      if (Math.abs(I.x) + radius > t.maxX) {
        I.x = Math.sign(I.x) * (t.maxX - radius);
        B.x = -B.x * t.wallBounce;
      }
      if (t.gravity === 0) {
        if (Math.abs(I.y) + radius > t.maxY) {
          I.y = Math.sign(I.y) * (t.maxY - radius);
          B.y = -B.y * t.wallBounce;
        }
      } else {
        if (t.verticalCap && I.y + radius > t.maxY) {
          I.y = t.maxY - radius;
          B.y = -B.y * t.wallBounce;
        }
        if (I.y - radius < -t.maxY) {
          I.y = -t.maxY + radius;
          B.y = -B.y * t.wallBounce;
        }
      }
      const maxBoundary = Math.max(t.maxZ, t.maxSize);
      if (Math.abs(I.z) + radius > maxBoundary) {
        I.z = Math.sign(I.z) * (t.maxZ - radius);
        B.z = -B.z * t.wallBounce;
      }
      I.toArray(s, base);
      B.toArray(o, base);
    }
  }
}

class Y extends c {
  constructor(e) {
    super(e);
    this.uniforms = {
      thicknessDistortion: { value: 0.1 },
      thicknessAmbient: { value: 0 },
      thicknessAttenuation: { value: 0.1 },
      thicknessPower: { value: 2 },
      thicknessScale: { value: 10 },
    };
    this.defines.USE_UV = "";
    this.onBeforeCompile = (e) => {
      Object.assign(e.uniforms, this.uniforms);
      e.fragmentShader =
        "\nuniform float thicknessPower;\nuniform float thicknessScale;\nuniform float thicknessDistortion;\nuniform float thicknessAmbient;\nuniform float thicknessAttenuation;\n" +
        e.fragmentShader;
      e.fragmentShader = e.fragmentShader.replace(
        "void main() {",
        "\nvoid RE_Direct_Scattering(const in IncidentLight directLight, const in vec2 uv, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, inout ReflectedLight reflectedLight) {\n  vec3 scatteringHalf = normalize(directLight.direction + (geometryNormal * thicknessDistortion));\n  float scatteringDot = pow(saturate(dot(geometryViewDir, -scatteringHalf)), thicknessPower) * thicknessScale;\n  #ifdef USE_COLOR\n    vec3 scatteringIllu = (scatteringDot + thicknessAmbient) * vColor;\n  #else\n    vec3 scatteringIllu = (scatteringDot + thicknessAmbient) * diffuse;\n  #endif\n  reflectedLight.directDiffuse += scatteringIllu * thicknessAttenuation * directLight.color;\n}\n\nvoid main() {\n"
      );
      const tFrag = h.lights_fragment_begin.replaceAll(
        "RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",
        "\nRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\nRE_Direct_Scattering(directLight, vUv, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, reflectedLight);\n"
      );
      e.fragmentShader = e.fragmentShader.replace(
        "#include <lights_fragment_begin>",
        tFrag
      );
      if (this.onBeforeCompile2) this.onBeforeCompile2(e);
    };
  }
}

const X = {
  count: 200,
  colors: [0, 0, 0],
  ambientColor: 15066597,
  ambientIntensity: 1,
  lightIntensity: 1,
  materialParams: {
    metalness: 0.5,
    roughness: 1,
    clearcoat: 1,
    clearcoatRoughness: 0.15,
  },
  minSize: 0.4,
  maxSize: 0.8,
  size0: 1,
  gravity: 0.5,
  friction: 0.9975,
  wallBounce: 0.95,
  maxVelocity: 0.15,
  maxX: 5,
  maxY: 5,
  maxZ: 2,
  controlSphere0: false,
  followCursor: true,
  spawnPerSecond: 30,
  spawnOrigin: "center",
  spawnOvershoot: 2,
  verticalCap: true,
  fadeIn: 0.6,
  lightRampIn: 0.5,
};

const U = new m();

class Z extends d {
  constructor(e, t = {}) {
    const iCfg = { ...X, ...t };
    const envScene = new z();
    const pm = new p(e, 0.04);
    const nTex = pm.fromScene(envScene).texture;
    pm.dispose();
    const oGeo = new g();
    const rMat = new Y({ envMap: nTex, ...iCfg.materialParams });
    rMat.transparent = true;
    rMat.depthWrite = true;
    super(oGeo, rMat, iCfg.count);
    this.config = iCfg;
    this.physics = new W(iCfg);
    this.instanceFade = new q(new Float32Array(this.count).fill(0), 1);
    this.geometry.setAttribute("instanceFade", this.instanceFade);
    rMat.onBeforeCompile2 = (shader) => {
      shader.vertexShader = shader.vertexShader.replace(
        "void main() {",
        "attribute float instanceFade;\nvarying float vFade;\nvoid main() {\n  vFade = instanceFade;"
      );
      shader.fragmentShader = shader.fragmentShader.replace(
        "void main() {",
        "varying float vFade;\nvoid main() {"
      );
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <output_fragment>",
        "diffuseColor.a *= vFade;\n#include <output_fragment>"
      );
    };
    this.#S();
    this.setColors(iCfg.colors);
    this._startTime = null;
    this._baseLightIntensity = iCfg.lightIntensity;
    this.light.intensity = 0;
  }
  #S() {
    this.ambientLight = new f(
      this.config.ambientColor,
      this.config.ambientIntensity
    );
    this.add(this.ambientLight);
    this.light = new u(this.config.colors[0], this.config.lightIntensity);
    this.add(this.light);
  }
  setColors(e) {
    if (Array.isArray(e) && e.length > 1) {
      const t = (function (arr) {
        let colors = arr;
        let cache = [];
        function setColors(ea) {
          colors = ea;
          cache = [];
          colors.forEach((col) => cache.push(new l(col)));
        }
        setColors(arr);
        return {
          setColors,
          getColorAt: function (ratio, out = new l()) {
            const scaled =
              Math.max(0, Math.min(1, ratio)) * (colors.length - 1);
            const idx = Math.floor(scaled);
            const start = cache[idx];
            if (idx >= colors.length - 1) return start.clone();
            const alpha = scaled - idx;
            const end = cache[idx + 1];
            out.r = start.r + alpha * (end.r - start.r);
            out.g = start.g + alpha * (end.g - start.g);
            out.b = start.b + alpha * (end.b - start.b);
            return out;
          },
        };
      })(e);
      for (let idx = 0; idx < this.count; idx++) {
        this.setColorAt(idx, t.getColorAt(idx / this.count));
        if (idx === 0) this.light.color.copy(t.getColorAt(idx / this.count));
      }
      this.instanceColor.needsUpdate = true;
    }
  }
  update(e) {
    this.physics.update(e);
    if (this._startTime === null) this._startTime = e.elapsed ?? 0;
    const { fadeIn, lightRampIn } = this.config;
    const lightT = clamp01(
      ((e.elapsed ?? 0) - this._startTime) / Math.max(0.0001, lightRampIn)
    );
    this.light.intensity = this._baseLightIntensity * easeOutSine(lightT);
    for (let idx = 0; idx < this.count; idx++) {
      U.position.fromArray(this.physics.positionData, 3 * idx);
      let fade = 0;
      let s = 0;
      if (idx === 0 && this.config.followCursor === false) {
        fade = 0;
        s = 0;
      } else if (this.physics.activated[idx]) {
        const bornAt = this.physics.birthTimes[idx];
        const age = (e.elapsed ?? 0) - bornAt;
        const t = fadeIn > 0 ? clamp01(age / fadeIn) : 1;
        const kScale = easeOutBack(t, 1.2);
        const kAlpha = easeOutCubic(t);
        const target = this.physics.sizeData[idx];
        s = target * kScale;
        fade = kAlpha;
      } else {
        fade = 0;
        s = 0;
      }
      U.scale.setScalar(s);
      U.updateMatrix();
      this.setMatrixAt(idx, U.matrix);
      this.instanceFade.setX(idx, fade);
      if (idx === 0) this.light.position.copy(U.position);
    }
    this.instanceMatrix.needsUpdate = true;
    this.instanceFade.needsUpdate = true;
  }
}

function createBallpit(e, t = {}) {
  const iInst = new x({
    canvas: e,
    size: "parent",
    rendererOptions: { antialias: true, alpha: true },
  });
  let sInst;
  iInst.renderer.toneMapping = v;
  iInst.camera.position.set(0, 0, 20);
  iInst.camera.lookAt(0, 0, 0);
  iInst.cameraMaxAspect = 1.5;
  iInst.resize();
  initialize(t);
  const nCaster = new y();
  const oPlane = new w(new a(0, 0, 1), 0);
  const rHit = new a();
  let paused = false;
  e.style.touchAction = "pan-y";
  e.style.userSelect = "none";
  e.style.webkitUserSelect = "none";
  const hPtr = S({
    domElement: e,
    onMove() {
      nCaster.setFromCamera(hPtr.nPosition, iInst.camera);
      iInst.camera.getWorldDirection(oPlane.normal);
      nCaster.ray.intersectPlane(oPlane, rHit);
      sInst.physics.center.copy(rHit);
      sInst.config.controlSphere0 = true;
    },
    onLeave() {
      sInst.config.controlSphere0 = false;
    },
  });
  function initialize(cfg) {
    const mapped = { ...cfg };
    if (typeof mapped.spawnFromTop === "boolean" && !mapped.spawnOrigin) {
      mapped.spawnOrigin = mapped.spawnFromTop ? "top" : "center";
    }
    if (sInst) {
      iInst.clear();
      iInst.scene.remove(sInst);
    }
    sInst = new Z(iInst.renderer, mapped);
    iInst.scene.add(sInst);
  }
  iInst.onBeforeRender = (e) => {
    if (!paused) sInst.update(e);
  };
  iInst.onAfterResize = (e) => {
    sInst.config.maxX = e.wWidth / 2;
    sInst.config.maxY = e.wHeight / 2;
  };
  return {
    three: iInst,
    get spheres() {
      return sInst;
    },
    setCount(eCount) {
      initialize({ ...sInst.config, count: eCount });
    },
    togglePause() {
      paused = !paused;
    },
    dispose() {
      hPtr.dispose();
      iInst.dispose();
    },
  };
}

const Ballpit = ({
  className = "",
  followCursor = true,
  count = 200,
  spawnPerSecond = 30,
  spawnFromTop = true,
  fadeIn = 0.6,
  lightRampIn = 0.5,
  ...props
}) => {
  const canvasRef = useRef(null);
  const spheresInstanceRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    spheresInstanceRef.current = createBallpit(canvas, {
      followCursor,
      count,
      spawnPerSecond,
      spawnFromTop,
      fadeIn,
      lightRampIn,
      ...props,
    });
    return () => {
      spheresInstanceRef.current?.dispose?.();
      spheresInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (spheresInstanceRef.current && typeof count === "number") {
      spheresInstanceRef.current.setCount(count);
    }
  }, [count]);

  return (
    <canvas
      className={className}
      ref={canvasRef}
      style={{ width: "100%", height: "100%" }}
    />
  );
};

export default Ballpit;

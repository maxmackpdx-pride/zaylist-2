"use client";
import { useEffect, useRef } from "react";
export type SatinProps = {
  src: string;
  alt: string;
  gather?: number;
  sheen?: number;
  className?: string;
};
const COLS = 56,
  ROWS = 40;
const VERT =
  "#version 300 es\nin vec2 aPos;\nin vec2 aUv;\nin vec3 aNormal;\nin float aLift;\nuniform vec2 uRes;\nout vec2 vUv;\nout vec3 vNormal;\nout float vLift;\nvoid main(){vUv=aUv;vNormal=aNormal;vLift=aLift;gl_Position=vec4(aPos/uRes*2.0-1.0,0.0,1.0);gl_Position.y=-gl_Position.y;}";
const FRAG =
  "#version 300 es\nprecision highp float;\nin vec2 vUv;\nin vec3 vNormal;\nin float vLift;\nuniform sampler2D uImage;\nuniform vec2 uSize;\nuniform vec2 uSheet;\nuniform float uSheen;\nuniform float uShadow;\nout vec4 outColor;\nvoid main(){\n float sa=uSheet.x/uSheet.y,ia=uSize.x/max(uSize.y,1.0);\n vec2 s=sa>ia?vec2(1.0,ia/sa):vec2(sa/ia,1.0);\n vec3 col=texture(uImage,(vUv-0.5)*s+0.5).rgb;\n if(uShadow>0.5){outColor=vec4(0.0,0.0,0.0,0.22*clamp(vLift/60.0,0.0,1.0)+0.08);return;}\n vec3 n=normalize(vNormal),l=normalize(vec3(-0.45,-0.55,0.7));\n float flat_=l.z,diffuse=max(0.0,dot(n,l));\n float shade=clamp(0.74+0.3*diffuse/flat_,0.5,1.18);\n vec3 h=normalize(l+vec3(0.0,0.0,1.0));\n float spec=pow(max(0.0,dot(n,h)),18.0),base=pow(h.z,18.0);\n float sheen=max(0.0,spec-base*0.98)*1.3+pow(1.0-n.z,3.0)*0.3;\n vec3 c=col*shade+vec3(1.0,0.97,0.93)*sheen*uSheen;\n outColor=vec4(c,1.0);\n}";

/** Supplied satin membrane: hold to gather and lift, drag to pull, release to settle. */
export function Satin({
  src,
  alt,
  gather = 0.6,
  sheen = 0.8,
  className = "",
}: SatinProps) {
  const canvas = useRef<HTMLCanvasElement>(null),
    settings = useRef({ gather, sheen });
  useEffect(() => {
    settings.current = { gather, sheen };
  });
  useEffect(() => {
    const el = canvas.current!,
      gl = el.getContext("webgl2", {
        antialias: true,
        premultipliedAlpha: false,
      });
    if (!gl) {
      el.dataset.renderer = "fallback";
      return;
    }
    el.dataset.ready = "false";
    const reducedQ = matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = reducedQ.matches;
    const shaders: WebGLShader[] = [];
    const compile = (type: number, s: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, s);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      shaders.push(sh);
      return sh;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT),
      fs = compile(gl.FRAGMENT_SHADER, FRAG),
      prog = gl.createProgram()!;
    if (!vs || !fs) {
      shaders.forEach((sh) => gl.deleteShader(sh));
      gl.deleteProgram(prog);
      el.dataset.renderer = "fallback";
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      shaders.forEach((sh) => gl.deleteShader(sh));
      gl.deleteProgram(prog);
      el.dataset.renderer = "fallback";
      return;
    }
    gl.useProgram(prog);
    el.dataset.renderer = "webgl2";
    const uniforms = new Map<string, WebGLUniformLocation | null>();
    const u = (name: string) => {
      if (!uniforms.has(name))
        uniforms.set(name, gl.getUniformLocation(prog, name));
      return uniforms.get(name)!;
    };
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    const N = COLS * ROWS,
      px = new Float32Array(N),
      py = new Float32Array(N),
      pz = new Float32Array(N),
      ox = new Float32Array(N),
      oy = new Float32Array(N),
      oz = new Float32Array(N),
      rx = new Float32Array(N),
      ry = new Float32Array(N),
      grip = new Float32Array(N),
      gx = new Float32Array(N),
      gy = new Float32Array(N);
    const sa: number[] = [],
      sb: number[] = [];
    for (let y = 0; y < ROWS; y++)
      for (let x = 0; x < COLS; x++) {
        const i = y * COLS + x,
          join = (j: number) => {
            sa.push(i);
            sb.push(j);
          };
        if (x < COLS - 1) join(i + 1);
        if (y < ROWS - 1) join(i + COLS);
        if (x < COLS - 1 && y < ROWS - 1) join(i + COLS + 1);
        if (x > 0 && y < ROWS - 1) join(i + COLS - 1);
      }
    const A = Int32Array.from(sa),
      B = Int32Array.from(sb),
      L = new Float32Array(A.length),
      ba: number[] = [],
      bb: number[] = [];
    for (let y = 0; y < ROWS; y++)
      for (let x = 0; x < COLS; x++) {
        const i = y * COLS + x;
        if (x < COLS - 2) {
          ba.push(i);
          bb.push(i + 2);
        }
        if (y < ROWS - 2) {
          ba.push(i);
          bb.push(i + COLS * 2);
        }
      }
    const BA = Int32Array.from(ba),
      BB = Int32Array.from(bb),
      BL = new Float32Array(BA.length);
    const pos = new Float32Array(N * 2),
      shadow = new Float32Array(N * 2),
      nor = new Float32Array(N * 3),
      lift = new Float32Array(N),
      uv = new Float32Array(N * 2);
    for (let y = 0; y < ROWS; y++)
      for (let x = 0; x < COLS; x++) {
        uv[(y * COLS + x) * 2] = x / (COLS - 1);
        uv[(y * COLS + x) * 2 + 1] = y / (ROWS - 1);
      }
    const idx: number[] = [];
    for (let y = 0; y < ROWS - 1; y++)
      for (let x = 0; x < COLS - 1; x++) {
        const i = y * COLS + x;
        idx.push(i, i + 1, i + COLS, i + 1, i + COLS + 1, i + COLS);
      }
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const attr = (
      name: string,
      data: Float32Array,
      size: number,
      usage: number,
    ) => {
      const b = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, data, usage);
      const loc = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      return b;
    };
    const bPos = attr("aPos", pos, 2, gl.DYNAMIC_DRAW),
      uvBuf = attr("aUv", uv, 2, gl.STATIC_DRAW),
      bNor = attr("aNormal", nor, 3, gl.DYNAMIC_DRAW),
      bLift = attr("aLift", lift, 1, gl.DYNAMIC_DRAW),
      ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(
      gl.ELEMENT_ARRAY_BUFFER,
      new Uint16Array(idx),
      gl.STATIC_DRAW,
    );
    const tex = gl.createTexture(),
      size = { w: 1, h: 1 };
    let ready = false,
      disposed = false;
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => {
      if (disposed) return;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(
        gl.TEXTURE_2D,
        gl.TEXTURE_MIN_FILTER,
        gl.LINEAR_MIPMAP_LINEAR,
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      size.w = im.naturalWidth;
      size.h = im.naturalHeight;
      ready = true;
      el.style.backgroundImage = "none";
      el.dataset.ready = "true";
      wake();
    };
    im.onerror = () => {
      el.dataset.renderer = "fallback";
    };
    im.src = src;
    let w = 0,
      h = 0,
      dpr = 1,
      begun = false,
      sheet = { x: 0, y: 0, w: 0, h: 0 };
    const layout = () => {
      if (el.clientWidth === w && el.clientHeight === h) return;
      w = el.clientWidth;
      h = el.clientHeight;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      el.width = Math.max(1, Math.round(w * dpr));
      el.height = Math.max(1, Math.round(h * dpr));
      gl.viewport(0, 0, el.width, el.height);
      const m = Math.min(w, h) * 0.1;
      sheet = { x: m, y: m, w: w - m * 2, h: h - m * 2 };
      for (let y = 0; y < ROWS; y++)
        for (let x = 0; x < COLS; x++) {
          const i = y * COLS + x;
          rx[i] = sheet.x + (x / (COLS - 1)) * sheet.w;
          ry[i] = sheet.y + (y / (ROWS - 1)) * sheet.h;
          px[i] = ox[i] = rx[i];
          py[i] = oy[i] = ry[i];
          pz[i] = oz[i] = 0;
        }
      for (let k = 0; k < A.length; k++)
        L[k] = Math.hypot(rx[A[k]] - rx[B[k]], ry[A[k]] - ry[B[k]]);
      for (let k = 0; k < BA.length; k++)
        BL[k] = Math.hypot(rx[BA[k]] - rx[BB[k]], ry[BA[k]] - ry[BB[k]]);
      drop();
      if (ready) wake();
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(el);
    const hold = { on: false, x: 0, y: 0, sx: 0, sy: 0, cx: 0, cy: 0, lift: 0 };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || reduced) return;
      const b = el.getBoundingClientRect(),
        x = e.clientX - b.left,
        y = e.clientY - b.top;
      if (
        x < sheet.x - 20 ||
        x > sheet.x + sheet.w + 20 ||
        y < sheet.y - 20 ||
        y > sheet.y + sheet.h + 20
      )
        return;
      try {
        el.setPointerCapture(e.pointerId);
      } catch {}
      hold.on = true;
      hold.x = hold.cx = hold.sx = x;
      hold.y = hold.cy = hold.sy = y;
      wake();
      const radius =
        Math.min(sheet.w, sheet.h) * (0.12 + settings.current.gather * 0.22);
      for (let i = 0; i < N; i++) {
        const d = Math.hypot(px[i] - x, py[i] - y);
        grip[i] =
          d < radius
            ? Math.exp(-((d / radius) ** 2) * 3.2) * (1 - d / radius) ** 0.5
            : 0;
        const gxI = i % COLS,
          gyI = (i / COLS) | 0,
          hem = Math.min(gxI, gyI, COLS - 1 - gxI, ROWS - 1 - gyI);
        grip[i] *= Math.min(1, (hem + 0.5) / 5);
        gx[i] = px[i] - x;
        gy[i] = py[i] - y;
      }
    };
    const onMove = (e: PointerEvent) => {
      if (!hold.on) return;
      const b = el.getBoundingClientRect(),
        dx = e.clientX - b.left - hold.sx,
        dy = e.clientY - b.top - hold.sy,
        d = Math.hypot(dx, dy) || 1,
        reach = Math.min(sheet.w, sheet.h) * 0.22,
        k = reach / (reach + d);
      hold.x = hold.sx + dx * k * 1.6;
      hold.y = hold.sy + dy * k * 1.6;
    };
    const onUp = () => {
      hold.on = false;
      grip.fill(0);
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("lostpointercapture", onUp);
    let age = 0;
    const step = (dt: number) => {
      age += dt;
      const gravity = 900 * Math.min(1, 0.32 + age * 0.45);
      hold.lift +=
        ((hold.on ? 1 : 0) - hold.lift) *
        (1 - Math.exp(-dt * (hold.on ? 5 : 8)));
      hold.cx += (hold.x - hold.cx) * (1 - Math.exp(-dt * 14));
      hold.cy += (hold.y - hold.cy) * (1 - Math.exp(-dt * 14));
      const squeeze = 1 - hold.lift * 0.38,
        dt2 = dt * dt;
      for (let i = 0; i < N; i++) {
        const vx = (px[i] - ox[i]) * 0.96,
          vy = (py[i] - oy[i]) * 0.96,
          vz = (pz[i] - oz[i]) * 0.96;
        ox[i] = px[i];
        oy[i] = py[i];
        oz[i] = pz[i];
        const home = hold.on ? 1.4 : 3.2;
        px[i] += vx + (rx[i] - px[i]) * home * dt2 * 10;
        py[i] += vy + (ry[i] - py[i]) * home * dt2 * 10;
        pz[i] += vz - gravity * dt2 - pz[i] * 6 * dt2;
        pz[i] += (Math.random() - 0.5) * 0.02;
      }
      for (let it = 0; it < 6; it++) {
        for (let k = 0; k < BA.length; k++) {
          const a = BA[k],
            b = BB[k],
            dx = px[b] - px[a],
            dy = py[b] - py[a],
            dz = pz[b] - pz[a],
            d = Math.hypot(dx, dy, dz) || 1,
            diff = ((d - BL[k]) / d) * 0.2;
          px[a] += dx * diff;
          py[a] += dy * diff;
          pz[a] += dz * diff;
          px[b] -= dx * diff;
          py[b] -= dy * diff;
          pz[b] -= dz * diff;
        }
        for (let k = 0; k < A.length; k++) {
          const a = A[k],
            b = B[k],
            dx = px[b] - px[a],
            dy = py[b] - py[a],
            dz = pz[b] - pz[a],
            d = Math.hypot(dx, dy, dz) || 1,
            diff = ((d - L[k]) / d) * 0.5;
          px[a] += dx * diff;
          py[a] += dy * diff;
          pz[a] += dz * diff;
          px[b] -= dx * diff;
          py[b] -= dy * diff;
          pz[b] -= dz * diff;
        }
        if (hold.lift > 0.001 && hold.on)
          for (let i = 0; i < N; i++) {
            const g = grip[i];
            if (!g) continue;
            const t = g * hold.lift;
            px[i] += (hold.cx + gx[i] * squeeze - px[i]) * t;
            py[i] += (hold.cy + gy[i] * squeeze - py[i]) * t;
            pz[i] += (g * 170 * hold.lift - pz[i]) * t;
          }
        for (let i = 0; i < N; i++) if (pz[i] < 0) pz[i] = 0;
      }
    };

    const draw = () => {
      const cx = w / 2,
        cy = h / 2;
      let maximumLift = 0;
      for (let i = 0; i < N; i++) {
        const f = 900 / (900 - Math.min(400, pz[i]));
        pos[i * 2] = (cx + (px[i] - cx) * f) * dpr;
        pos[i * 2 + 1] = (cy + (py[i] - cy) * f) * dpr;
        lift[i] = pz[i];
        maximumLift = Math.max(maximumLift, pz[i]);
      }
      for (let y = 0; y < ROWS; y++)
        for (let x = 0; x < COLS; x++) {
          const i = y * COLS + x,
            l = y * COLS + Math.max(0, x - 1),
            r = y * COLS + Math.min(COLS - 1, x + 1),
            t = Math.max(0, y - 1) * COLS + x,
            b = Math.min(ROWS - 1, y + 1) * COLS + x,
            ax = px[r] - px[l],
            ay = py[r] - py[l],
            az = pz[r] - pz[l],
            bx = px[b] - px[t],
            by = py[b] - py[t],
            bz = pz[b] - pz[t];
          let nx = ay * bz - az * by,
            ny = az * bx - ax * bz,
            nz = ax * by - ay * bx;
          const m = Math.hypot(nx, ny, nz) || 1;
          nx /= m;
          ny /= m;
          nz /= m;
          if (nz < 0) {
            nx = -nx;
            ny = -ny;
            nz = -nz;
          }
          nor[i * 3] = nx;
          nor[i * 3 + 1] = ny;
          nor[i * 3 + 2] = nz;
        }
      gl.bindBuffer(gl.ARRAY_BUFFER, bNor);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, nor);
      gl.bindBuffer(gl.ARRAY_BUFFER, bLift);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, lift);
      gl.uniform2f(u("uRes"), el.width, el.height);
      gl.uniform2f(u("uSize"), size.w, size.h);
      gl.uniform2f(u("uSheet"), sheet.w, sheet.h);
      gl.uniform1f(u("uSheen"), settings.current.sheen);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      for (let i = 0; i < N; i++) {
        shadow[i * 2] = (px[i] + pz[i] * 0.25 + 4) * dpr;
        shadow[i * 2 + 1] = (py[i] + pz[i] * 0.4 + 8) * dpr;
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, bPos);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, shadow);
      gl.uniform1f(u("uShadow"), 1);
      gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos);
      gl.uniform1f(u("uShadow"), 0);
      gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
      el.dataset.lift = maximumLift.toFixed(2);
    };
    const unsettled = () => {
      let most = 0;
      for (let i = 0; i < N; i++) {
        const off = Math.abs(px[i] - rx[i]) + Math.abs(py[i] - ry[i]) + pz[i],
          moving =
            Math.abs(px[i] - ox[i]) +
            Math.abs(py[i] - oy[i]) +
            Math.abs(pz[i] - oz[i]);
        if (off > most) most = off;
        if (moving * 4 > most) most = moving * 4;
      }
      return most;
    };
    function drop() {
      if (reduced || begun) return;
      for (let y = 0; y < ROWS; y++)
        for (let x = 0; x < COLS; x++) {
          const i = y * COLS + x,
            u = x / (COLS - 1),
            v = y / (ROWS - 1);
          pz[i] = oz[i] =
            90 +
            150 * (1 - v) * (0.6 + 0.4 * u) +
            26 * Math.sin(u * 5.2 + v * 3.1);
        }
    }
    const flatten = () => {
      for (let i = 0; i < N; i++) {
        px[i] = ox[i] = rx[i];
        py[i] = oy[i] = ry[i];
        pz[i] = oz[i] = 0;
      }
    };
    let raf = 0,
      then = performance.now(),
      seen = true,
      running = false,
      still = 0;
    const frame = () => {
      if (!seen || disposed || document.hidden) {
        running = false;
        return;
      }
      const now = performance.now(),
        dt = Math.min(0.1, (now - then) / 1000);
      then = now;
      const n = Math.max(1, Math.ceil(dt / 0.017));
      for (let i = 0; i < n; i++) step(dt / n);
      if (!hold.on && hold.lift < 0.002 && unsettled() < 1) still++;
      else still = 0;
      if (still > 10) {
        hold.lift = 0;
        flatten();
        draw();
        running = false;
        return;
      }
      draw();
      raf = requestAnimationFrame(frame);
    };
    function wake() {
      if (running || !seen || !ready || disposed || document.hidden) return;
      if (reduced) {
        draw();
        return;
      }
      running = true;
      begun = true;
      still = 0;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    }
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      wake();
    });
    io.observe(el);
    const onReduce = () => {
      reduced = reducedQ.matches;
      if (reduced) {
        cancelAnimationFrame(raf);
        running = false;
        onUp();
        hold.lift = 0;
        flatten();
        if (ready) draw();
      } else wake();
    };
    reducedQ.addEventListener("change", onReduce);
    document.addEventListener("visibilitychange", wake);
    return () => {
      disposed = true;
      im.onload = null;
      im.onerror = null;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("lostpointercapture", onUp);
      reducedQ.removeEventListener("change", onReduce);
      document.removeEventListener("visibilitychange", wake);
      gl.deleteTexture(tex);
      [bPos, bNor, bLift, uvBuf, ibo].forEach((b) => gl.deleteBuffer(b));
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
      shaders.forEach((sh) => gl.deleteShader(sh));
      if (!el.isConnected) gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [src]);
  return (
    <canvas
      ref={canvas}
      role="img"
      aria-label={alt + ". Press and hold to pinch the fabric."}
      className={
        "block size-full cursor-grab touch-none select-none active:cursor-grabbing " +
        className
      }
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        cursor: "grab",
        touchAction: "none",
        userSelect: "none",
        backgroundImage: "url(" + JSON.stringify(src) + ")",
        backgroundSize: "80% 80%",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
export default Satin;

/* Key-lens glass engine — ported from the Map Dock package
   (prototype/key-lens.js, START-HERE.md is the brief). The dock shell, the
   rail thumb and the map share one registered backdrop image: WebGL first,
   Canvas 2D with the same light/shape/ray model as fallback, CSS glass
   when neither is available or the user prefers reduced transparency.
   The material is the brief's: 11% straight-through transmission, index
   of refraction 1.5, 72-unit optical thickness. Map contours stay
   aligned through the flat face and bend only at the bevel.

   Build adaptation: the demo feeds the lens a static terrain.webp. Here
   the texture is the actual MapLibre canvas, two ways in: a settled
   snapshot (App captures it on map idle/moveend and hands it in via
   setImage) and a LIVE feed (App calls setLiveCanvas from inside the
   map's own render event, so the GL upload reads the drawing buffer in
   its documented window, every rendered frame). While anything moves —
   camera pan, drawer drag, world slide — the glass refracts the frame
   the map just drew, not where the map was at the last moveend; when
   the camera settles, the snapshot retakes the texture so the resting
   registration is the settled capture, exactly as before. The optics
   canvas backs at the full device pixel ratio (a 1.5x cap read as
   clunky stepping inside the bands on a 3x display). With no source
   (Home, before first capture) the WebGL path still renders the
   smoked-glass material over the shader's dark fallback backdrop. */

const vertex = `
  attribute vec2 position;
  void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

const fragment = `
  precision highp float;
  uniform sampler2D terrain;
  uniform vec2 canvasSize, cssSize, mapSize;
  uniform vec4 shell, panel, thumb;
  uniform vec2 shellRadii, railEnds;
  uniform float railY, haveMap, glassTransmission;

  vec3 toLight(vec3 c) {
    return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
  }

  vec3 toDisplay(vec3 light) {
    return mix(12.92 * light, 1.055 * pow(light, vec3(1.0/2.4)) - 0.055, step(vec3(0.0031308), light));
  }

  bool inside(vec2 p, vec4 box) {
    return box.z > 0.0 && box.w > 0.0 &&
      all(greaterThanEqual(p, box.xy)) && all(lessThan(p, box.xy + box.zw));
  }

  // Convex rounded-rectangle SDF. z is positive depth into the shape,
  // xy is the outward unit normal. No optical offsets in the flat center.
  vec3 roundedField(vec2 p, vec4 box, float radius) {
    vec2 delta = p - box.xy - 0.5 * box.zw;
    vec2 q = abs(delta) - 0.5 * box.zw + radius;
    vec2 corner = max(q, 0.0);
    float cornerLength = length(corner);
    vec2 normal = cornerLength > 0.0001 ? corner / cornerLength :
      (q.x > q.y ? vec2(1.,0.) : vec2(0.,1.));
    return vec3(normal * sign(delta), radius - cornerLength - min(max(q.x, q.y), 0.0));
  }

  vec3 backdrop(vec2 point) {
    // Pixel-aligned CSS background-size:cover and background-position:center.
    vec2 rendered = mapSize * max(cssSize.x / mapSize.x, cssSize.y / mapSize.y);
    vec2 uv = (point + 0.5 * (rendered - cssSize)) / rendered;
    vec3 rgb = texture2D(terrain, clamp(uv, 0.0, 1.0)).rgb;
    float height = clamp(point.y / cssSize.y, 0.0, 1.0);
    // Same premultiplied stops as the neutral vignette on .terrain::after.
    vec4 a = vec4(11./255.,17./255.,14./255.,1.)*(232./255.);
    vec4 b = vec4(11./255.,18./255.,13./255.,1.)*(28./255.);
    vec4 c = vec4(8./255.,12./255.,10./255.,1.)*(36./255.);
    vec4 d = vec4(7./255.,9./255.,7./255.,1.)*(168./255.);
    vec4 veil = height < 0.16 ? mix(a,b,height/0.16) :
      height < 0.38 ? b*(1.0-(height-0.16)/0.22) :
      height < 0.72 ? c*(height-0.38)/0.34 : mix(c,d,(height-0.72)/0.28);
    rgb = rgb*(1.0-veil.a)+veil.rgb;
    return mix(vec3(0.065,0.075,0.085), rgb, haveMap);
  }

  void main() {
    vec2 p = vec2(gl_FragCoord.x, canvasSize.y - gl_FragCoord.y) * cssSize / canvasSize;
    vec4 box;
    float radius;
    bool onShell = inside(p, shell);
    bool onThumb = false;
    if (onShell) {
      box = shell;
      radius = p.y < shell.y + shell.w * 0.5 ? shellRadii.x : shellRadii.y;
      if (inside(p, thumb) && roundedField(p, thumb, thumb.w * 0.5).z > 0.0) {
        box = thumb; radius = thumb.w * 0.5;
        onThumb = true; onShell = false;
      }
    } else if (inside(p, panel)) {
      box = panel; radius = 0.0;
    } else { discard; }

    radius = min(radius, 0.5 * min(box.z, box.w));
    vec3 field = roundedField(p, box, radius);
    if (field.z <= 0.0) discard;
    float bevel = clamp(0.16 * min(box.z, box.w), 2.0, 44.0);
    float u = 1.0 - clamp(field.z / bevel, 0.0, 1.0);
    vec2 bend = vec2(0.0);
    float specular = 0.0;
    float shade = 1.0;
    float transmission = glassTransmission;
    if (u > 0.0) {
      // z=(1-u^4)^(1/4). Snell's law at n=1.5, optical thickness 72.
      float slope = u*u*u / pow(max(0.0001, 1.0-u*u*u*u), 0.75);
      float theta = atan(slope), sinTheta = sin(theta), cosTheta = cos(theta);
      float rayAngle = theta - asin(sinTheta / 1.5);
      float shift = tan(rayAngle) * 72.0;
      float limit = min(20.0, bevel * 0.65);
      bend = -field.xy * (limit * (1.0 - exp(-shift / limit)));

      // Separate surface lighting from transmitted terrain. A low gain
      // keeps the phone controls shallow while preserving the curved rim.
      vec3 light = vec3(-0.375,-0.649519,0.661438);
      vec3 halfVector = normalize(light + vec3(0.,0.,1.));
      vec3 normal = vec3(field.xy * sinTheta, cosTheta);
      float facing = max(0.0, dot(halfVector, normal));
      float side = clamp(0.5 + 0.5 * dot(field.xy, light.xy) / 0.75, 0.0, 1.0);
      float fresnel = 0.04 + 0.96 * pow(1.0-cosTheta, 5.0);
      if (onShell) {
        // Calibrate to the net straight-through light, including both interfaces.
        // At the flat back, a supercritical ray has zero outward transmission.
        float exitSin = 1.5 * sin(rayAngle);
        float exitCos = sqrt(max(0.0, 1.0 - exitSin * exitSin));
        float exitPass = 0.96 * (1.0 - pow(1.0 - exitCos, 5.0));
        float bulk = glassTransmission / (0.96 * 0.96);
        transmission = (1.0 - fresnel) * exitPass * pow(bulk, 1.0 / cos(rayAngle));
      }
      float gain = onThumb ? 0.58 : 0.47;
      specular = gain * (0.28 * pow(facing,24.) * min(1.0, sinTheta*4.0) +
        0.23 * fresnel * (0.15 + 0.85*side) * sinTheta);
      shade -= (1.0-side) * sinTheta * 0.16;
      // The shell's top edge belongs to the DOM seam (the --lens-mask
      // colour bar): rim light pooling under it bent the bar's
      // silhouette into a wavy, asymmetric band. The specular fades in
      // only below the seam's first 12px, so the rendered bar follows
      // the mask profile exactly.
      if (onShell) specular *= smoothstep(2.0, 12.0, p.y - shell.y);
    }

    vec3 rgb = backdrop(p);
    if (u > 0.0) {
      rgb = vec3(backdrop(p + bend*1.0425).r, backdrop(p + bend).g, backdrop(p + bend*0.9575).b);
    }
    float luma = dot(rgb,vec3(0.2126,0.7152,0.0722));
    vec3 terrainColor = clamp(vec3(luma)+1.8*(rgb-luma),0.0,1.0);
    vec3 studioWhite = vec3(0.973,0.984,1.);
    if (onShell) {
      vec3 transmittedLight = mix(toLight(vec3(2.,2.,4.)/255.), toLight(terrainColor), transmission);
      rgb = toDisplay(transmittedLight * shade + toLight(studioWhite * specular));
    } else {
      rgb = mix(vec3(5.,5.,8.)/255., terrainColor, 0.12);
    }
    if (onThumb) {
      vec2 through = p + bend;
      float track = 1.0 - smoothstep(0.45,1.5,abs(through.y-railY));
      track *= step(railEnds.x,through.x) * step(through.x,railEnds.y);
      rgb += vec3(0.13,0.15,0.15) * track;
      float lineY = box.y + box.w * 0.18 + through.x * 0.023;
      float line = through.y - lineY;
      specular += (1.0-specular)*(0.018*exp(-line*line/1.8) + 0.008*exp(-line*line/18.0));
    } else if (onShell && p.x >= railEnds.x && p.x <= railEnds.y) {
      float track = 1.0-smoothstep(0.55,1.35,abs(p.y-railY));
      // The prototype's track line: a flat 2px line at white 13%.
      vec3 ink = vec3(0.13);
      rgb = mix(rgb,ink,track);
    }
    float coverage = clamp(field.z*canvasSize.x/cssSize.x,0.0,1.0);
    if (!onShell) rgb = mix(rgb*shade,studioWhite,specular);
    gl_FragColor = vec4(rgb, coverage);
  }
`;

interface GlRenderer {
  gl: WebGLRenderingContext;
  uniforms: Record<string, WebGLUniformLocation | null>;
  imageLoaded: boolean;
}

function createGlRenderer(canvas: HTMLCanvasElement, transmission: number): GlRenderer | null {
  const gl = canvas.getContext("webgl", {
    alpha: true, antialias: false, depth: false, stencil: false,
    premultipliedAlpha: false, powerPreference: "low-power",
  }) as WebGLRenderingContext | null;
  if (!gl) return null;
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
    gl.deleteShader(shader);
    return null;
  };
  const vs = compile(gl.VERTEX_SHADER, vertex);
  const fs = compile(gl.FRAGMENT_SHADER, fragment);
  if (!vs || !fs) return null;
  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { gl.deleteProgram(program); return null; }
  gl.useProgram(program);
  gl.uniform1f(gl.getUniformLocation(program, "glassTransmission"), transmission);
  const position = gl.getAttribLocation(program, "position");
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const texture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([20, 22, 24]));
  const uniforms: Record<string, WebGLUniformLocation | null> = {};
  ["canvasSize", "cssSize", "mapSize", "shell", "panel", "thumb", "shellRadii", "railEnds", "railY", "haveMap"]
    .forEach((name) => { uniforms[name] = gl.getUniformLocation(program, name); });
  gl.clearColor(0, 0, 0, 0);
  return { gl, uniforms, imageLoaded: false };
}

/* Canvas 2D renderer: the same light, shape, and ray model as the shader.
   Caches the registered backdrop once per viewport and uses native row
   copies for flat interiors. Ported from the package's key-lens.js. */
interface CpuRenderer {
  render(scene: LensScene): void;
  invalidate(): void;
}

interface LensScene {
  cssW: number; cssH: number;
  shell: number[]; panel: number[]; thumb: number[];
  radii: number[]; railEnds: number[]; railY: number;
}

function createCanvasRenderer(
  canvas: HTMLCanvasElement,
  transmission: number,
  getImage: () => (HTMLImageElement | HTMLCanvasElement) | null
): CpuRenderer | null {
  const context = canvas.getContext("2d");
  if (!context) return null;
  const background = document.createElement("canvas");
  const source = background.getContext("2d", { willReadFrequently: true });
  if (!source) return null;
  const light = Float32Array.from({ length: 256 }, (_, i) => {
    const c = i / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const display = Uint8ClampedArray.from({ length: 16385 }, (_, i) => {
    const v = i / 16384;
    return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
  });
  const toDisplay = (v: number) => display[Math.round(Math.min(1, Math.max(0, v)) * 16384)];
  const smokeFloor = [light[2], light[2], light[4]];
  const studioWhite = [248, 251, 255];
  const bulk = Math.max(1e-8, transmission / (0.96 * 0.96));
  const model = Array.from({ length: 257 }, (_, i) => {
    const u = i / 256;
    const slope = u ** 3 / Math.max(0.0001, 1 - u ** 4) ** 0.75;
    const theta = Math.atan(slope);
    const sin = Math.sin(theta), cos = Math.cos(theta);
    const rayAngle = theta - Math.asin(sin / 1.5);
    const fresnel = 0.04 + 0.96 * (1 - cos) ** 5;
    const exitCos = Math.sqrt(Math.max(0, 1 - (1.5 * Math.sin(rayAngle)) ** 2));
    const passRatio = (1 - fresnel) / 0.96 * (1 - (1 - exitCos) ** 5) * bulk ** (1 / Math.cos(rayAngle) - 1);
    return { sin, cos, drift: 72 * Math.tan(rayAngle), fresnel, passRatio };
  });
  const halfLength = Math.hypot(-0.375, -0.649519, 1.661438);
  const hx = -0.375 / halfLength, hy = -0.649519 / halfLength, hz = 1.661438 / halfLength;
  let base: Uint8ClampedArray | null = null, smoked: Uint8ClampedArray | null = null;
  let output: ImageData | null = null, previousTop = 0, scaleX = 1, scaleY = 1;
  const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

  function prepare(width: number, height: number, cssW: number, cssH: number) {
    const image = getImage();
    const srcW = image ? ((image as HTMLImageElement).naturalWidth || (image as HTMLCanvasElement).width) : 0;
    const srcH = image ? ((image as HTMLImageElement).naturalHeight || (image as HTMLCanvasElement).height) : 0;
    if (!image || !srcW) { base = null; return; }
    canvas.width = width; canvas.height = height;
    background.width = width; background.height = height;
    scaleX = width / cssW; scaleY = height / cssH;
    const cover = Math.max(cssW / srcW, cssH / srcH);
    const iw = srcW * cover, ih = srcH * cover;
    source!.drawImage(image, (cssW - iw) * scaleX / 2, (cssH - ih) * scaleY / 2, iw * scaleX, ih * scaleY);
    const shade = source!.createLinearGradient(0, 0, 0, height);
    for (const [stop, color] of [[0, "#0b110ee8"], [0.16, "#0b120d1c"], [0.38, "transparent"], [0.72, "#080c0a24"], [1, "#070907a8"]] as [number, string][]) shade.addColorStop(stop, color);
    source!.fillStyle = shade;
    source!.fillRect(0, 0, width, height);
    try { base = source!.getImageData(0, 0, width, height).data; }
    catch { base = new Uint8ClampedArray(width * height * 4); }
    smoked = new Uint8ClampedArray(base.length);
    for (let i = 0; i < base.length; i += 4) {
      const gray = base[i] * 0.2126 + base[i + 1] * 0.7152 + base[i + 2] * 0.0722;
      for (let c = 0; c < 3; c++) {
        const terrainColor = clamp(gray + 1.8 * (base[i + c] - gray), 0, 255);
        base[i + c] = (c === 2 ? 8 : 5) * 0.88 + 0.12 * terrainColor;
        smoked[i + c] = toDisplay(smokeFloor[c] + transmission * (light[Math.round(terrainColor)] - smokeFloor[c]));
      }
      smoked[i + 3] = base[i + 3] = 255;
    }
    output = context!.createImageData(width, height);
    previousTop = 0;
  }

  function render(scene: LensScene) {
    const { cssW, cssH, shell, panel, thumb, radii, railEnds, railY } = scene;
    // 2x device backing: the old 1x cap was the CPU path's share of the
    // "clunky" stepping. Full 3x is not sustainable for a per-pixel JS
    // loop, so the fallback caps at 2x (the GL path runs full DPR).
    const ratio = Math.min(2, 1440 / cssW, 2500 / cssH);
    const width = Math.max(1, Math.round(cssW * ratio)), height = Math.max(1, Math.round(cssH * ratio));
    if (!base || canvas.width !== width || canvas.height !== height || scaleX !== width / cssW || scaleY !== height / cssH) {
      prepare(width, height, cssW, cssH);
    }
    if (!base || !smoked || !output) return;
    const newTop = panel[3] ? 0 : clamp(Math.floor(shell[1] * scaleY) - 1, 0, height - 1);
    const dirtyTop = Math.min(newTop, previousTop);
    const out = output.data;
    out.fill(0, dirtyTop * width * 4);
    const sample = (material: Uint8ClampedArray, x: number, y: number, c: number) => {
      x = clamp(x, 0, width - 1); y = clamp(y, 0, height - 1);
      const x0 = Math.floor(x), y0 = Math.floor(y);
      const i = 4 * (y0 * width + x0) + c, j = y0 + 1 < height ? i + width * 4 : i;
      const step = x0 + 1 < width ? 4 : 0;
      const fx = x - x0, fy = y - y0;
      return (material[i] + fx * (material[i + step] - material[i])) * (1 - fy) + (material[j] + fx * (material[j + step] - material[j])) * fy;
    };

    function shape(box: number[], topRadius: number, bottomRadius: number, kind: string) {
      const [left, top, w, h] = box;
      if (w <= 0 || h <= 0) return;
      const hw = w / 2, hh = h / 2, cx = left + hw, cy = top + hh;
      const bevel = clamp(0.16 * Math.min(w, h), 2, 44), limit = Math.min(20, bevel * 0.65);
      const isThumb = kind === "thumb";
      const isShell = kind === "shell";
      const gain = isThumb ? 0.58 : 0.47;
      const material = isShell ? smoked! : base!;
      const lowY = clamp(Math.ceil(top * scaleY - 0.5), 0, height);
      const highY = clamp(Math.ceil((top + h) * scaleY - 0.5), 0, height);
      if (highY <= lowY) return;
      for (let py = lowY; py < highY; py++) {
        const y = (py + 0.5) / scaleY, dy = y - cy;
        const radius = Math.min(hw, hh, dy < 0 ? topRadius : bottomRadius);
        const qy = Math.abs(dy) - hh + radius, oy = Math.max(0, qy);
        const inset = oy > 0 ? radius - Math.sqrt(Math.max(0, radius * radius - oy * oy)) : 0;
        const x0 = clamp(Math.ceil((left + inset) * scaleX - 0.5), 0, width);
        const x1 = clamp(Math.ceil((left + w - inset) * scaleX - 0.5), 0, width);
        if (x1 <= x0) continue;
        const start = (py * width + x0) * 4, end = (py * width + x1) * 4;
        out.set(material.subarray(start, end), start);
        const skip = !isThumb && hh - Math.abs(dy) > bevel;
        const midLeft = Math.ceil((left + radius + bevel) * scaleX);
        const midRight = Math.floor((left + w - radius - bevel) * scaleX);
        for (let px = x0; px < x1; px++) {
          if (skip && midRight > midLeft && px === midLeft) { px = midRight - 1; continue; }
          const x = (px + 0.5) / scaleX, dx = x - cx;
          const qx = Math.abs(dx) - hw + radius, ox = Math.max(0, qx);
          const corner = Math.hypot(ox, oy);
          const depth = radius - corner - Math.min(Math.max(qx, qy), 0);
          const k = (py * width + px) * 4;
          let bx = 0, by = 0, shine = 0, dark = 1;
          if (depth < bevel) {
            const nx = (corner ? ox / corner : Number(qx > qy)) * Math.sign(dx);
            const ny = (corner ? oy / corner : Number(qy >= qx)) * Math.sign(dy);
            const m = model[clamp(Math.round((1 - depth / bevel) * 256), 0, 256)];
            const shift = limit * (1 - Math.exp(-m.drift / limit));
            bx = -nx * shift; by = -ny * shift;
            const facing = Math.max(0, (nx * hx + ny * hy) * m.sin + hz * m.cos);
            const side = clamp(0.5 + 0.5 * (nx * -0.375 + ny * -0.649519) / 0.75, 0, 1);
            shine = gain * (0.28 * facing ** 24 * Math.min(1, m.sin * 4) + 0.23 * m.fresnel * (0.15 + 0.85 * side) * m.sin);
            dark -= 0.16 * (1 - side) * m.sin;
            // Same seam rule as the GL path: no rim light in the
            // shell's top 12px, where the DOM colour bar rides.
            if (isShell) shine *= clamp((y - top - 2) / 10, 0, 1);
            out[k] = sample(material, px + bx * scaleX * 1.0425, py + by * scaleY * 1.0425, 0);
            out[k + 1] = sample(material, px + bx * scaleX, py + by * scaleY, 1);
            out[k + 2] = sample(material, px + bx * scaleX * 0.9575, py + by * scaleY * 0.9575, 2);
            if (!isThumb) out[k + 3] = 255 * clamp(depth * Math.min(scaleX, scaleY), 0, 1);
            if (isShell) {
              for (let c = 0; c < 3; c++) {
                const through = smokeFloor[c] + m.passRatio * (light[out[k + c]] - smokeFloor[c]);
                const reflected = light[Math.round(studioWhite[c] * shine)];
                out[k + c] = toDisplay(through * dark + reflected);
              }
            }
          }
          if (isShell) continue;
          if (isThumb) {
            const line = y + by - (top + h * 0.18 + (x + bx) * 0.023);
            shine += (1 - shine) * (0.018 * Math.exp(-line * line / 1.8) + 0.008 * Math.exp(-line * line / 18));
            if (x + bx >= railEnds[0] && x + bx <= railEnds[1]) {
              const stripe = clamp((1.4 - Math.abs(y + by - railY)) / 1.0, 0, 1);
              out[k] += 33 * stripe; out[k + 1] += 38 * stripe; out[k + 2] += 38 * stripe;
            }
          }
          const weight = (1 - shine) * dark;
          out[k] = out[k] * weight + shine * 248; out[k + 1] = out[k + 1] * weight + shine * 251; out[k + 2] = out[k + 2] * weight + shine * 255;
        }
      }
    }
    shape(panel, 0, 0, "panel");
    shape(shell, radii[0], radii[1], "shell");
    const railStart = clamp(Math.ceil(railEnds[0] * scaleX), 0, width), railEnd = clamp(Math.floor(railEnds[1] * scaleX), 0, width);
    for (let y = clamp(Math.floor((railY - 1) * scaleY), 0, height); y < Math.min(height, Math.ceil((railY + 1) * scaleY)); y++) {
      const face = 33; // the prototype's track line: flat white at 13%
      for (let x = railStart; x < railEnd; x++) {
        const i = (y * width + x) * 4;
        out[i] = face; out[i + 1] = face; out[i + 2] = face;
      }
    }
    shape(thumb, thumb[3] / 2, thumb[3] / 2, "thumb");
    context!.putImageData(output, 0, 0, 0, dirtyTop, width, height - dirtyTop);
    previousTop = newTop;
  }

  return { render, invalidate() { base = null; } };
}

export interface KeyLensHandle {
  setImage(img: HTMLImageElement | null): void;
  /* Live feed: the MapLibre canvas itself, handed in from inside the
     map's render event while the camera is moving. Each call uploads
     the frame the map just drew, so the glass stays registered to the
     live background instead of the last moveend snapshot. */
  setLiveCanvas(canvas: HTMLCanvasElement | null): void;
  refresh(): void;
  destroy(): void;
}

export interface KeyLensElements {
  canvas: HTMLCanvasElement;
  root: HTMLElement; // the .phone frame — the coordinate space
  shell: HTMLElement; // the .mdock shell
  thumb: () => HTMLElement | null;
  rail: () => HTMLElement | null;
  onReadyChange: (ready: boolean) => void;
}

const EMPTY = [0, 0, 0, 0];

export function mountKeyLens({ canvas, root, shell, thumb, rail, onReadyChange }: KeyLensElements): KeyLensHandle {
  const transmission = Number(getComputedStyle(shell).getPropertyValue("--glass-transmission").trim()) || 0.11;
  const reduced = window.matchMedia("(prefers-reduced-transparency: reduce)");
  let image: HTMLImageElement | null = null;
  let imageDirty = false;
  /* Live feed state. The texture holds whichever source was fed most
     recently: the live canvas while the camera moves, the settled
     snapshot once App re-captures at moveend. */
  let liveCanvas: HTMLCanvasElement | null = null;
  let liveLoaded = false;
  let liveDirty = false;
  let activeSource: "image" | "live" = "image";
  let glRenderer: GlRenderer | null = null;
  let cpuRenderer: CpuRenderer | null = null;
  let mode: "webgl" | "canvas2d" | "css" | null = null;
  let failed = false;
  let pending = 0;
  let nextCpuDraw = 0;
  let previousGeometry = "";
  let ready = false;
  let destroyed = false;
  const runningTransitions = new Set<EventTarget>();

  function markReady(next: boolean) {
    if (ready === next) return;
    ready = next;
    canvas.dataset.ready = String(next);
    onReadyChange(next);
  }

  const originalCanvas = canvas;

  function useCanvas() {
    glRenderer = null;
    // A canvas that has already acquired a WebGL context cannot change its
    // context type. Swap the decorative element, keeping the UI untouched.
    const replacement = canvas.cloneNode(false) as HTMLCanvasElement;
    replacement.className = canvas.className;
    canvas.replaceWith(replacement);
    canvas = replacement;
    cpuRenderer = createCanvasRenderer(canvas, transmission, () =>
      activeSource === "live" && liveCanvas ? liveCanvas : image);
    failed = !cpuRenderer;
    mode = failed ? "css" : "canvas2d";
    previousGeometry = "";
    markReady(false);
    canvas.dataset.renderer = mode;
  }

  /* Upload the live canvas into the GL texture. Called synchronously
     from setLiveCanvas — i.e. from inside the map's render event, the
     documented window for reading its drawing buffer — and again from
     draw() as a catch-up when the renderer was created in between. */
  function uploadLiveTexture(): boolean {
    if (!glRenderer || !liveCanvas) return false;
    try {
      const gl = glRenderer.gl;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, liveCanvas);
      glRenderer.imageLoaded = true;
      liveLoaded = true;
      liveDirty = false;
      return true;
    } catch { return false; }
  }

  function draw(now: number) {
    pending = 0;
    if (destroyed) return;
    const rootBox = root.getBoundingClientRect();
    if (!rootBox.width || !rootBox.height || reduced.matches || failed) {
      if (ready) markReady(false);
      previousGeometry = "";
      return;
    }
    if (!glRenderer && !cpuRenderer && mode === null) {
      try { glRenderer = createGlRenderer(canvas, transmission); } catch { glRenderer = null; }
      if (glRenderer) { mode = "webgl"; canvas.dataset.renderer = "webgl"; }
      else useCanvas();
      if (failed) return;
    }
    if (glRenderer && activeSource === "live" && liveDirty) {
      // Catch-up upload (the synchronous upload in setLiveCanvas is the
      // usual path; this covers a renderer created after the last feed).
      if (!uploadLiveTexture()) { useCanvas(); if (failed) return; }
    }
    if (glRenderer && activeSource === "image" && image && imageDirty) {
      try {
        const gl = glRenderer.gl;
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
        glRenderer.imageLoaded = true;
        imageDirty = false;
      } catch { useCanvas(); if (failed) return; }
    }
    // The CPU shader samples an actual map source. Until one exists the
    // shell must keep its CSS glass; an empty canvas is transparent.
    if (cpuRenderer && !(activeSource === "live" ? liveCanvas : image?.naturalWidth)) {
      markReady(false);
      previousGeometry = "";
      return;
    }
    if (cpuRenderer && now < nextCpuDraw) { schedule(); return; }
    const relativeBox = (node: HTMLElement | null): number[] => {
      if (!node) return EMPTY;
      const b = node.getBoundingClientRect();
      return [b.left - rootBox.left, b.top - rootBox.top, b.width, b.height];
    };
    const dockBox = relativeBox(shell);
    const railBox = relativeBox(rail());
    const thumbBox = relativeBox(thumb());
    const style = getComputedStyle(shell);
    const radii = [parseFloat(style.borderTopLeftRadius) || 0, parseFloat(style.borderBottomLeftRadius) || 0];
    // The DOM rail already excludes both thumb-end insets.
    const railEnds = [railBox[0], railBox[0] + railBox[2]];
    const railY = railBox[1] + railBox[3] / 2;
    const scene: LensScene = {
      cssW: rootBox.width, cssH: rootBox.height, shell: dockBox, panel: EMPTY,
      thumb: thumbBox, radii, railEnds, railY,
    };
    if (cpuRenderer) {
      const geometry = JSON.stringify(scene);
      // A live frame re-renders even when the silhouettes are still:
      // the backdrop moved, not the glass. invalidate() makes prepare()
      // re-read the current source (the live canvas mid-pan).
      const liveFrame = activeSource === "live" && liveDirty;
      if (geometry !== previousGeometry || liveFrame) {
        if (liveFrame) { cpuRenderer.invalidate(); liveDirty = false; }
        cpuRenderer.render(scene);
        previousGeometry = geometry;
        nextCpuDraw = performance.now() + 30;
      }
    } else if (glRenderer) {
      const { gl, uniforms: u } = glRenderer;
      // Full device pixel ratio: the old 1.5x cap rendered the glass
      // at half the display's pixel density — the visible stepping
      // ("clunky") inside the chrome bands on a 3x phone.
      const ratio = window.devicePixelRatio || 1;
      const width = Math.max(1, Math.round(rootBox.width * ratio));
      const height = Math.max(1, Math.round(rootBox.height * ratio));
      if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
      gl.viewport(0, 0, width, height);
      gl.uniform2f(u.canvasSize, width, height);
      gl.uniform2f(u.cssSize, rootBox.width, rootBox.height);
      const srcW = activeSource === "live" && liveCanvas ? liveCanvas.width : image?.naturalWidth || rootBox.width;
      const srcH = activeSource === "live" && liveCanvas ? liveCanvas.height : image?.naturalHeight || rootBox.height;
      gl.uniform2f(u.mapSize, srcW, srcH);
      gl.uniform1f(u.haveMap, (activeSource === "live" ? liveLoaded : !!(image && glRenderer.imageLoaded)) ? 1 : 0);
      gl.uniform4fv(u.shell, dockBox);
      gl.uniform4fv(u.panel, EMPTY);
      gl.uniform4fv(u.thumb, thumbBox);
      gl.uniform2f(u.shellRadii, radii[0], radii[1]);
      gl.uniform2f(u.railEnds, railEnds[0], railEnds[1]);
      gl.uniform1f(u.railY, railY);
      gl.disable(gl.SCISSOR_TEST);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.SCISSOR_TEST);
      const top = Math.max(0, Math.floor(dockBox[1] * height / rootBox.height) - 1);
      gl.scissor(0, 0, width, Math.max(1, height - top));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (!ready) markReady(true);
    if (runningTransitions.size) schedule();
  }

  function schedule() {
    if (!pending && !destroyed) pending = requestAnimationFrame(draw);
  }

  const onContextLost = (event: Event) => { event.preventDefault(); useCanvas(); schedule(); };
  canvas.addEventListener("webglcontextlost", onContextLost);

  // Every update is event-driven. A short follow-up loop only tracks CSS
  // transitions that actually move or resize the optical silhouettes.
  const moving = () => [thumb(), rail(), shell];
  const watchTransition = (event: TransitionEvent) => {
    if (!moving().includes(event.target as HTMLElement)) return;
    if (!["left", "transform", "height", "grid-template-rows"].includes(event.propertyName)) return;
    if (event.type === "transitionrun") runningTransitions.add(event.target as EventTarget);
    else runningTransitions.delete(event.target as EventTarget);
    schedule();
  };
  for (const name of ["transitionrun", "transitionend", "transitioncancel"]) {
    shell.addEventListener(name, watchTransition as EventListener);
  }
  const changes = new MutationObserver(schedule);
  changes.observe(shell, { attributes: true, attributeFilter: ["data-detent", "data-dragging", "style"] });
  const railEl = rail();
  if (railEl) changes.observe(railEl, { attributes: true, attributeFilter: ["style", "data-swiping"] });
  let resizeObserver: ResizeObserver | null = null;
  if (typeof ResizeObserver === "function") {
    resizeObserver = new ResizeObserver(schedule);
    [root, shell, railEl, thumb()].forEach((n) => { if (n) resizeObserver!.observe(n); });
  } else {
    window.addEventListener("resize", schedule);
  }
  const onReducedChange = () => schedule();
  if (reduced.addEventListener) reduced.addEventListener("change", onReducedChange);
  schedule();

  return {
    setImage(img: HTMLImageElement | null) {
      if (img === image) return;
      image = img;
      imageDirty = true;
      // The settled snapshot retakes the texture from the live feed.
      activeSource = "image";
      if (cpuRenderer) cpuRenderer.invalidate();
      previousGeometry = "";
      schedule();
    },
    setLiveCanvas(next: HTMLCanvasElement | null) {
      liveCanvas = next;
      if (!next) {
        liveLoaded = false;
        liveDirty = false;
        if (activeSource === "live") activeSource = "image";
        schedule();
        return;
      }
      activeSource = "live";
      liveDirty = true;
      // Upload right here: this call arrives inside the map's render
      // event, the window where its drawing buffer is readable. The
      // scheduled draw then paints the shell from the fresh texture.
      // (If the GL renderer doesn't exist yet, draw() catches up.)
      if (glRenderer) uploadLiveTexture();
      else if (cpuRenderer) previousGeometry = "";
      schedule();
    },
    refresh: schedule,
    destroy() {
      destroyed = true;
      if (pending) cancelAnimationFrame(pending);
      changes.disconnect();
      resizeObserver?.disconnect();
      if (!resizeObserver) window.removeEventListener("resize", schedule);
      originalCanvas.removeEventListener("webglcontextlost", onContextLost);
      glRenderer?.gl.getExtension("WEBGL_lose_context")?.loseContext();
      for (const name of ["transitionrun", "transitionend", "transitioncancel"]) {
        shell.removeEventListener(name, watchTransition as EventListener);
      }
      if (reduced.removeEventListener) reduced.removeEventListener("change", onReducedChange);
    },
  };
}

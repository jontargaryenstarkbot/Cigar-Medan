// Procedural WebGL2 Ethereal Deli Mist & Volcanic Contour Shader
// Safely detects software WebGL (SwiftShader/llvmpipe) to render on-demand without CPU stall.

function isSoftwareWebGL(gl: WebGL2RenderingContext): boolean {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (ext) {
      const renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
      if (/swiftshader|llvmpipe|software|mesa offscreen|angle.*swiftshader/i.test(renderer)) {
        return true;
      }
    }
    const vendor = String(gl.getParameter(gl.RENDERER) || '');
    return /swiftshader|llvmpipe|software/i.test(vendor);
  } catch {
    return false;
  }
}

export function initDeliMistCanvas(canvas: HTMLCanvasElement | null): () => void {
  if (!canvas) return () => {};
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    powerPreference: 'low-power',
  });
  if (!gl) return () => {};

  const vsSource = `#version 300 es
  in vec2 a_pos;
  out vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }`;

  const fsSource = `#version 300 es
  precision highp float;
  in vec2 v_uv;
  out vec4 outColor;

  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec2 u_res;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float val = 0.0;
    float amp = 0.55;
    for (int i = 0; i < 4; i++) {
      val += amp * noise(p);
      p = p * 2.02 + vec2(1.7, 3.1);
      amp *= 0.5;
    }
    return val;
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    vec2 drift = vec2(u_time * 0.028, -u_time * 0.022);
    float mist1 = fbm(p * 1.9 + drift);
    float mist2 = fbm(p * 3.4 - drift * 0.8 + vec2(mist1 * 0.65));

    float contour = abs(fract((mist1 * 0.7 + mist2 * 0.3) * 7.5) - 0.5);
    float fineLine = smoothstep(0.475, 0.497, contour);

    vec2 mPos = (u_mouse - 0.5) * vec2(aspect, 1.0);
    float dist = length(p - mPos);
    float emberGlow = exp(-dist * dist * 2.2);

    vec3 obsidian = vec3(0.043, 0.039, 0.035);
    vec3 warmUmber = vec3(0.165, 0.125, 0.082);
    vec3 deliGold = vec3(0.784, 0.608, 0.329);

    vec3 col = mix(obsidian, warmUmber, smoothstep(0.28, 0.82, mist2) * 0.48);
    col = mix(col, deliGold, emberGlow * 0.14);
    col += deliGold * fineLine * 0.095;

    float vignette = smoothstep(1.35, 0.25, length(p * vec2(0.85, 1.0)));
    col *= mix(0.65, 1.0, vignette);

    outColor = vec4(col, 0.88);
  }`;

  const compile = (type: number, src: string): WebGLShader | null => {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };

  const prog = gl.createProgram();
  if (!prog) return () => {};
  const vs = compile(gl.VERTEX_SHADER, vsSource);
  const fs = compile(gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    gl.deleteProgram(prog);
    return () => {};
  }
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    gl.deleteProgram(prog);
    return () => {};
  }

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  );

  const aPos = gl.getAttribLocation(prog, 'a_pos');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');
  const uRes = gl.getUniformLocation(prog, 'u_res');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const softwareGl = isSoftwareWebGL(gl);
  const staticMode = prefersReduced || softwareGl;

  let mouseX = 0.62;
  let mouseY = 0.45;
  let targetX = 0.62;
  let targetY = 0.45;
  let rafId = 0;
  let disposed = false;

  const resize = () => {
    if (!canvas) return;
    const dpr = staticMode ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  };

  const start = performance.now();

  const drawFrame = (now: number) => {
    if (disposed) return;
    resize();
    mouseX += (targetX - mouseX) * 0.06;
    mouseY += (targetY - mouseY) * 0.06;

    const t = staticMode ? 4.2 : (now - start) * 0.001;

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(prog);
    gl.enableVertexAttribArray(aPos);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    gl.uniform1f(uTime, t);
    gl.uniform2f(uMouse, mouseX, mouseY);
    gl.uniform2f(uRes, canvas.width, canvas.height);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const renderLoop = (now: number) => {
    if (disposed) return;
    drawFrame(now);
    if (!staticMode) {
      rafId = requestAnimationFrame(renderLoop);
    }
  };

  const onPointerMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetX = (e.clientX - rect.left) / rect.width;
    targetY = 1.0 - (e.clientY - rect.top) / rect.height;
    if (staticMode) {
      mouseX = targetX;
      mouseY = targetY;
      drawFrame(performance.now());
    }
  };

  const onResize = () => {
    resize();
    if (staticMode) {
      drawFrame(performance.now());
    }
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });

  resize();
  if (staticMode) {
    drawFrame(performance.now());
  } else {
    rafId = requestAnimationFrame(renderLoop);
  }

  return () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', onResize);
  };
}

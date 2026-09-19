"use client";

import { useEffect, useRef } from "react";

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Shader creation failed.");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) || "Shader compile failed.";
    gl.deleteShader(shader);
    throw new Error(message);
  }
  return shader;
}

function ShaderDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
    if (!gl) return;

    const vertexSource = `
      attribute vec2 aPosition;
      varying vec2 vUv;

      void main() {
        vUv = (aPosition + 1.0) * 0.5;
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }
    `;

    const fragmentSource = `
      precision mediump float;

      varying vec2 vUv;
      uniform sampler2D uTexture;
      uniform float uTime;
      uniform vec2 uPointer;
      uniform float uHover;

      void main() {
        vec2 uv = vUv;
        vec2 delta = uv - uPointer;
        float dist = length(delta);
        float falloff = smoothstep(0.64, 0.0, dist);
        vec2 direction = normalize(delta + vec2(0.0001));
        float wave = sin(dist * 42.0 - uTime * 4.2) * 0.0065 * uHover * falloff;

        uv += direction * wave;

        float split = 0.0024 * uHover * falloff;
        float red = texture2D(uTexture, uv + direction * split).r;
        float green = texture2D(uTexture, uv).g;
        float blue = texture2D(uTexture, uv - direction * split).b;

        gl_FragColor = vec4(red, green, blue, 1.0);
      }
    `;

    let vertexShader: WebGLShader | null = null;
    let fragmentShader: WebGLShader | null = null;
    let program: WebGLProgram | null = null;

    try {
      vertexShader = compileShader(gl, gl.VERTEX_SHADER, vertexSource);
      fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
      const createdProgram = gl.createProgram();
      if (!createdProgram) return;
      program = createdProgram;
      gl.attachShader(program, vertexShader);
      gl.attachShader(program, fragmentShader);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    } catch {
      return;
    }

    if (!vertexShader || !fragmentShader || !program) return;

    const buffer = gl.createBuffer();
    if (!buffer) return;

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    gl.useProgram(program);

    const positionLocation = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const timeLocation = gl.getUniformLocation(program, "uTime");
    const pointerLocation = gl.getUniformLocation(program, "uPointer");
    const hoverLocation = gl.getUniformLocation(program, "uHover");
    const textureLocation = gl.getUniformLocation(program, "uTexture");

    const texture = gl.createTexture();
    if (!texture) return;

    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);

    let ready = false;
    let disposed = false;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let hoverTarget = 0;
    let hover = 0;
    let animationFrame = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(rect.width * ratio));
      const height = Math.max(1, Math.round(rect.height * ratio));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const image = new Image();
    image.onload = () => {
      if (disposed) return;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.uniform1i(textureLocation, 0);
      ready = true;
      canvas.classList.add("isReady");
    };
    image.src = "/centers/gangnam.webp";

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(rect.width, 1)));
      pointerY = 1 - Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(rect.height, 1)));
    };

    const onPointerEnter = () => {
      hoverTarget = 1;
    };

    const onPointerLeave = () => {
      hoverTarget = 0;
      pointerX = 0.5;
      pointerY = 0.5;
    };

    const render = (time: number) => {
      resize();
      hover += (hoverTarget - hover) * 0.075;

      if (ready) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(program);
        gl.uniform1f(timeLocation, time * 0.001);
        gl.uniform2f(pointerLocation, pointerX, pointerY);
        gl.uniform1f(hoverLocation, hover);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      animationFrame = window.requestAnimationFrame(render);
    };

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerenter", onPointerEnter);
    canvas.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", resize);
    animationFrame = window.requestAnimationFrame(render);

    return () => {
      disposed = true;
      image.onload = null;
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerenter", onPointerEnter);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animationFrame);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, []);

  return (
    <div className="motionLabShaderStage">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="motionLabShaderFallback" src="/centers/gangnam.webp" alt="" />
      <canvas ref={canvasRef} aria-label="WebGL 이미지 왜곡 데모" />
      <span>MOVE POINTER</span>
    </div>
  );
}

function LiquidDemo() {
  return (
    <div className="motionLabLiquidStage">
      <svg className="motionLabFilterDefs" aria-hidden="true">
        <filter id="motion-lab-liquid">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.02" numOctaves="2" seed="7" result="noise">
            <animate
              attributeName="baseFrequency"
              dur="5.5s"
              values="0.006 0.02;0.012 0.028;0.006 0.02"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="8" xChannelSelector="R" yChannelSelector="G">
            <animate attributeName="scale" dur="4.8s" values="4;16;4" repeatCount="indefinite" />
          </feDisplacementMap>
        </filter>
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/programs/music.webp" alt="음악치료 프로그램 이미지" />
      <div className="motionLabLiquidGlass">
        <span>SVG DISPLACEMENT</span>
        <strong>Liquid surface</strong>
      </div>
    </div>
  );
}

function SliceDemo() {
  const positions = ["0%", "20%", "40%", "60%", "80%", "100%"];

  return (
    <div className="motionLabSliceStage" aria-label="CSS slice transition 데모">
      {positions.map((position, index) => (
        <span
          key={position}
          style={{
            backgroundImage: 'url("/programs/art.webp")',
            backgroundSize: "600% 100%",
            backgroundPosition: `${position} center`,
            transitionDelay: `${index * 38}ms`
          }}
        />
      ))}
      <div className="motionLabSliceCaption">
        <span>CSS MASK / SLICE</span>
        <strong>Editorial reveal</strong>
      </div>
    </div>
  );
}

export function MotionLabClient() {
  return (
    <section className="motionLabGrid">
      <article className="motionLabDemo">
        <div className="motionLabMeta">
          <span>LEVEL 01</span>
          <strong>CSS Slice / Mask</strong>
          <p>가장 가볍습니다. 이미지 전환이나 섹션 진입에 사용하기 좋고 성능 리스크가 거의 없습니다.</p>
        </div>
        <SliceDemo />
      </article>

      <article className="motionLabDemo">
        <div className="motionLabMeta">
          <span>LEVEL 02</span>
          <strong>SVG Liquid Distortion</strong>
          <p>이미지 표면 자체가 흐르는 느낌입니다. Hero나 특정 캠페인 이미지처럼 제한된 위치에 사용하는 편이 적합합니다.</p>
        </div>
        <LiquidDemo />
      </article>

      <article className="motionLabDemo motionLabDemoWide">
        <div className="motionLabMeta">
          <span>LEVEL 03</span>
          <strong>WebGL Shader</strong>
          <p>포인터 주변에 실제 픽셀 왜곡과 미세한 chromatic split을 계산합니다. 가장 Awwwards에 가까운 대신 제한적으로 쓰는 편이 좋습니다.</p>
        </div>
        <ShaderDemo />
      </article>
    </section>
  );
}

import { fitCanvas, onceVisible, reducedMotion, whileVisible } from './motion';

/** A picture made of dots. `strength` has one byte per cell, and 0 leaves the cell empty. */
export interface DotPicture {
  cols: number;
  rows: number;
  strength: Uint8Array;
}

const VERTEX = `
attribute vec2 home;
attribute float strength;
attribute float seed;
uniform vec2 grid;
uniform vec2 pointer;
uniform float push;
uniform float cell;
uniform float time;
uniform float arrival;
varying float glow;

void main() {
  // Each dot flies in from its own direction and lands at its own time.
  float land = clamp(arrival * 1.7 - seed * 0.7, 0.0, 1.0);
  float left = pow(1.0 - land, 4.0);
  float angle = seed * 40.0 + left * 2.5;
  vec2 position = home + vec2(cos(angle), sin(angle)) * left * grid.x * (0.35 + seed * 0.6);

  // Dots move away from the pointer and grow around it.
  vec2 away = position - pointer;
  float distance = length(away);
  float force = push * exp(-distance * distance / (grid.x * 1.1));
  position += away / max(distance, 0.001) * force * grid.x * 0.028;

  float wave = 1.0 + 0.1 * sin(length(home - grid * 0.5) * 0.16 - time * 1.4);
  glow = force;
  gl_Position = vec4(position / grid * 2.0 - 1.0, 0.0, 1.0);
  gl_Position.y *= -1.0;
  gl_PointSize = cell * sqrt(strength) * wave * (1.0 + force * 0.35) * (0.25 + 0.75 * land);
}`;

const FRAGMENT = `
precision mediump float;
uniform vec3 color;
uniform vec3 accent;
varying float glow;

void main() {
  float edge = length(gl_PointCoord - 0.5);
  float alpha = 1.0 - smoothstep(0.42, 0.5, edge);
  gl_FragColor = vec4(mix(color, accent, clamp(glow * 1.1, 0.0, 1.0)), 1.0) * alpha;
}`;

function program(gl: WebGLRenderingContext): WebGLProgram | null {
  const result = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(result, shader);
  }
  gl.linkProgram(result);
  return gl.getProgramParameter(result, gl.LINK_STATUS) ? result : null;
}

/** Draws the picture and lets the pointer move its dots. Returns false when WebGL is not available. */
export function drawDots(canvas: HTMLCanvasElement, { cols, rows, strength }: DotPicture): boolean {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  const shaders = gl && program(gl);
  if (!gl || !shaders) return false;

  const values: number[] = [];
  strength.forEach((value, index) => {
    if (value > 0) values.push((index % cols) + 0.5, Math.floor(index / cols) + 0.5, value / 255, Math.random());
  });
  gl.useProgram(shaders);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(values), gl.STATIC_DRAW);
  [['home', 2, 0], ['strength', 1, 8], ['seed', 1, 12]].forEach(([name, size, offset]) => {
    const location = gl.getAttribLocation(shaders, name as string);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size as number, gl.FLOAT, false, 16, offset as number);
  });
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const uniform = (name: string) => gl.getUniformLocation(shaders, name);
  const places = { pointer: uniform('pointer'), push: uniform('push'), time: uniform('time'), arrival: uniform('arrival') };
  gl.uniform2f(uniform('grid'), cols, rows);
  gl.uniform3f(uniform('color'), 1, 1, 1);
  gl.uniform3f(uniform('accent'), 1, 0.85, 0.24);

  const still = reducedMotion.matches;
  const pointer = { x: cols / 2, y: rows / 2, push: 0 };
  const target = { ...pointer };
  let started = still;
  let arrival = still ? 1 : 0;

  const paint = (time: number) => {
    gl.uniform2f(places.pointer, pointer.x, pointer.y);
    gl.uniform1f(places.push, pointer.push);
    gl.uniform1f(places.time, time);
    gl.uniform1f(places.arrival, arrival);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, values.length / 4);
  };

  fitCanvas(canvas, () => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(uniform('cell'), canvas.width / cols);
    paint(0);
  });
  if (still) return true;

  const area = canvas.closest('section, footer') ?? canvas;
  area.addEventListener('pointermove', (event) => {
    const { clientX, clientY } = event as PointerEvent;
    const box = canvas.getBoundingClientRect();
    target.x = ((clientX - box.left) / box.width) * cols;
    target.y = ((clientY - box.top) / box.height) * rows;
    if (target.push === 0) Object.assign(pointer, { x: target.x, y: target.y });
    target.push = 1;
  });
  area.addEventListener('pointerleave', () => (target.push = 0));

  onceVisible(canvas, () => (started = true), 0.2);
  whileVisible(canvas, (time, delta) => {
    if (started) arrival = Math.min(arrival + delta / 1.9, 1);
    const follow = 1 - Math.exp(-delta * 9);
    pointer.x += (target.x - pointer.x) * follow;
    pointer.y += (target.y - pointer.y) * follow;
    pointer.push += (target.push - pointer.push) * follow;
    paint(time);
  });
  return true;
}

export function decodePicture({ cols, rows, dots }: { cols: number; rows: number; dots: string }): DotPicture {
  return { cols, rows, strength: Uint8Array.from(atob(dots), (char) => char.charCodeAt(0)) };
}

/** Samples a word set in the display typeface into a grid of dots. */
export async function wordPicture(word: string, cols: number): Promise<DotPicture> {
  const font = '400 100px "Special Gothic Expanded One"';
  await document.fonts.load(font, word);
  const ruler = document.createElement('canvas').getContext('2d')!;
  ruler.font = font;
  const { width, actualBoundingBoxAscent: ascent, actualBoundingBoxDescent: descent } = ruler.measureText(word);
  const size = (cols - 4) / width;
  const rows = Math.ceil((ascent + descent) * size) + 4;

  // Draw four times larger and average, so the edges get smaller dots.
  const canvas = Object.assign(document.createElement('canvas'), { width: cols * 4, height: rows * 4 });
  const context = canvas.getContext('2d', { willReadFrequently: true })!;
  context.scale(4 * size, 4 * size);
  context.font = font;
  context.fillText(word, 2 / size, ascent + 2 / size);
  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  const strength = new Uint8Array(cols * rows);
  for (let y = 0; y < rows * 4; y += 1) {
    for (let x = 0; x < cols * 4; x += 1) {
      strength[Math.floor(y / 4) * cols + Math.floor(x / 4)] += data[(y * cols * 4 + x) * 4 + 3] / 17;
    }
  }
  return { cols, rows, strength };
}

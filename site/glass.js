// What the glass does to a colour, worked out as the stylesheet says: for the
// figures on the start pages of GlassKit and GlassKit Elements. The same file
// lies in both repositories; keep the two alike.
import { isGerman } from './site.js';

const FILTERS = {
  contrast: (rgb, n) => rgb.map(c => (c - 127.5) * n + 127.5),
  brightness: (rgb, n) => rgb.map(c => c * n),
  saturate([r, g, b], n) { const grey = 0.213 * r + 0.715 * g + 0.072 * b; return [r, g, b].map(c => grey + (c - grey) * n); },
};
const clamp = rgb => rgb.map(c => Math.min(255, Math.max(0, c)));
const light = rgb => {
  const [r, g, b] = rgb.map(c => { const v = c / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const numbers = text => (text.match(/[\d.]+/g) ?? []).map(Number);

/** A colour under the glass: its filters one after the other, then its white. */
export function through(rgb, filters = '', white = 0) {
  let seen = rgb;
  for (const [, name, amount] of filters.matchAll(/(contrast|brightness|saturate)\(([\d.]+)\)/g)) seen = clamp(FILTERS[name](seen, Number(amount)));
  return seen.map(c => c * (1 - white) + 255 * white);
}

/** How much white a background lays over it: the middle of what its gradient names. */
export function whiteOf(background) {
  const all = [...background.matchAll(/(?:rgba\(255, 255, 255,|srgb 1 1 1 \/) ?([\d.]+)\)/g)].map(match => Number(match[1]));
  return all.length ? all.reduce((a, b) => a + b, 0) / all.length : 0;
}

/** The contrast of a text on a colour: "rgb(15, 31, 42)", "rgba(255, 255, 255, 0.9)". */
export function contrast(ground, ink) {
  const [r, g, b, alpha = 1] = typeof ink === 'string' ? numbers(ink) : ink;
  const [lighter, darker] = [light(ground), light([r, g, b].map((c, i) => c * alpha + ground[i] * (1 - alpha)))].sort((m, n) => n - m);
  return (lighter + 0.05) / (darker + 0.05);
}
export const inWords = value => `${value.toLocaleString(isGerman ? 'de' : 'en', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} : 1`;

/** A photo of the website in so many pixels: { data, width, height }. The fewer, the more it is blurred. */
export function photo(path, width, height) {
  return new Promise((done, fail) => {
    const image = new Image();
    image.onload = () => {
      const canvas = Object.assign(document.createElement('canvas'), { width, height }), context = canvas.getContext('2d', { willReadFrequently: true });
      context.imageSmoothingQuality = 'high';
      context.drawImage(image, 0, 0, width, height);
      done(context.getImageData(0, 0, width, height));
    };
    image.onerror = fail;
    image.src = new URL(path, import.meta.url).href;
  });
}
/** The colours of a part of it, [x, y, width, height]. */
export function colors({ data, width }, [x, y, w, h]) {
  const all = [];
  for (let j = y; j < y + h; j += 1) for (let i = x; i < x + w; i += 1) { const at = (j * width + i) * 4; all.push([data[at], data[at + 1], data[at + 2]]); }
  return all;
}
export const middle = (pixels, part) => { const all = colors(pixels, part); return [0, 1, 2].map(i => all.reduce((sum, rgb) => sum + rgb[i], 0) / all.length); };

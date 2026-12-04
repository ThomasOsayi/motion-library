/* Pattern: svg-texture (see PATTERNS.md). No dependencies (pairs with three's CanvasTexture).
   Turns generated SVG markup and/or canvas-2D drawing into bitmaps you can upload as WebGL textures,
   so a whole illustrated world can ship as code instead of image files. Jobs run through a small
   queue (default 3 at a time) and report progress, which makes a real preloader bar. Web fonts do not
   load inside SVG-as-image, so lettering goes in the `draw` callback (canvas text sees page fonts).

   const tex = makeTextureQueue({ onProgress: (p) => bar.style.transform = `scaleX(${p})` });
   const canvas = await tex.add({ w: 1024, h: 512, svg: "<svg ...>", draw: (ctx, w, h) => ctx.fillText(...) });
   new THREE.CanvasTexture(canvas); */

export type TexJob = { w: number; h: number; svg?: string; draw?: (ctx: CanvasRenderingContext2D, w: number, h: number) => void; bg?: string };

export function svgToImage(svg: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const img = new Image();
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    img.onload = () => { URL.revokeObjectURL(url); res(img); };
    img.onerror = (e) => { URL.revokeObjectURL(url); rej(e); };
    img.src = url;
  });
}

export async function rasterize(job: TexJob): Promise<HTMLCanvasElement> {
  const c = document.createElement("canvas");
  c.width = Math.max(2, Math.round(job.w)); c.height = Math.max(2, Math.round(job.h));
  const ctx = c.getContext("2d")!;
  if (job.bg) { ctx.fillStyle = job.bg; ctx.fillRect(0, 0, c.width, c.height); }
  if (job.svg) { try { const img = await svgToImage(job.svg); ctx.drawImage(img, 0, 0, c.width, c.height); } catch { /* keep going with a blank layer */ } }
  if (job.draw) job.draw(ctx, c.width, c.height);
  return c;
}

export function makeTextureQueue(o: { concurrency?: number; onProgress?: (p: number, done: number, total: number) => void } = {}) {
  const max = o.concurrency ?? 3;
  let running = 0, done = 0, total = 0;
  const waiting: (() => void)[] = [];
  const pump = () => { while (running < max && waiting.length) { running++; waiting.shift()!(); } };
  function add(job: TexJob): Promise<HTMLCanvasElement> {
    total++;
    o.onProgress?.(done / total, done, total);
    return new Promise((res) => {
      waiting.push(async () => {
        const c = await rasterize(job);
        running--; done++;
        o.onProgress?.(done / total, done, total);
        res(c); pump();
      });
      pump();
    });
  }
  return { add, get progress() { return total ? done / total : 1; } };
}

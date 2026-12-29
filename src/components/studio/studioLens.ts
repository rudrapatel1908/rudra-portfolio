// Inverse refraction map of a rounded slab. Only regenerated when its dimensions change.
export function refract(panel: HTMLElement) {
  let lensSize = "";
  const clamp = (x: number) => Math.min(1, Math.max(0, x));
  const ease = (x: number) => 1 - (1 - x) ** 3;
  function lens() {
    const w = panel.offsetWidth,
      h = panel.offsetHeight,
      r = parseFloat(getComputedStyle(panel).borderRadius);
    if (!w || !h || lensSize === w + "x" + h) return;
    if (
      !("chrome" in window) ||
      !CSS.supports("backdrop-filter", "url(#panel-glass)")
    )
      return;
    lensSize = w + "x" + h;
    const map = document.createElement("canvas");
    map.width = w;
    map.height = h;
    const g = map.getContext("2d");
    if (!g) return;
    const pixels = g.createImageData(w, h),
      data = pixels.data;
    for (let i = 0; i < w * h; i++) {
      const x = (i % w) + 0.5 - w / 2,
        y = Math.floor(i / w) + 0.5 - h / 2;
      const a = Math.abs(x) - w / 2 + r,
        b = Math.abs(y) - h / 2 + r;
      const ax = Math.max(a, 0),
        by = Math.max(b, 0),
        len = Math.hypot(ax, by);
      const depth = r - len - Math.min(0, Math.max(a, b));
      const nx = Math.sign(x) * (len ? ax / len : +(a > b)),
        ny = Math.sign(y) * (len ? by / len : +(b >= a));
      const q = clamp(1 - depth / 23),
        slope = Math.asin(q * 0.983);
      const bend = 19 * Math.tan(slope - Math.asin(Math.sin(slope) / 1.47));
      data[4 * i] = 127.5 - (127.5 * (nx * bend + x * 0.019)) / 24;
      data[4 * i + 1] = 127.5 - (127.5 * (ny * bend + y * 0.019)) / 24;
      data[4 * i + 2] = 255 * ease(clamp(depth / 28));
      data[4 * i + 3] = 255;
    }
    g.putImageData(pixels, 0, 0);
    const fe = document.getElementById("distortion");
    if (!fe) return;
    fe.setAttribute("width", String(w));
    fe.setAttribute("height", String(h));
    fe.setAttribute("href", map.toDataURL());
    panel.classList.add("optical");
  }
  const observer = new ResizeObserver(lens);
  observer.observe(panel);
  lens();
  return () => observer.disconnect();
}

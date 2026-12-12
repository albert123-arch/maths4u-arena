const blue = "#225778", ink = "#173650", light = "#e4f2fb", shade = "#b6d7ed";
const width = 440;
const escape = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const fixed = n => Number(n.toFixed(2));
const pair = p => p.map(fixed).join(",");
const plus = ([x, y], [dx, dy]) => [x + dx, y + dy];
const line = ([x1, y1], [x2, y2], { color = blue, weight = 2.5, dash = false } = {}) =>
  `<line x1="${fixed(x1)}" y1="${fixed(y1)}" x2="${fixed(x2)}" y2="${fixed(y2)}" stroke="${color}" stroke-width="${weight}"${dash ? ' stroke-dasharray="6 4"' : ""}/>`;
const polygon = (points, fill = light) =>
  `<polygon points="${points.map(pair).join(" ")}" fill="${fill}" stroke="${blue}" stroke-width="2.5" stroke-linejoin="round"/>`;
const label = (x, y, value, size = 21) =>
  `<text x="${fixed(x)}" y="${fixed(y)}" text-anchor="middle" fill="${ink}" font-size="${size}" font-weight="600">${escape(value)}</text>`;
const dot = ([x, y], r = 4) => `<circle cx="${fixed(x)}" cy="${fixed(y)}" r="${r}" fill="${ink}"/>`;
const rad = angle => angle * Math.PI / 180;
const ray = (origin, radius, angle) => plus(origin, [radius * Math.cos(rad(angle)), -radius * Math.sin(rad(angle))]);

function squareMark([x, y], dx = 1, dy = -1) {
  return line([x + 10 * dx, y], [x + 10 * dx, y + 10 * dy], { weight: 1.8 })
    + line([x + 10 * dx, y + 10 * dy], [x, y + 10 * dy], { weight: 1.8 });
}

function arc(origin, radius, from, to, text, textRadius = radius + 25) {
  const [x, y] = ray(origin, textRadius, (from + to) / 2);
  return `<path d="M ${pair(ray(origin, radius, from))} A ${radius},${radius} 0 ${Number(Math.abs(to - from) > 180)} ${Number(to < from)} ${pair(ray(origin, radius, to))}" fill="none" stroke="${blue}" stroke-width="2"/>`
    + (text ? label(x, y + 6, text, 19) : "");
}

function canvas(drawing, description, { height = 276, schematic = false } = {}) {
  const caption = description + (schematic ? " Sketch, not to scale." : "");
  const note = schematic ? label(width / 2, height - 12, "Sketch, not to scale", 14) : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="description"><title id="description">${escape(caption)}</title><rect width="${width}" height="${height}" fill="#f8fbfe"/><g font-family="system-ui,sans-serif">${drawing}${note}</g></svg>\n`;
  return { svg, caption, height };
}

const regular = (n, centre, radius) => Array.from({ length: n }, (_, index) => ray(centre, radius, 90 - 360 * index / n));
const arrow = (x, y) => line([x - 7, y - 5], [x + 1, y]) + line([x + 1, y], [x - 7, y + 5]);
function prismDrawing(front, offset) {
  const rear = front.map(p => plus(p, offset));
  const faces = front.map(([x, y], i) => {
    const next = (i + 1) % front.length;
    const [u, v] = front[next];
    const facing = (u - x) * offset[1] - (v - y) * offset[0];
    return facing < 0 ? polygon([front[i], front[next], rear[next], rear[i]], i % 2 ? shade : "#edf7fd") : "";
  });
  return faces.join("") + polygon(front);
}

export { blue, light, shade, width, escape, fixed, pair, plus, line, polygon, label, dot, rad, ray, squareMark, arc, canvas, regular, arrow, prismDrawing };

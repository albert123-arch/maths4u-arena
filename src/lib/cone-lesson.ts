import { mensurationModels } from "./igcse-mensuration-model";

export const coneLessonId = "igcse-0580-mensuration-cones";
export const coneSteps = [
  ["section", "Which height matters?", 0, 5],
  ["workshop", "Fill it or cover it?", 5, 13],
  ["volume", "How many cones fill a cylinder?", 13, 20],
  ["net", "What becomes the sector radius?", 20, 25],
  ["example", "One cone, three measurements", 25, 35],
  ["cover", "Does the cover need a base?", 35, 45],
  ["independent", "Capacity and coating", 45, 55],
  ["exit", "Can you recover the height?", 55, 60],
] as const;

export const coneRules = {
  triangle: "\\ell^2=r^2+h^2",
  volume: "V=\\frac13\\pi r^2h",
  curved: "A_{\\rm curved}=\\pi r\\ell",
  total: "A_{\\rm total}=\\pi r\\ell+\\pi r^2",
};

export function measureCone(r: number, h: number) {
  const [slant, volume, curved, total] = mensurationModels.cones.evaluate({ r, h }).results;
  return { r, h, slant: slant.amount, volume: volume.amount, curved: curved.amount, total: total.amount,
    cylinder: Math.PI * r * r * h, sectorAngle: 360 * r / slant.amount };
}

// An isometric development. The generator has fixed length l. As the new
// cone widens, the occupied angle shrinks so that the rim still measures 2πr.
export function coneDevelopment(r: number, h: number, fraction: number, segments = 120) {
  const l = Math.hypot(r, h);
  const radius = r + (l - r) * fraction;
  const height = Math.sqrt(Math.max(0, l * l - radius * radius));
  const tilt = (15 + 75 * fraction) * Math.PI / 180;
  // Start off-axis so the cut cannot be mistaken for the perpendicular height.
  const azimuth = Math.PI / 5 * (1 - fraction) ** 3;
  return Array.from({ length: segments + 1 }, (_, i) => {
    const angle = Math.PI * (2 * i / segments - 1) * r / radius + azimuth;
    const x = radius * Math.sin(angle), z = radius * Math.cos(angle);
    return { x, y: height, z, screenY: height * Math.cos(tilt) + z * Math.sin(tilt) };
  });
}

export type ConeResponse = { correct: boolean; feedback: string };
export type ConeField = "open" | "closed" | "capacity" | "coating" | "height";

export type MensurationModel = keyof typeof mensurationModels;
type Values = Record<string, number>;
type Shape =
  | { kind: "line"; x: number; y: number; endX: number; endY: number; guide: boolean }
  | { kind: "text"; x: number; y: number; value: string }
  | { kind: "polygon"; points: string; highlight?: boolean }
  | { kind: "rectangle"; x: number; y: number; width: number; height: number }
  | { kind: "ellipse"; x: number; y: number; rx: number; ry: number; outline: boolean }
  | { kind: "path"; d: string };
type Result = { label: string; amount: number; unit?: string; pi?: true };
type Control = { key: string; label: string; initial: number } & (
  { min: number; max: number; step: number } | { options: readonly (readonly [number, string])[] }
);
type Model = {
  controls: Control[];
  ask: string;
  explain: string;
  figure: string;
  evaluate(values: Values): { shapes: Shape[]; results: Result[] };
};

const range = (key: string, label: string, min: number, max: number, initial: number, step = 1): Control =>
  ({ key, label, min, max, step, initial });
const choose = (key: string, label: string, options: readonly string[], initial: number): Control =>
  ({ key, label, options: options.map((text, i) => [i, text]), initial });
const length = (key: string, label: string, min: number, max: number, initial: number) =>
  range(key, label + " (cm)", min, max, initial);
const line = (x: number, y: number, endX: number, endY: number, guide = false): Shape =>
  ({ kind: "line", x, y, endX, endY, guide });
const label = (x: number, y: number, value: string | number): Shape => ({ kind: "text", x, y, value: String(value) });
const polygon = (...points: [number, number][]): Extract<Shape, { kind: "polygon" }> =>
  ({ kind: "polygon", points: points.map(point => point.join(",")).join(" ") });
const rectangle = (x: number, y: number, width: number, height: number): Shape => ({ kind: "rectangle", x, y, width, height });
const ellipse = (x: number, y: number, rx: number, ry: number, outline = false): Shape => ({ kind: "ellipse", x, y, rx, ry, outline });
const path = (d: string): Shape => ({ kind: "path", d });
const value = (label: string, amount: number, unit?: string): Result => ({ label, amount, unit });
const exactPi = (label: string, amount: number, unit: string): Result => ({ label, amount, unit, pi: true });
const pi = Math.PI;
const conversions = [
  { from: "km", to: "m", factor: 1000 }, { from: "m", to: "cm", factor: 100 },
  { from: "kg", to: "g", factor: 1000 }, { from: "cm", to: "m", factor: 0.01 },
  { from: "g", to: "kg", factor: 0.001 },
];

export const coreSectorAngles = [15,30,40,45,60,72,90,120,180] as const;

export const mensurationModels = {
  metric: {
    controls: [range("n", "Measurement", 1, 20, 7, 0.5), choose("type", "Conversion", conversions.map(({from,to}) => from + " → " + to), 1)],
    ask: "Predict the new numerical value. Is it larger or smaller?",
    explain: "The measured quantity stays the same when you change its unit.",
    figure: "The same measurement expressed in two metric units",
    evaluate({ n, type }) {
      const { from, to, factor } = conversions[type];
      return { shapes: [line(65,114,355,114),line(65,100,65,128),line(355,100,355,128),
        label(210,84,n + " " + from),label(210,151,"Target unit: " + to)],
        results: [value("Multiplier",factor),value("Equivalent measurement",n*factor,to)] };
    },
  },
  units: {
    controls: [{ key:"power",label:"Dimension",initial:2,options:[[1,"Length"],[2,"Area"],[3,"Volume"]] },
      { key:"factor",label:"Linear conversion factor",initial:10,options:[[10,"10"],[100,"100"],[1000,"1000"]] }],
    ask: "How many smaller units fit into one larger unit?",
    explain: "Use the length factor once for each dimension. For example, 1 square metre is 10,000 square centimetres and 1 cubic metre is 1,000 litres.",
    figure: "Length, area or volume marked along each independent dimension",
    evaluate({ power, factor }) {
      const shapes = [line(128,165,268,165),label(198,187,factor)];
      if (power > 1) shapes.push(rectangle(128,35,140,130),label(111,105,factor));
      if (power > 2) shapes.push(polygon([128,35],[175,10],[315,10],[268,35]),polygon([268,35],[315,10],[315,140],[268,165]),label(312,169,factor));
      return { shapes, results: [value("Linear factor",factor),value("Conversion factor",factor**power)] };
    },
  },
  triangle: {
    controls: [length("b", "Base", 2, 18, 10), length("h", "Perpendicular height", 2, 12, 7)],
    ask: "Compare the triangle with the rectangle. What happens to both areas when the height doubles?",
    explain: "A diagonal splits a rectangle into two congruent triangles. One triangle has half the area.",
    figure: "Right triangle occupying half of a rectangle with the same base and height",
    evaluate({ b, h }) {
      const scale = Math.min(250 / b, 135 / h);
      const width = b * scale, height = h * scale;
      const x = 210 - width / 2, y = 182 - height;
      return {
        shapes: [rectangle(x, y, width, height), polygon([x,y],[x,182],[x + width,182]),
          label(210,205,b), label(x - 20,y + height / 2,h)],
        results: [value("Rectangle area", b * h, "cm²"), value("Triangle area", b * h / 2, "cm²")],
      };
    },
  },
  "split-area": {
    controls: [choose("cut", "Cut direction", ["No cut", "Vertical", "Horizontal"], 0)],
    ask: "Choose a cut. Count the squares in each rectangle, then add the two areas. Try the other cut. Does the total change?",
    explain: "Each cut covers the same squares. The two rectangles can have different areas, but their total stays the same.",
    figure: "An L-shaped piece of card with an 8-square-wide base, 6-square height and a 3-by-2-square corner removed",
    evaluate({ cut }) {
      const left = 90, top = 31, cell = 30, width = 8, height = 6;
      const notchWidth = 3, notchHeight = 2, insideX = width - notchWidth;
      const x = (column: number) => left + column * cell;
      const y = (row: number) => top + row * cell;
      const shapes: Shape[] = [polygon([x(0), y(0)], [x(insideX), y(0)], [x(insideX), y(notchHeight)],
        [x(width), y(notchHeight)], [x(width), y(height)], [x(0), y(height)])];
      for (let column = 1; column < width; column++) {
        if (column === insideX && cut === 1) continue;
        shapes.push(line(x(column), y(column < insideX ? 0 : notchHeight), x(column), y(height)));
      }
      for (let row = 1; row < height; row++) {
        if (row === notchHeight && cut === 2) continue;
        shapes.push(line(x(0), y(row), x(row <= notchHeight ? insideX : width), y(row)));
      }
      if (cut === 1) shapes.push(line(x(insideX), y(notchHeight), x(insideX), y(height), true));
      if (cut === 2) shapes.push(line(x(0), y(notchHeight), x(insideX), y(notchHeight), true));
      const results = cut === 1
        ? [value("Left rectangle", insideX * height, "cm²"), value("Right rectangle", notchWidth * (height - notchHeight), "cm²")]
        : cut === 2
          ? [value("Upper rectangle", insideX * notchHeight, "cm²"), value("Lower rectangle", width * (height - notchHeight), "cm²")]
          : [];
      return { shapes, results: [...results, value("Total area", width * height - notchWidth * notchHeight, "cm²")] };
    },
  },
  "slide-parallelogram": {
    controls: [length("base", "Base", 7, 12, 9), length("height", "Perpendicular height", 3, 7, 5),
      length("offset", "Horizontal shift of the top edge", 1, 5, 3),
      choose("piece", "Triangle position", ["On the left", "Move to the right"], 0)],
    ask: "Change the horizontal shift while holding the base and height fixed. Predict whether the area changes. Then move the shaded triangle to test your prediction.",
    explain: "The cut and slide keep every part of the original shape. The rectangle has the original base and perpendicular height.",
    figure: "A parallelogram with its left triangle highlighted, or the same pieces arranged as a rectangle",
    evaluate({ base, height, offset, piece }) {
      const unit = 16, left = 75, bottom = 182;
      const width = base * unit, cut = offset * unit, top = bottom - height * unit;
      const xCut = left + cut, right = left + width, far = right + cut;
      const triangle = piece ? polygon([right, bottom], [far, bottom], [far, top])
        : polygon([left, bottom], [xCut, bottom], [xCut, top]);
      const heightX = piece ? xCut + 22 : xCut;
      return {
        shapes: [polygon([xCut, bottom], [right, bottom], [far, top], [xCut, top]), { ...triangle, highlight: true },
          line(heightX, top, heightX, bottom, true),
          line(heightX, bottom - 9, heightX + 9, bottom - 9),
          line(heightX + 9, bottom - 9, heightX + 9, bottom),
          label((piece ? xCut : left) + width / 2, bottom + 24, base + " cm"),
          label(heightX + 31, (top + bottom) / 2, height + " cm")],
        results: [value("Area", base * height, "cm²")],
      };
    },
  },
  "pythagoras-squares": {
    controls: [length("base", "First shorter side", 3, 8, 3), length("height", "Second shorter side", 3, 8, 4),
      choose("turn", "Triangle position", ["Flat base", "Turned"], 0)],
    ask: "Find the areas of the squares on the two shorter sides. Predict the area of the square on the longest side. Turn the picture and identify that side again.",
    explain: "The square on the side opposite the right angle has the same area as the other two squares combined.",
    figure: "A right-angled triangle with a square built on each side. The square opposite the right angle is highlighted.",
    evaluate({ base, height, turn }) {
      const a: [number, number] = [0, 0], b: [number, number] = [base, 0], c: [number, number] = [0, -height];
      const onLegA: [number, number][] = [a, b, [base, base], [0, base]];
      const onLegB: [number, number][] = [a, c, [-height, -height], [-height, 0]];
      const onLongest: [number, number][] = [b, c, [height, -height - base], [base + height, -base]];
      const angle = turn ? Math.PI / 5 : 0;
      const rotate = ([x, y]: [number, number]): [number, number] =>
        [x * Math.cos(angle) - y * Math.sin(angle), x * Math.sin(angle) + y * Math.cos(angle)];
      const extent = [...onLegA, ...onLegB, ...onLongest].map(rotate);
      const xs = extent.map(point => point[0]), ys = extent.map(point => point[1]);
      const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
      const scale = Math.min(318 / (maxX - minX), 182 / (maxY - minY));
      const at = (point: [number, number]): [number, number] => {
        const [x, y] = rotate(point);
        return [210 + (x - (maxX + minX) / 2) * scale, 121 + (y - (maxY + minY) / 2) * scale];
      };
      const [labelAx, labelAy] = at([base / 2, base / 2]);
      const [labelBx, labelBy] = at([-height / 2, -height / 2]);
      const [labelCx, labelCy] = at([(base + height) / 2, -(base + height) / 2]);
      const one = at([0, -0.65]), two = at([0.65, -0.65]), three = at([0.65, 0]);
      return {
        shapes: [polygon(...onLegA.map(at)), polygon(...onLegB.map(at)), { ...polygon(...onLongest.map(at)), highlight: true },
          line(...one, ...two), line(...two, ...three),
          label(labelAx, labelAy + 4, base + " cm"), label(labelBx, labelBy + 4, height + " cm"), label(labelCx, labelCy + 4, "? cm²")],
        results: [value("First square", base ** 2, "cm²"), value("Second square", height ** 2, "cm²"),
          value("Square on the longest side", base ** 2 + height ** 2, "cm²")],
      };
    },
  },
  cuboid: {
    controls: [length("l", "Length", 2, 10, 5), length("w", "Width", 2, 8, 4), length("h", "Height", 1, 8, 3)],
    ask: "How many cubes are in the bottom layer? Predict how many more are needed for the next layer.",
    explain: "Each layer has the same number of one-centimetre cubes. The height gives the number of layers.",
    figure: "Cuboid showing a grid on the top and a row for each layer on the front",
    evaluate({ l, w, h }) {
      const x = 72, y = 98, step = 15, depth = 6;
      const right = x + step * l, bottom = y + step * h;
      const dx = depth * w, dy = -depth * w;
      const front = rectangle(x,y,step*l,step*h);
      const top = polygon([x,y],[x+dx,y+dy],[right+dx,y+dy],[right,y]);
      const side = polygon([right,y],[right+dx,y+dy],[right+dx,bottom+dy],[right,bottom]);
      const within = (n: number) => Array.from({length:n - 1}, (_, index) => index + 1);
      return {
        shapes: [top, side, front,
          ...within(l).flatMap(i => [line(x+i*step,y,x+i*step,bottom), line(x+i*step,y,x+i*step+dx,y+dy)]),
          ...within(w).map(i => line(x+i*depth,y-i*depth,right+i*depth,y-i*depth)),
          ...within(h).flatMap(i => [line(x,y+i*step,right,y+i*step), line(right,y+i*step,right+dx,y+i*step+dy)])],
        results: [value("Cubes per layer", l * w), value("Number of layers", h), value("Volume", l * w * h, "cm³")],
      };
    },
  },
  flat: {
    controls: [length("a","Longer parallel side",6,18,12),length("b","Shorter parallel side",2,6,5),length("h","Perpendicular height",2,12,6)],
    ask: "Predict the area. Which two lengths should you average?",
    explain: "Average the two parallel sides, then multiply by their perpendicular separation.",
    figure: "Trapezium with its parallel sides and perpendicular height labelled",
    evaluate({ a,b,h }) {
      const k = Math.min(250/a,126/h), base = a*k/2, top = b*k/2, y = 185-h*k;
      return { shapes: [polygon([210-base,185],[210+base,185],[210+top,y],[210-top,y]),line(210,y,210,185,true),
        label(210,207,a),label(210,y-11,b),label(231,(y+185)/2,h)],
        results: [value("Average width",(a+b)/2,"cm"),value("Area",(a+b)*h/2,"cm²")] };
    },
  },
  edges: {
    controls: [length("a","Length",4,18,12),length("h","Width",2,12,5)],
    ask: "Predict the boundary length and compare it with the area.",
    explain: "Add the four outside edges for the perimeter. Multiply the two perpendicular dimensions for the area.",
    figure: "Rectangle with length and width labelled",
    evaluate({ a,h }) {
      const k = Math.min(240/a,128/h), w = a*k, height = h*k, x = 210-w/2, y = 116-height/2;
      return { shapes: [rectangle(x,y,w,height),label(210,y+height+19,a),label(x-17,120,h)],
        results: [value("Perimeter",2*(a+h),"cm"),value("Area",a*h,"cm²")] };
    },
  },
  notch: {
    controls: [length("W","Original width",12,22,16),length("H","Original height",8,16,12),length("w","Notch width",2,7,5),
      length("h","Notch depth",1,6,4),choose("mode","Notch position",["Corner","Middle of top edge"],1)],
    ask: "Move the notch. Which of the area and perimeter change?",
    explain: "Moving the cut-out keeps the area fixed. A middle notch adds two depths to the perimeter, while a corner notch replaces edges of the same lengths.",
    figure: "Rectangle with a rectangular notch removed from the corner or top edge",
    evaluate({ W,H,w,h,mode }) {
      const k = Math.min(250/W,142/H), left = 85, right = left+W*k, y = 190-H*k;
      const start = mode ? left+(W-w)*k/2 : right-w*k, end = start+w*k, depth = y+h*k;
      const edge = mode ? polygon([left,y],[start,y],[start,depth],[end,depth],[end,y],[right,y],[right,190],[left,190])
        : polygon([left,y],[start,y],[start,depth],[right,depth],[right,190],[left,190]);
      return { shapes: [edge,line(start,y,end,y,true),label((start+end)/2,y-10,w),label(end+17,(y+depth)/2,h),
        label((left+right)/2,214,W),label(left-17,(y+190)/2,H)],
        results: [value("Remaining area",W*H-w*h,"cm²"),value("External perimeter",2*(W+H)+(mode ? 2*h : 0),"cm")] };
    },
  },
  circles: {
    controls: [length("r","Radius",1,15,6)],
    ask: "Predict what happens to circumference and area if the radius doubles.",
    explain: "Circumference varies in proportion to the radius. Area varies in proportion to the square of the radius.",
    figure: "Circle with a labelled radius",
    evaluate({ r }) {
      return { shapes: [ellipse(210,115,87,87),line(210,115,297,115,true),label(254,103,"r = "+r)],
        results: [exactPi("Circumference",2*r,"cm"),exactPi("Area",r*r,"cm²")] };
    },
  },
  sectors: {
    controls: [length("r","Radius",1,15,6),range("theta","Sector angle (degrees)",10,350,120,5)],
    ask: "Predict the arc length, sector area and complete perimeter.",
    explain: "Apply the same fraction of the full turn to circumference and area. Add two radii to the arc length for the perimeter.",
    figure: "Circle with the selected sector shaded and its central angle marked",
    evaluate({ r,theta }) {
      const cx = 210, cy = 116, rad = 89, q = theta*pi/180;
      const endX = cx+rad*Math.cos(q), endY = cy-rad*Math.sin(q);
      const arc = 2*pi*r*theta/360;
      return { shapes: [ellipse(cx,cy,rad,rad,true),path("M"+cx+" "+cy+" L"+(cx+rad)+" "+cy+
        " A"+rad+" "+rad+" 0 "+(theta>180 ? 1 : 0)+" 0 "+endX+" "+endY+" Z"),
        label(cx+48,cy+20,"r = "+r),label(cx+49*Math.cos(q/2),cy-49*Math.sin(q/2)-6,theta+"°")],
        results: [value("Arc length",arc,"cm"),value("Sector area",pi*r*r*theta/360,"cm²"),value("Sector perimeter",2*r+arc,"cm")] };
    },
  },
  prisms: {
    controls: [length("a","Triangle base",2,12,6),length("h","Triangle perpendicular height",2,12,8),length("L","Prism length",2,18,10)],
    ask: "Identify the constant cross-section before predicting the volume.",
    explain: "Multiply the area of the triangular cross-section by the prism length.",
    figure: "Triangular prism projection with the triangular cross-section at the front",
    evaluate({ a,h,L }) {
      const k = Math.min(135/a,100/h), x = 83, y = 181, w = a*k, height = h*k, dx = 34+L*3, dy = 12+L*2;
      return { shapes: [polygon([x,y-height],[x+dx,y-height-dy],[x+w+dx,y-dy],[x+w,y]),
        polygon([x,y],[x+dx,y-dy],[x+dx,y-height-dy],[x,y-height]),
        polygon([x,y],[x+w,y],[x,y-height]),line(x+dx,y-dy,x+w+dx,y-dy,true),
        label(x+w/2,y+20,a),label(x-18,y-height/2,h),label(x+w+dx/2+17,y-dy/2+13,L)],
        results: [value("Cross-sectional area",a*h/2,"cm²"),value("Volume",a*h*L/2,"cm³")] };
    },
  },
  "prism-surface": {
    controls: [length("r","Radius",1,12,4),length("h","Height",2,18,10),
      choose("ends","Circular faces",["Curved wall only","Base, no lid","Closed cylinder"],1)],
    ask: "Which parts of the net belong to this surface?",
    explain: "The curved face opens into a rectangle. Its width is the circumference. Add the area of each circular end shown.",
    figure: "Cylinder net showing a rectangular wall and the selected number of disks",
    evaluate({ r,h,ends }) {
      const w = 190, height = Math.max(32,Math.min(92,w*h/(2*pi*r))), disk = w/(2*pi), y = 120-height/2;
      const shapes = [rectangle(115,y,w,height),label(263,y-11,2*r+"π cm"),label(337,124,h+" cm")];
      if (ends >= 1) shapes.push(ellipse(210,y+height+disk,disk,disk));
      if (ends === 2) shapes.push(ellipse(210,y-disk,disk,disk));
      return { shapes, results: [exactPi("Curved area",2*r*h,"cm²"),exactPi("End areas",ends*r*r,"cm²"),
        exactPi("Exposed area",2*r*h+ends*r*r,"cm²")] };
    },
  },
  cones: {
    controls: [length("r","Radius",1,12,6),length("h","Perpendicular height",2,16,8)],
    ask: "Which length determines volume? Which length determines curved area?",
    explain: "Volume uses the perpendicular height. For curved surface area, use the slant height from the right triangle.",
    figure: "Half of a vertical cone cross-section with radius, perpendicular height and slant height",
    evaluate({ r,h }) {
      const k = Math.min(133/r,145/h), w = r*k, height = h*k, l = Math.hypot(r,h);
      return { shapes: [polygon([145,185],[145+w,185],[145,185-height]),line(145,185-height,145,185,true),
        label(108,185-height/2,"h = "+h),label(145+w/2,207,"r = "+r),label(175+w/2,176-height/2,"slant")],
        results: [value("Slant height",l,"cm"),value("Volume",pi*r*r*h/3,"cm³"),
          value("Curved area",pi*r*l,"cm²"),value("Closed surface area",pi*r*(l+r),"cm²")] };
    },
  },
  spheres: {
    controls: [length("r","Radius",1,15,6),choose("mode","Solid or surface",["Full sphere","Hemisphere, curved only","Solid hemisphere, total surface"],2)],
    ask: "Predict what changes when a sphere is cut in half.",
    explain: "Cutting the sphere in half halves its volume. The full exterior of the solid hemisphere also includes its circular cut face.",
    figure: "Sphere or hemisphere showing the marked radius and the circular cut where applicable",
    evaluate({ r,mode }) {
      const y = mode ? 145 : 112;
      const body = mode ? path("M126 145 A84 84 0 0 1 294 145 Z") : ellipse(210,y,84,84);
      const shapes = [body,ellipse(210,y,84,23,mode !== 2),line(210,y,294,y,true),label(254,y-11,"r = "+r)];
      const results = [value("Volume",pi*r**3*(mode ? 2 : 4)/3,"cm³"),exactPi("Curved area",(mode ? 2 : 4)*r*r,"cm²")];
      if (mode === 2) results.push(exactPi("Total exposed area",3*r*r,"cm²"));
      return { shapes, results };
    },
  },
  solids: {
    controls: [length("r","Radius",1,10,4),length("h","Cylinder height",3,16,8),
      choose("mode","Arrangement",["Separate closed cylinder and hemisphere","Joined along circular faces"],1)],
    ask: "Compare the volume and exposed surface area before and after joining.",
    explain: "The volumes add in both arrangements. Joining removes two circular faces from the exposed surface.",
    figure: "A cylinder and hemisphere with common radius, either apart or joined along their disks",
    evaluate({ r,h,mode }) {
      const top = 129, arc = mode ? top : 88, bottom = 214, rx = 55, left = 210-rx, right = 210+rx;
      return { shapes: [rectangle(left,top,2*rx,bottom-top),ellipse(210,bottom,rx,13),ellipse(210,top,rx,13,!!mode),
        path("M"+left+" "+arc+" A"+rx+" "+rx+" 0 0 1 "+right+" "+arc+" Z"),ellipse(210,arc,rx,13,!!mode),
        label(315,174,"h = "+h),label(315,arc-5,"r = "+r)],
        results: [value("Total volume",pi*(r*r*h+2*r**3/3),"cm³"),
          exactPi("Exposed area",2*r*h+(mode ? 3 : 5)*r*r,"cm²"),exactPi("Area hidden by joining",mode ? 2*r*r : 0,"cm²")] };
    },
  },
  frustum: {
    controls: [length("R","Lower radius R",7,15,12),length("r","Upper radius r",1,6,6),length("h","Perpendicular height H",2,14,8)],
    ask: "Predict the full and removed cone heights and the remaining volume.",
    explain: "The small and full cones are similar. Subtract their volumes. For exposed area, subtract their curved areas and include both end disks.",
    figure: "Axial section of a frustum with dashed sides extended to the original apex",
    evaluate({ R,r,h }) {
      const full = R*h/(R-r), small = r*h/(R-r), slant = Math.hypot(R-r,h);
      const k = Math.min(118/R,155/full), bottom = 198, top = bottom-h*k, apex = bottom-full*k;
      return { shapes: [polygon([210-R*k,bottom],[210-r*k,top],[210+r*k,top],[210+R*k,bottom]),
        line(210-r*k,top,210,apex,true),line(210+r*k,top,210,apex,true),line(210,apex,210,bottom,true),
        label(253,(top+bottom)/2,"H = "+h),label(210,220,"R = "+R),label(253,top-12,"r = "+r)],
        results: [value("Full cone height",full,"cm"),value("Removed cone height",small,"cm"),value("Slant height",slant,"cm"),
          value("Remaining volume",pi*h*(R*R+R*r+r*r)/3,"cm³"),value("Closed surface area",pi*((R+r)*slant+R*R+r*r),"cm²")] };
    },
  },
} satisfies Record<string, Model>;

export function mensurationControls(model: MensurationModel, core: boolean): Control[] {
  const controls = mensurationModels[model].controls;
  return core && model === "sectors" ? [
    controls[0], { key:"theta",label:"Sector angle (degrees)",initial:120,options:coreSectorAngles.map(n => [n,n+"°"]) },
  ] : controls;
}

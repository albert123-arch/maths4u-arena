import { parseDocument } from "htmlparser2";
import type { Element } from "domhandler";
import { ensure } from "./errors";

// Trusted editorial packages only. User uploads continue to reject SVG.
// Reject rather than repair: the manifest hash always identifies the bytes served.
export function validatePackageSvg(data: Buffer, width: number, height: number) {
  const text = data.toString("utf8");
  ensure(!/<!|<\?|\u0000|\ufffd/.test(text), 409, "INVALID_PACKAGE_SVG");
  const doc = parseDocument(text, { xmlMode: true, decodeEntities: true });
  const roots = doc.children.filter(n => n.type !== "text" || n.data.trim());
  ensure(roots.length === 1 && roots[0].type === "tag" && roots[0].name === "svg", 409, "INVALID_PACKAGE_SVG");
  const root = roots[0] as Element;
  const explicitSize = root.attribs.width === String(width) && root.attribs.height === String(height);
  const responsiveSize = root.attribs.width === undefined && root.attribs.height === undefined && root.attribs.viewBox === `0 0 ${width} ${height}`;
  ensure(root.attribs.xmlns === "http://www.w3.org/2000/svg" && (explicitSize || responsiveSize), 409, "INVALID_PACKAGE_SVG");
  const tags = new Set(["svg", "g", "defs", "clipPath", "mask", "pattern", "marker", "rect", "line", "path", "polyline", "polygon", "circle", "ellipse", "text", "tspan", "title", "desc"]);
  const attributes = new Set(["xmlns", "viewBox", "width", "height", "role", "aria-labelledby", "aria-label", "id", "x", "y", "x1", "x2", "y1", "y2", "cx", "cy", "r", "rx", "ry", "d", "points", "fill", "fill-opacity", "stroke", "stroke-width", "stroke-dasharray", "stroke-linecap", "stroke-linejoin", "font-family", "font-size", "font-weight", "text-anchor", "dominant-baseline", "clip-path", "transform", "opacity"]);
  function visit(node: typeof doc.children[number]) {
    if (node.type === "text") return;
    ensure(node.type === "tag" && tags.has(node.name), 409, "INVALID_PACKAGE_SVG");
    for (const [name, value] of Object.entries(node.attribs)) {
      const probabilityMetadata = node.name === "rect" && (
        name === "class" && value === "probability-bar" ||
        name === "data-value" && /^(0|[1-9]\d*)\+?$/.test(value) ||
        name === "data-probability" && /^(0|[1-9]\d*)(\/[1-9]\d*)?$/.test(value) &&
          BigInt(value.split("/")[0]) <= BigInt(value.split("/")[1] ?? "1")
      );
      const restrictedAttribute =
        (/^data-(curve|circle|line)-index$/.test(name) || name === "data-construction" || name === "data-curve") && /^\d+$/.test(value) ||
        name === "data-region" && /^(true|false)$/.test(value) ||
        name === "fill-rule" && /^(evenodd|nonzero)$/.test(value) ||
        node.name === "mask" && name === "maskUnits" && value === "userSpaceOnUse" ||
        /^(g|rect)$/.test(node.name) && name === "mask" && /^url\(#[a-zA-Z][\w-]*\)$/.test(value) ||
        name === "font-style" && /^(normal|italic)$/.test(value) ||
        node.name === "text" && name === "paint-order" && value === "stroke" ||
        node.name === "pattern" && name === "patternUnits" && /^(userSpaceOnUse|objectBoundingBox)$/.test(value) ||
        node.name === "marker" && /^(markerWidth|markerHeight|refX|refY)$/.test(name) && /^-?\d+(\.\d+)?$/.test(value) && Math.abs(Number(value))<=10000 ||
        node.name === "marker" && name === "orient" && value === "auto" ||
        /^(path|line|polyline)$/.test(node.name) && (
          name === "marker-end" && /^url\(#[a-zA-Z][\w-]*\)$/.test(value) ||
          name === "stroke-dashoffset" && /^-?\d+(?:\.\d+)?$/.test(value) && Math.abs(Number(value)) <= 10000
        );
      ensure((attributes.has(name) || restrictedAttribute || probabilityMetadata) && !/[<>\\]|(?:javascript|data|https?):|\/\//i.test(name === "xmlns" ? "" : value), 409, "INVALID_PACKAGE_SVG");
      ensure(!/url\s*\(/i.test(value) || /^(clip-path|fill|marker-end|mask)$/.test(name) && /^url\(#[a-zA-Z][\w-]*\)$/.test(value), 409, "INVALID_PACKAGE_SVG");
    }
    node.children.forEach(visit);
  }
  visit(root);
}

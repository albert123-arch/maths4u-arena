/** Preserve the canonical topic route and any paper constraint, never a stale attempt. */
export function practiceAddress(path: string, item?: string) {
  const [base, query] = path.split("#", 1)[0].split("?");
  const params = new URLSearchParams(query);
  for (const key of ["start", "item", "mode", "review", "reviewTask", "exam", "view"]) params.delete(key);
  if (item) params.set("item", item);
  else params.set("start", "practice");
  return base + "?" + params.toString() + "#practice";
}

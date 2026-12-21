import katex from "katex";
import { memo } from "react";

// Only authored TeX and bounded measurements reach this component.
export const LessonFormula = memo(function LessonFormula({ tex }: { tex: string }) {
  return <span dangerouslySetInnerHTML={{ __html: katex.renderToString(tex, { trust: false }) }} />;
});

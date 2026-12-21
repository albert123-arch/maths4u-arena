import katex from "katex";
import { memo } from "react";

// Only authored TeX and bounded measurements reach this component.
export const ConeMath = memo(function ConeMath({ tex }: { tex: string }) {
  return <span dangerouslySetInnerHTML={{ __html: katex.renderToString(tex, { trust: false }) }} />;
});

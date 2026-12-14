import { AppError, ensure } from "@/lib/errors";
import { logExamArchiveAccess, requireExamArchiveAccess } from "@/lib/exam-archive-access";
import { privateHeaders, requirePresentationAccess } from "@/lib/presentation-access";
import { sources } from "@/lib/presentation-decks";
import { presentationDocument } from "@/lib/presentation-library";
import { tokenFrom } from "@/lib/security";

export const dynamic = "force-dynamic";

// An archive document is loaded directly in the sandbox, never returned by
// the general presentation file API. Both grants must still be active.
export async function GET(request: Request, context: { params: Promise<{ key: string; mode: string }> }) {
  try {
    ensure(request.headers.get("sec-fetch-dest") === "iframe" &&
      request.headers.get("sec-fetch-site") === "same-origin", 404, "NOT_FOUND");
    const archive = await requireExamArchiveAccess(request);
    const { key, mode } = await context.params;
    const programme = sources.find(item => item.id === key)?.archive;
    ensure(archive.syllabuses.some(code => code === programme), 404, "NOT_FOUND");
    const access = await requirePresentationAccess(tokenFrom(request), request.headers);
    const html = await presentationDocument(access, key, mode, true);
    await logExamArchiveAccess(archive, "PRESENTATION", key);
    return new Response(html, { headers: {
      ...privateHeaders, "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": "sandbox allow-scripts; frame-ancestors 'self'",
    } });
  } catch (error) {
    return new Response(null, { status: error instanceof AppError ? error.status : 503, headers: privateHeaders });
  }
}

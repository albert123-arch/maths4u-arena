import { AppError, ensure } from "@/lib/errors";
import { privateHeaders, requirePresentationAccess } from "@/lib/presentation-access";
import { libraryData, presentationDocument, updateLibrary } from "@/lib/presentation-library";
import { tokenFrom } from "@/lib/security";

export const dynamic = "force-dynamic";
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: privateHeaders });

async function handle(request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  try {
    const access = await requirePresentationAccess(tokenFrom(request), request.headers);
    const { path } = await params;
    const [action, key, mode] = path;
    if (request.method === "GET") {
      if (path.length === 1 && action === "library") return json(libraryData(access));
      if (path.length === 1 && action === "active") return json({
        revision: access.library.revision, archive0580: access.archive0580, archive0606: access.archive0606,
        archive9231: access.archive9231, archive9709: access.archive9709,
      });
      if (path.length === 3 && action === "deck") {
        const html = await presentationDocument(access, key, mode);
        return new Response(html, { headers: {
          ...privateHeaders, "Content-Type": "text/plain; charset=utf-8",
          "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'; sandbox",
        } });
      }
    } else if (path.length === 1 && action === "library") {
      ensure(request.headers.get("origin") === new URL(process.env.APP_URL || "http://localhost:3000").origin, 403, "INVALID_ORIGIN");
      ensure(request.headers.get("x-presentation-session") === access.session, 403, "RELOAD_REQUIRED");
      ensure(request.headers.get("content-type")?.split(";")[0] === "application/json", 415, "JSON_REQUIRED");
      const size = Number(request.headers.get("content-length"));
      ensure(size > 0 && size <= 2048, 413, "INVALID_LENGTH");
      const input = await request.json().catch(() => null);
      return json(await updateLibrary(access, input));
    }
    return json({ error: "NOT_FOUND" }, 404);
  } catch (error) {
    if (error instanceof AppError) return json({ error: error.code }, error.status);
    return json({ error: "PRESENTATIONS_UNAVAILABLE" }, 503);
  }
}

export { handle as GET, handle as POST };

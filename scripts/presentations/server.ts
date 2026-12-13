import { randomBytes } from "node:crypto";
import { readFile } from "node:fs/promises";
import { createServer, type ServerResponse } from "node:http";
import { readPinned, renderDeck, shelf, pilotSources as sources } from "../../src/lib/presentation-decks";

const secret = () => randomBytes(32).toString("base64url");
const assets = new Map([
  ["/", ["shelf.html", "text/html"]],
  ["/shelf.css", ["shelf.css", "text/css"]],
  ["/shelf.js", ["shelf.js", "text/javascript"]],
  ["/tokens.css", ["../../src/app/tokens.css", "text/css"]],
  ["/inter.woff2", ["../../src/app/fonts/InterVariable.woff2", "font/woff2"]],
]);

// Separate loopback process. This preview never accepts or issues an Arena session.
export async function startPreview(root: string, closeOnExit = false) {
  let ticket = secret(), session = "", origin = "";
  const nonce = randomBytes(24).toString("base64");
  const server = createServer(async (req, res: ServerResponse) => {
    function send(status: number, data: string | Buffer = "", type = "text/plain") {
      res.writeHead(status, {
        "Content-Type": type.startsWith("text/") ? type + "; charset=utf-8" : type, "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff", "X-Robots-Tag": "noindex, nofollow, noarchive",
        "Referrer-Policy": "no-referrer", "Cross-Origin-Resource-Policy": "same-origin",
        "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'; frame-src 'self'; " +
          "form-action 'none'; base-uri 'none'; connect-src 'self'; img-src data:; font-src 'self' data:; " +
          "style-src 'self' 'unsafe-inline'; script-src 'self' 'nonce-" + nonce + "'",
      });
      res.end(data);
    }
    const url = req.url || "";
    if (!origin || "http://" + req.headers.host !== origin ||
        (req.headers.origin && req.headers.origin !== origin) ||
        (req.headers["sec-fetch-site"] && !["none", "same-origin"].includes(req.headers["sec-fetch-site"]))) {
      return send(403);
    }
    try {
      const asset = assets.get(url);
      if (asset && req.method === "GET") {
        return send(200, await readFile(new URL(asset[0], import.meta.url)), asset[1]);
      }
      const auth = req.headers.authorization;
      if (url === "/session" && req.method === "POST" && ticket && auth === "Bearer " + ticket) {
        session = secret();
        ticket = "";
        return send(200, session);
      }
      if (!session || auth !== "Bearer " + session) return send(403);
      if (url === "/close" && req.method === "POST") {
        session = "";
        if (closeOnExit) res.once("finish", stop);
        return send(204);
      }
      if (req.method !== "GET") return send(405);
      if (url === "/active") return send(204);
      if (url === "/shelf") return send(200, JSON.stringify(shelf), "application/json");
      const match = /^\/deck\/([a-z0-9-]+)\/(full|short)$/.exec(url);
      const source = match && sources.find(item => item.id === match[1]);
      if (!source || (match[2] === "short" && !source.short)) return send(404);
      const html = await readPinned(root, source);
      if (!session) return send(403);
      // Always text/plain. Only the sandboxed srcdoc frame executes a lesson.
      send(200, renderDeck(html, source, match[2] === "short" ? "short" : "full", nonce, origin, { preview: true }));
    } catch {
      send(409, "Source unavailable or revision changed");
    }
  });
  await new Promise<void>((ready, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => { server.off("error", reject); ready(); });
  });
  const address = server.address();
  if (!address || typeof address === "string") throw Error("No local address");
  origin = "http://127.0.0.1:" + address.port;
  const stop = () => {
    session = ticket = "";
    server.close();
    server.closeAllConnections();
  };
  return { url: origin + "/#" + ticket, stop };
}

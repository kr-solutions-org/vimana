import { draftMode } from "next/headers";
import { client } from "@/sanity/lib/client";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const KEEPALIVE_INTERVAL_MS = 25_000;

export async function GET(request: Request) {
  if (!draftMode().isEnabled) {
    return new Response("Unauthorized", { status: 401 });
  }

  const token = process.env.SANITY_API_READ_TOKEN;
  if (!token) {
    return new Response("Missing SANITY_API_READ_TOKEN environment variable", {
      status: 503,
    });
  }

  const serverClient = client.withConfig({
    token,
    useCdn: false,
  });

  const encoder = new TextEncoder();
  let cleanup = () => {};

  const stream = new ReadableStream({
    start(controller) {
      let closed = false;

      const sendEvent = (event: string, data = "1") => {
        if (closed) return;
        try {
          controller.enqueue(encoder.encode(`event: ${event}\ndata: ${data}\n\n`));
        } catch {
          closeStream();
        }
      };

      const keepAliveTimer = setInterval(() => {
        if (closed) return;
        try {
          controller.enqueue(encoder.encode(": keepalive\n\n"));
        } catch {
          closeStream();
        }
      }, KEEPALIVE_INTERVAL_MS);

      const subscription = serverClient.live
        .events({
          includeDrafts: true,
          tag: "draft-live-relay",
        })
        .subscribe({
          next(event) {
            if (event.type === "welcome") {
              sendEvent("ready", "1");
            } else if (
              event.type === "message" ||
              event.type === "restart" ||
              event.type === "reconnect"
            ) {
              // Relay only a minimal notification — never tokens, sync tags, or draft data.
              sendEvent("update", "1");
            } else if (event.type === "goaway") {
              sendEvent("goaway", "1");
              closeStream();
            }
          },
          error() {
            closeStream();
          },
          complete() {
            closeStream();
          },
        });

      const onAbort = () => {
        closeStream();
      };

      const closeStream = () => {
        if (closed) return;
        closed = true;
        clearInterval(keepAliveTimer);
        request.signal.removeEventListener("abort", onAbort);
        subscription.unsubscribe();
        try {
          controller.close();
        } catch {
          // Stream may already be closed by the client.
        }
      };

      cleanup = closeStream;

      if (request.signal.aborted) {
        closeStream();
      } else {
        request.signal.addEventListener("abort", onAbort);
      }
    },
    cancel() {
      cleanup();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-store, no-transform, must-revalidate",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}

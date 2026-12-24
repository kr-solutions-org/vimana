import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { client } from "@/sanity/lib/client";

export async function GET(request: Request) {
  const token = process.env.SANITY_API_READ_TOKEN;
  if (!token) {
    return new Response("Missing SANITY_API_READ_TOKEN environment variable", {
      status: 503,
    });
  }

  const handler = defineEnableDraftMode({
    client: client.withConfig({ token }),
  });

  return handler.GET(request);
}

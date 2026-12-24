import { defineLive } from "next-sanity";
import { client } from "./client";

export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: process.env.SANITY_API_READ_TOKEN,
  // Keep browserToken disabled so SANITY_API_READ_TOKEN never reaches the browser.
  // Live draft updates are relayed securely through /api/draft-mode/live.
  browserToken: false,
});

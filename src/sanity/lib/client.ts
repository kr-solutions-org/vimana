import { createClient, type QueryParams } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Disable CDN for server fetches cached with Next.js tags so on-demand
  // revalidation webhooks immediately pull fresh published data.
  useCdn: false,
});

const isDev = process.env.NODE_ENV === "development";

export async function sanityFetch<QueryResponse>({
  query,
  params = {},
  tags = [],
  revalidate = 60,
}: {
  query: string;
  params?: QueryParams;
  tags?: string[];
  revalidate?: number | false;
}): Promise<QueryResponse | null> {
  try {
    return await client.fetch<QueryResponse>(
      query,
      params,
      isDev
        ? { cache: "no-store" }
        : {
            next: {
              revalidate,
              tags,
            },
          }
    );
  } catch (error) {
    console.warn("[Sanity fetch fallback]", error);
    return null;
  }
}

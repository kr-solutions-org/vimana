import { revalidatePath, revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

type WebhookPayload = {
  _type?: string;
  slug?: { current?: string } | string;
};

export async function POST(req: NextRequest) {
  try {
    const secret = process.env.SANITY_REVALIDATE_SECRET;
    if (!secret) {
      return NextResponse.json(
        { message: "Missing SANITY_REVALIDATE_SECRET" },
        { status: 500 }
      );
    }

    const { isValidSignature, body } = await parseBody<WebhookPayload>(
      req,
      secret
    );

    if (!isValidSignature) {
      return NextResponse.json(
        { message: "Invalid webhook signature" },
        { status: 401 }
      );
    }

    if (!body?._type) {
      return NextResponse.json(
        { message: "Bad Request: missing _type" },
        { status: 400 }
      );
    }

    const documentType = body._type;
    const slug =
      typeof body.slug === "string" ? body.slug : body.slug?.current;

    revalidateTag(documentType);

    if (slug) {
      revalidateTag(`${documentType}:${slug}`);
    }

    if (documentType === "product" && slug) {
      revalidatePath(`/products/${slug}`);
      revalidatePath("/collection");
      revalidatePath("/sitemap.xml");
    } else if (documentType === "category") {
      revalidatePath("/collection");
    } else if (documentType === "homePage") {
      revalidatePath("/");
    } else if (documentType === "ourStoryPage") {
      revalidatePath("/our-story");
    } else if (documentType === "collectionPage") {
      revalidatePath("/collection");
    } else if (documentType === "heritagePage") {
      revalidatePath("/heritage");
    } else if (documentType === "contactPage") {
      revalidatePath("/contact");
    } else if (documentType === "siteSettings") {
      revalidatePath("/", "layout");
    }

    return NextResponse.json({
      revalidated: true,
      type: documentType,
      slug: slug ?? null,
      now: Date.now(),
    });
  } catch (err) {
    console.error("[Sanity Revalidate Error]", err);
    return NextResponse.json(
      { message: err instanceof Error ? err.message : "Revalidation failed" },
      { status: 500 }
    );
  }
}

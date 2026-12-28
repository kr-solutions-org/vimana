import {
  defineDocuments,
  defineLocations,
  type PresentationPluginOptions,
} from "sanity/presentation";

export const resolve: PresentationPluginOptions["resolve"] = {
  mainDocuments: defineDocuments([
    {
      route: "/",
      filter: `_type == "homePage" && _id == "homePage"`,
    },
    {
      route: "/our-story",
      filter: `_type == "ourStoryPage" && _id == "ourStoryPage"`,
    },
    {
      route: "/collection",
      filter: `_type == "collectionPage" && _id == "collectionPage"`,
    },
    {
      route: "/heritage",
      filter: `_type == "heritagePage" && _id == "heritagePage"`,
    },
    {
      route: "/contact",
      filter: `_type == "contactPage" && _id == "contactPage"`,
    },
    {
      route: "/products/:slug",
      filter: `_type == "product" && slug.current == $slug`,
    },
  ]),
  locations: {
    siteSettings: defineLocations({
      message: "Site-wide settings (navigation, footer, SEO, and contact links) apply across all pages.",
      tone: "caution",
      locations: [
        { title: "Home", href: "/" },
        { title: "Collection", href: "/collection" },
        { title: "Contact", href: "/contact" },
      ],
    }),
    homePage: defineLocations({
      select: {
        title: "sliderHeading",
      },
      resolve: () => ({
        locations: [{ title: "Home", href: "/" }],
      }),
    }),
    ourStoryPage: defineLocations({
      select: {
        title: "title",
      },
      resolve: (doc) => ({
        locations: [
          { title: doc?.title || "Our Story", href: "/our-story" },
        ],
      }),
    }),
    collectionPage: defineLocations({
      select: {
        title: "title",
      },
      resolve: (doc) => ({
        locations: [
          { title: doc?.title || "Collection", href: "/collection" },
        ],
      }),
    }),
    heritagePage: defineLocations({
      select: {
        title: "title",
      },
      resolve: (doc) => ({
        locations: [
          { title: doc?.title || "Heritage", href: "/heritage" },
        ],
      }),
    }),
    contactPage: defineLocations({
      select: {
        title: "title",
      },
      resolve: (doc) => ({
        locations: [
          { title: doc?.title || "Contact", href: "/contact" },
        ],
      }),
    }),
    product: defineLocations({
      select: {
        title: "name",
        slug: "slug.current",
      },
      resolve: (doc) => {
        if (!doc?.slug) {
          return {
            message: "Add a URL slug to preview this product page.",
            tone: "caution",
            locations: [{ title: "Collection", href: "/collection" }],
          };
        }

        return {
          locations: [
            { title: doc.title || "Product", href: `/products/${doc.slug}` },
            { title: "Collection", href: "/collection" },
          ],
        };
      },
    }),
    category: defineLocations({
      select: {
        title: "title",
      },
      resolve: (doc) => ({
        message: "Categories appear as filter controls on the Collection page (no standalone category route exists).",
        tone: "caution",
        locations: [
          {
            title: doc?.title ? `${doc.title} (in Collection)` : "Collection",
            href: "/collection",
          },
        ],
      }),
    }),
  },
};

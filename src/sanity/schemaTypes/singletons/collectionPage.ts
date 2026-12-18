import { defineField, defineType } from "sanity";
import { ThLargeIcon } from "@sanity/icons";

export const collectionPage = defineType({
  name: "collectionPage",
  title: "Collection Page",
  type: "document",
  icon: ThLargeIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
      group: "content",
      initialValue: "VIMĀNA / COLLECTION",
    }),
    defineField({
      name: "title",
      title: "Page Heading",
      type: "string",
      group: "content",
      initialValue: "Discover the Collection",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "intro",
      title: "Introduction (Rich Text)",
      type: "blockContent",
      group: "content",
    }),
    defineField({
      name: "allCategoriesLabel",
      title: '"All" Filter Button Label',
      type: "string",
      group: "content",
      initialValue: "All",
    }),
    defineField({
      name: "searchPlaceholder",
      title: "Search Input Placeholder",
      type: "string",
      group: "content",
      initialValue: "Search pieces...",
    }),
    defineField({
      name: "emptyMessage",
      title: "No Matching Products Message",
      type: "string",
      group: "content",
      initialValue: "No products match your search.",
    }),
    defineField({
      name: "contactForPriceLabel",
      title: "Price Fallback Label",
      type: "string",
      group: "content",
      initialValue: "Contact for Price",
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
      group: "seo",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Collection Page" };
    },
  },
});

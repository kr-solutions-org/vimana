import { defineField, defineType } from "sanity";
import { BookIcon } from "@sanity/icons";

export const ourStoryPage = defineType({
  name: "ourStoryPage",
  title: "Our Story Page",
  type: "document",
  icon: BookIcon,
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
      initialValue: "VIMĀNA / OUR STORY",
    }),
    defineField({
      name: "title",
      title: "Page Heading",
      type: "string",
      group: "content",
      initialValue: "Every Tradition Holds a Story.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "body",
      title: "Story Content (Rich Text)",
      type: "blockContent",
      group: "content",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "featureImage",
      title: "Optional Feature Image",
      type: "image",
      group: "content",
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", title: "Alt Text", type: "string" }),
        defineField({ name: "caption", title: "Caption", type: "string" }),
      ],
    }),
    defineField({
      name: "primaryCtaLabel",
      title: "Primary Button Label",
      type: "string",
      group: "content",
      initialValue: "Explore the Collection",
    }),
    defineField({
      name: "primaryCtaHref",
      title: "Primary Button Link",
      type: "string",
      group: "content",
      initialValue: "/collection",
    }),
    defineField({
      name: "secondaryCtaLabel",
      title: "Secondary Button Label",
      type: "string",
      group: "content",
      initialValue: "Explore Heritage",
    }),
    defineField({
      name: "secondaryCtaHref",
      title: "Secondary Button Link",
      type: "string",
      group: "content",
      initialValue: "/heritage",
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
      return { title: "Our Story Page" };
    },
  },
});

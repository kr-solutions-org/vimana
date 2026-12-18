import { defineArrayMember, defineField, defineType } from "sanity";
import { SparklesIcon } from "@sanity/icons";

export const heritagePage = defineType({
  name: "heritagePage",
  title: "Heritage Page",
  type: "document",
  icon: SparklesIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "themes", title: "Heritage Motifs" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
      group: "content",
      initialValue: "VIMĀNA / HERITAGE",
    }),
    defineField({
      name: "title",
      title: "Page Heading",
      type: "string",
      group: "content",
      initialValue: "Sri Lankan Heritage",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "intro",
      title: "Introduction (Rich Text)",
      type: "blockContent",
      group: "content",
    }),
    defineField({
      name: "themes",
      title: "Heritage Motifs & Crafts",
      type: "array",
      group: "themes",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Motif Label",
              type: "string",
              description: 'Optional custom label (e.g. "Motif / 01"). Leave blank for auto-numbering.',
            }),
            defineField({
              name: "title",
              title: "Motif Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "image",
              title: "Optional Photography",
              type: "image",
              options: { hotspot: true },
              fields: [
                defineField({ name: "alt", title: "Alt Text", type: "string" }),
              ],
            }),
            defineField({
              name: "description",
              title: "Motif Story (Rich Text)",
              type: "blockContent",
            }),
          ],
          preview: {
            select: { title: "title", subtitle: "label", media: "image" },
          },
        }),
      ],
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
      return { title: "Heritage Page" };
    },
  },
});

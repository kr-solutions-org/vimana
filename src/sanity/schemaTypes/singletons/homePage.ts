import { defineArrayMember, defineField, defineType } from "sanity";
import { HomeIcon } from "@sanity/icons";

export const homePage = defineType({
  name: "homePage",
  title: "Home Page",
  type: "document",
  icon: HomeIcon,
  groups: [
    { name: "hero", title: "Hero Section", default: true },
    { name: "slider", title: "Collection Showcase Slider" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "heroEyebrow",
      title: "Hero Sinhala / Eyebrow Text",
      type: "string",
      group: "hero",
      description: "Leave empty to use Site Settings Sinhala wordmark.",
    }),
    defineField({
      name: "heroLines",
      title: "Hero Headline Lines",
      type: "array",
      group: "hero",
      of: [defineArrayMember({ type: "string" })],
      description: "Each item animates in as its own headline line.",
      validation: (Rule) => Rule.min(1),
    }),
    defineField({
      name: "heroDescription",
      title: "Hero Introduction (Rich Text)",
      type: "blockContent",
      group: "hero",
    }),
    defineField({
      name: "primaryCtaLabel",
      title: "Primary Button Label",
      type: "string",
      group: "hero",
      initialValue: "Explore Our Collection",
    }),
    defineField({
      name: "primaryCtaHref",
      title: "Primary Button Link",
      type: "string",
      group: "hero",
      initialValue: "/collection",
    }),
    defineField({
      name: "secondaryCtaLabel",
      title: "Secondary Button Label",
      type: "string",
      group: "hero",
      initialValue: "Discover Our Story",
    }),
    defineField({
      name: "secondaryCtaHref",
      title: "Secondary Button Link",
      type: "string",
      group: "hero",
      initialValue: "/our-story",
    }),
    defineField({
      name: "sliderEyebrow",
      title: "Slider Eyebrow",
      type: "string",
      group: "slider",
      initialValue: "VIMĀNA / COLLECTION",
    }),
    defineField({
      name: "sliderHeading",
      title: "Slider Heading",
      type: "string",
      group: "slider",
      initialValue: "Collected for a life well lived.",
    }),
    defineField({
      name: "sliderDescription",
      title: "Slider Description (Rich Text)",
      type: "blockContent",
      group: "slider",
    }),
    defineField({
      name: "sliderCtaLabel",
      title: "Slider Button Label",
      type: "string",
      group: "slider",
      initialValue: "Enter the collection",
    }),
    defineField({
      name: "sliderCtaHref",
      title: "Slider Button Link",
      type: "string",
      group: "slider",
      initialValue: "/collection",
    }),
    defineField({
      name: "sliderHint",
      title: "Slider Side Hint",
      type: "string",
      group: "slider",
      initialValue: "Scroll / explore",
    }),
    defineField({
      name: "slides",
      title: "Showcase Slides",
      type: "array",
      group: "slider",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "image",
              title: "Slide Photo",
              type: "image",
              options: { hotspot: true },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "label",
              title: "Small Label",
              type: "string",
              description: 'e.g. "Material / 01"',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "title",
              title: "Slide Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "alt",
              title: "Image Alt Text",
              type: "string",
            }),
            defineField({
              name: "href",
              title: "Optional Link (e.g. /collection or /products/slug)",
              type: "string",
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
      return { title: "Home Page" };
    },
  },
});

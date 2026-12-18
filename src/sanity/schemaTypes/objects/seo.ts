import { defineField, defineType } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Meta Title Override",
      type: "string",
      description: "Optional custom page title for search engines and social shares.",
    }),
    defineField({
      name: "description",
      title: "Meta Description",
      type: "text",
      rows: 3,
      description: "Recommended 120–160 characters.",
    }),
    defineField({
      name: "image",
      title: "Social Share Image",
      type: "image",
      options: { hotspot: true },
    }),
  ],
});

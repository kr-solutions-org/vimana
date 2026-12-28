import { defineArrayMember, defineField, defineType } from "sanity";
import { ImageIcon, BlockquoteIcon, RemoveIcon, LinkIcon, DocumentIcon } from "@sanity/icons";

export const blockContent = defineType({
  title: "Rich Text",
  name: "blockContent",
  type: "array",
  of: [
    defineArrayMember({
      title: "Block",
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "Heading 1", value: "h1" },
        { title: "Heading 2", value: "h2" },
        { title: "Heading 3", value: "h3" },
        { title: "Heading 4", value: "h4" },
        { title: "Quote", value: "blockquote" },
      ],
      lists: [
        { title: "Bullet", value: "bullet" },
        { title: "Numbered", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Bold", value: "strong" },
          { title: "Italic", value: "em" },
          { title: "Underline", value: "underline" },
          { title: "Strikethrough", value: "strike-through" },
          { title: "Code", value: "code" },
          {
            title: "Gold Highlight",
            value: "highlight",
            icon: () => "✦",
          },
        ],
        annotations: [
          {
            name: "link",
            type: "object",
            title: "External / Custom Link",
            icon: LinkIcon,
            fields: [
              defineField({
                name: "href",
                title: "URL",
                type: "url",
                validation: (Rule) =>
                  Rule.uri({
                    allowRelative: true,
                    scheme: ["http", "https", "mailto", "tel"],
                  }),
              }),
              defineField({
                name: "blank",
                title: "Open in new tab",
                type: "boolean",
                initialValue: true,
              }),
            ],
          },
          {
            name: "internalLink",
            type: "object",
            title: "Product Link",
            icon: DocumentIcon,
            fields: [
              defineField({
                name: "reference",
                title: "Product",
                type: "reference",
                to: [{ type: "product" }],
              }),
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: "image",
      title: "Image",
      icon: ImageIcon,
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          type: "string",
          title: "Alternative text",
          description: "Important for accessibility and SEO.",
        }),
        defineField({
          name: "caption",
          type: "string",
          title: "Caption",
        }),
      ],
    }),
    defineArrayMember({
      name: "callout",
      title: "Editorial Callout",
      type: "object",
      icon: BlockquoteIcon,
      fields: [
        defineField({
          name: "label",
          title: "Eyebrow Label",
          type: "string",
        }),
        defineField({
          name: "heading",
          title: "Heading",
          type: "string",
        }),
        defineField({
          name: "body",
          title: "Body Text",
          type: "text",
          rows: 3,
          validation: (Rule) => Rule.required(),
        }),
      ],
      preview: {
        select: { title: "heading", subtitle: "body" },
        prepare({ title, subtitle }) {
          return {
            title: title || "Editorial Callout",
            subtitle,
          };
        },
      },
    }),
    defineArrayMember({
      name: "divider",
      title: "Gold Divider",
      type: "object",
      icon: RemoveIcon,
      fields: [
        defineField({
          name: "style",
          title: "Width",
          type: "string",
          options: {
            list: [
              { title: "Short Accent", value: "short" },
              { title: "Full Width", value: "full" },
            ],
            layout: "radio",
          },
          initialValue: "short",
        }),
      ],
      preview: {
        prepare() {
          return { title: "Gold Divider" };
        },
      },
    }),
  ],
});

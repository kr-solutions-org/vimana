import { defineArrayMember, defineField, defineType } from "sanity";
import { PackageIcon } from "@sanity/icons";

const availabilityLabels: Record<string, string> = {
  "in-stock": "In Stock",
  "made-to-order": "Made to Order",
  "sold-out": "Sold Out",
};

export const product = defineType({
  name: "product",
  title: "Product",
  type: "document",
  icon: PackageIcon,
  groups: [
    { name: "details", title: "Details", default: true },
    { name: "media", title: "Images" },
    { name: "specs", title: "Specifications & Ordering" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Product Name",
      type: "string",
      group: "details",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      group: "details",
      options: { source: "name", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      group: "details",
      to: [{ type: "category" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "availability",
      title: "Availability",
      type: "string",
      group: "details",
      options: {
        list: [
          { title: "In Stock", value: "in-stock" },
          { title: "Made to Order", value: "made-to-order" },
          { title: "Sold Out", value: "sold-out" },
        ],
        layout: "radio",
      },
      initialValue: "in-stock",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "string",
      group: "details",
      description: 'Optional display price (e.g. "LKR 24,500" or "$120"). Leave empty to show "Contact for Price".',
    }),
    defineField({
      name: "shortDescription",
      title: "Short Description",
      type: "text",
      rows: 3,
      group: "details",
      description: "Shown on collection cards and used as default SEO description.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "fullDescription",
      title: "Full Description (Rich Text)",
      type: "blockContent",
      group: "details",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "images",
      title: "Product Images",
      type: "array",
      group: "media",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alternative Text",
              type: "string",
              description: "Describe the product angle or detail for accessibility.",
            }),
            defineField({
              name: "caption",
              title: "Caption",
              type: "string",
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "materials",
      title: "Materials",
      type: "array",
      group: "specs",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "dimensions",
      title: "Dimensions",
      type: "string",
      group: "specs",
      description: 'e.g. "28 cm × 18 cm × 12 cm"',
    }),
    defineField({
      name: "featured",
      title: "Featured Piece",
      type: "boolean",
      group: "specs",
      initialValue: false,
    }),
    defineField({
      name: "displayOrder",
      title: "Display Order",
      type: "number",
      group: "specs",
      initialValue: 0,
      description: "Lower numbers appear first in Featured Order.",
    }),
    defineField({
      name: "whatsappMessage",
      title: "Custom WhatsApp Inquiry Message",
      type: "text",
      rows: 2,
      group: "specs",
      description: "Optional override. Leave blank to use the default inquiry message.",
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
      group: "seo",
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "displayOrderAsc",
      by: [
        { field: "displayOrder", direction: "asc" },
        { field: "name", direction: "asc" },
      ],
    },
    {
      title: "Name A–Z",
      name: "nameAsc",
      by: [{ field: "name", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "name",
      category: "category.title",
      availability: "availability",
      price: "price",
      media: "images.0",
    },
    prepare({ title, category, availability, price, media }) {
      const status = availabilityLabels[availability] || availability || "";
      const parts = [category, status, price].filter(Boolean);
      return {
        title,
        subtitle: parts.join(" • "),
        media,
      };
    },
  },
});

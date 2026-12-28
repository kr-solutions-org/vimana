import { defineArrayMember, defineField, defineType } from "sanity";
import { CogIcon } from "@sanity/icons";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "brand", title: "Brand & Navigation", default: true },
    { name: "contact", title: "Contact & Socials" },
    { name: "footer", title: "Footer" },
    { name: "seo", title: "Default SEO" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Brand Full Name",
      type: "string",
      group: "brand",
      initialValue: "VIMĀNA Collective",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "navTitle",
      title: "Navbar Short Title",
      type: "string",
      group: "brand",
      initialValue: "VIMĀNA",
    }),
    defineField({
      name: "sinhala",
      title: "Sinhala Wordmark",
      type: "string",
      group: "brand",
      initialValue: "විමාන",
    }),
    defineField({
      name: "logo",
      title: "Navbar / Emblem Logo",
      type: "image",
      group: "brand",
      options: { hotspot: true },
      description: "Optional override for /images/brand/LogoNew.png.",
    }),
    defineField({
      name: "watermark",
      title: "Footer Watermark Image",
      type: "image",
      group: "brand",
      options: { hotspot: true },
      description: "Optional override for /images/brand/watermark.png.",
    }),
    defineField({
      name: "navItems",
      title: "Navigation Links",
      type: "array",
      group: "brand",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "href",
              title: "Path or URL",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: { title: "label", subtitle: "href" },
          },
        }),
      ],
    }),
    defineField({
      name: "whatsappNumber",
      title: "WhatsApp Number (international digits only)",
      type: "string",
      group: "contact",
      description: 'e.g. "94771234567" (no + or spaces).',
    }),
    defineField({
      name: "email",
      title: "Contact Email",
      type: "string",
      group: "contact",
      description: "Leave empty to hide on Contact & Footer.",
    }),
    defineField({
      name: "location",
      title: "Studio / Location",
      type: "string",
      group: "contact",
      description: "Leave empty to hide on Contact & Footer.",
    }),
    defineField({
      name: "instagram",
      title: "Instagram URL",
      type: "url",
      group: "contact",
    }),
    defineField({
      name: "facebook",
      title: "Facebook URL",
      type: "url",
      group: "contact",
    }),
    defineField({
      name: "extraSocialLinks",
      title: "Additional Social / Connect Links",
      type: "array",
      group: "contact",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", title: "Platform Label", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "href", title: "URL", type: "url", validation: (Rule) => Rule.required() }),
          ],
          preview: { select: { title: "label", subtitle: "href" } },
        }),
      ],
    }),
    defineField({
      name: "footerTagline",
      title: "Footer Tagline",
      type: "text",
      rows: 2,
      group: "footer",
      initialValue: "Sri Lankan heritage, craftsmanship and thoughtful living.",
    }),
    defineField({
      name: "footerExploreHeading",
      title: "Footer Explore Column Heading",
      type: "string",
      group: "footer",
      initialValue: "Explore",
    }),
    defineField({
      name: "footerConnectHeading",
      title: "Footer Connect Column Heading",
      type: "string",
      group: "footer",
      initialValue: "Connect",
    }),
    defineField({
      name: "copyrightText",
      title: "Copyright Suffix",
      type: "string",
      group: "footer",
      initialValue: "All rights reserved.",
    }),
    defineField({
      name: "defaultSeoTitle",
      title: "Default Site Title",
      type: "string",
      group: "seo",
      initialValue: "VIMĀNA Collective | The Art of Sri Lankan Heritage",
    }),
    defineField({
      name: "seoTitleTemplate",
      title: "Page Title Template",
      type: "string",
      group: "seo",
      initialValue: "%s | VIMĀNA Collective",
    }),
    defineField({
      name: "defaultSeoDescription",
      title: "Default Meta Description",
      type: "text",
      rows: 3,
      group: "seo",
      initialValue:
        "Discover the timeless beauty of Sri Lankan heritage through culture, craftsmanship and thoughtful living.",
    }),
    defineField({
      name: "defaultOgImage",
      title: "Default Social Share Image",
      type: "image",
      group: "seo",
      options: { hotspot: true },
    }),
  ],
  preview: {
    prepare() {
      return { title: "Site Settings" };
    },
  },
});

import { defineField, defineType } from "sanity";
import { EnvelopeIcon } from "@sanity/icons";

export const contactPage = defineType({
  name: "contactPage",
  title: "Contact Page",
  type: "document",
  icon: EnvelopeIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "form", title: "Form & WhatsApp Messages" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
      group: "content",
      initialValue: "VIMĀNA / CONNECT",
    }),
    defineField({
      name: "title",
      title: "Page Heading",
      type: "string",
      group: "content",
      initialValue: "Let's Connect.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "intro",
      title: "Introduction (Rich Text)",
      type: "blockContent",
      group: "content",
    }),
    defineField({
      name: "formSuccessEyebrow",
      title: "Form Success Eyebrow",
      type: "string",
      group: "form",
      initialValue: "Message Received",
    }),
    defineField({
      name: "formSuccessMessage",
      title: "Form Success Message",
      type: "string",
      group: "form",
      initialValue: "Thank you. We will be in touch soon.",
    }),
    defineField({
      name: "whatsappDefaultGreeting",
      title: "Default WhatsApp Greeting",
      type: "string",
      group: "form",
      initialValue: "Hello Vimana Collective",
    }),
    defineField({
      name: "productInquiryTemplate",
      title: "Product WhatsApp Inquiry Template",
      type: "string",
      group: "form",
      description: "Use {{product}} where the product name should appear.",
      initialValue:
        "Hello Vimana Collective, I am interested in {{product}}. Could you please share more information about this product?",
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
      return { title: "Contact Page" };
    },
  },
});

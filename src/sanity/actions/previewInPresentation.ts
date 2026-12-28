"use client";

import { EyeOpenIcon } from "@sanity/icons";
import type { DocumentActionComponent } from "sanity";

type PreviewableDoc = {
  slug?: { current?: string };
} | null;

export const previewInPresentationAction: DocumentActionComponent = (props) => {
  if (props.type !== "product" && props.type !== "category") {
    return null;
  }

  const doc = (props.draft || props.published) as PreviewableDoc;
  const slug = doc?.slug?.current?.trim();

  const targetPath =
    props.type === "product" && slug
      ? `/products/${encodeURIComponent(slug)}`
      : "/collection";

  const label = props.type === "product" ? "Preview Product" : "Preview Collection";
  const title =
    props.type === "product" && !slug
      ? "Add a URL slug to preview this product page (opens Collection for now)"
      : `Open ${targetPath} in Presentation Tool`;

  return {
    label,
    title,
    icon: EyeOpenIcon,
    onHandle: () => {
      const presentationUrl = `/studio/presentation?preview=${encodeURIComponent(targetPath)}`;
      window.location.assign(presentationUrl);
      props.onComplete();
    },
  };
};

"use client";

import { EyeOpenIcon, ThLargeIcon } from "@sanity/icons";

type SanityDoc = {
  name?: string;
  slug?: { current?: string };
  _id?: string;
};

interface ProductPreviewTabProps {
  document: {
    displayed: SanityDoc;
    draft: SanityDoc | null;
    published: SanityDoc | null;
  };
}

export default function ProductPreviewTab({ document }: ProductPreviewTabProps) {
  const { displayed, draft, published } = document;
  const slug = displayed?.slug?.current?.trim();
  const productPath = slug ? `/products/${encodeURIComponent(slug)}` : null;
  const presentationProductUrl = productPath
    ? `/studio/presentation?preview=${encodeURIComponent(productPath)}`
    : null;
  const presentationCollectionUrl = `/studio/presentation?preview=${encodeURIComponent("/collection")}`;

  const statusLabel = draft
    ? published
      ? "Unpublished draft changes"
      : "New draft (not yet published)"
    : published
      ? "Published"
      : "Unsaved product";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        maxWidth: "36rem",
        padding: "2rem",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div>
        <div
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            opacity: 0.65,
            marginBottom: "0.35rem",
          }}
        >
          Presentation Preview
        </div>
        <h2 style={{ margin: 0, fontSize: "1.4rem", fontWeight: 500 }}>
          {displayed?.name || "Untitled Product"}
        </h2>
        <p style={{ margin: "0.4rem 0 0", fontSize: "0.875rem", opacity: 0.75 }}>
          Status: <strong>{statusLabel}</strong>
        </p>
      </div>

      {productPath ? (
        <div
          style={{
            border: "1px solid rgba(128, 128, 128, 0.3)",
            borderRadius: "6px",
            padding: "0.85rem 1rem",
            fontSize: "0.85rem",
          }}
        >
          <div style={{ opacity: 0.65, marginBottom: "0.25rem" }}>Preview URL</div>
          <code>{productPath}</code>
        </div>
      ) : (
        <div
          style={{
            border: "1px solid rgba(217, 169, 78, 0.5)",
            borderRadius: "6px",
            padding: "0.85rem 1rem",
            fontSize: "0.875rem",
            lineHeight: 1.5,
          }}
        >
          Generate or enter a <strong>URL Slug</strong> in the <strong>Editor</strong> tab to
          preview this product&apos;s dedicated page. Draft changes appear live in Presentation
          before publishing.
        </div>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "0.25rem" }}>
        {presentationProductUrl && (
          <a
            href={presentationProductUrl}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.65rem 1.1rem",
              borderRadius: "4px",
              backgroundColor: "#b59a70",
              color: "#1e1612",
              fontSize: "0.875rem",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            <EyeOpenIcon />
            <span>Open Product in Presentation</span>
          </a>
        )}

        <a
          href={presentationCollectionUrl}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.65rem 1.1rem",
            borderRadius: "4px",
            border: "1px solid rgba(128, 128, 128, 0.4)",
            color: "inherit",
            fontSize: "0.875rem",
            fontWeight: 500,
            textDecoration: "none",
          }}
        >
          <ThLargeIcon />
          <span>Open Collection Preview</span>
        </a>
      </div>
    </div>
  );
}

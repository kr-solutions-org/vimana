"use client";

import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { previewInPresentationAction } from "./src/sanity/actions/previewInPresentation";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { resolve } from "./src/sanity/presentation/resolve";
import { schema, singletonTypes } from "./src/sanity/schemaTypes";
import { defaultDocumentNode, structure } from "./src/sanity/structure";

const singletonActions = new Set(["publish", "discardChanges", "restore"]);

export default defineConfig({
  name: "default",
  title: "Vimana Collective",
  basePath: "/studio",
  projectId,
  dataset,
  schema: {
    types: schema.types,
    templates: (templates) =>
      templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
  document: {
    actions: (input, context) => {
      if (singletonTypes.has(context.schemaType)) {
        return input.filter(({ action }) => action && singletonActions.has(action));
      }
      if (context.schemaType === "product" || context.schemaType === "category") {
        return [...input, previewInPresentationAction];
      }
      return input;
    },
  },
  plugins: [
    structureTool({ structure, defaultDocumentNode }),
    presentationTool({
      resolve,
      previewUrl: {
        previewMode: {
          enable: "/api/draft-mode/enable",
          // Keep preview access scoped to authenticated Studio sessions.
          shareAccess: false,
        },
      },
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});

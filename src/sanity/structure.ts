import type { StructureResolver } from "sanity/structure";
import {
  CogIcon,
  HomeIcon,
  BookIcon,
  ThLargeIcon,
  SparklesIcon,
  EnvelopeIcon,
} from "@sanity/icons";
import { singletonTypes } from "./schemaTypes";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("VIMĀNA Content")
    .items([
      S.listItem()
        .title("Site Settings")
        .id("siteSettings")
        .icon(CogIcon)
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      S.listItem()
        .title("Home Page")
        .id("homePage")
        .icon(HomeIcon)
        .child(S.document().schemaType("homePage").documentId("homePage")),
      S.listItem()
        .title("Our Story Page")
        .id("ourStoryPage")
        .icon(BookIcon)
        .child(S.document().schemaType("ourStoryPage").documentId("ourStoryPage")),
      S.listItem()
        .title("Collection Page")
        .id("collectionPage")
        .icon(ThLargeIcon)
        .child(S.document().schemaType("collectionPage").documentId("collectionPage")),
      S.listItem()
        .title("Heritage Page")
        .id("heritagePage")
        .icon(SparklesIcon)
        .child(S.document().schemaType("heritagePage").documentId("heritagePage")),
      S.listItem()
        .title("Contact Page")
        .id("contactPage")
        .icon(EnvelopeIcon)
        .child(S.document().schemaType("contactPage").documentId("contactPage")),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (listItem) => !singletonTypes.has(listItem.getId() ?? "")
      ),
    ]);

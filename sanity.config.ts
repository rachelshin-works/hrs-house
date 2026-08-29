import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";
import { dataset, projectId, studioBasePath } from "./sanity/env";

export default defineConfig({
  name: "default",
  title: "Rachel Portfolio",
  projectId,
  dataset,
  basePath: studioBasePath,
  plugins: [structureTool({ structure }), visionTool()],
  schema: {
    types: schemaTypes,
  },
});

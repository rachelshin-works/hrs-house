import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

const isProduction = process.env.NODE_ENV === "production";

export const client = createClient({
  projectId: projectId || "placeholder",
  dataset,
  apiVersion,
  useCdn: isProduction,
  perspective: "published",
});

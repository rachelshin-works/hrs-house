import { ColorThemeProvider } from "@/components/ColorThemeProvider";
import { Sidebar } from "@/components/Sidebar";
import { ProjectIndex } from "@/components/ProjectIndex";
import {
  mockCategories,
  mockColorPacks,
  mockProjects,
  mockSiteSettings,
} from "@/lib/mockData";
import { client } from "../../sanity/lib/client";
import {
  categoriesQuery,
  colorPacksQuery,
  projectsQuery,
  siteSettingsQuery,
} from "../../sanity/lib/queries";
import { isSanityConfigured } from "../../sanity/env";
import type { Category, ColorPack, Project, SiteSettings } from "@/types";

const isProduction = process.env.NODE_ENV === "production";
const fetchOptions = isProduction
  ? { next: { revalidate: 60 } as const }
  : { cache: "no-store" as const };

export const revalidate = isProduction ? 60 : 0;

async function getData(): Promise<{
  projects: Project[];
  categories: Category[];
  colorPacks: ColorPack[];
  settings: SiteSettings | null;
}> {
  if (!isSanityConfigured) {
    return {
      projects: mockProjects,
      categories: mockCategories,
      colorPacks: mockColorPacks,
      settings: mockSiteSettings,
    };
  }

  const [projects, categories, colorPacks, settings] = await Promise.all([
    client.fetch<Project[]>(projectsQuery, {}, fetchOptions),
    client.fetch<Category[]>(categoriesQuery, {}, fetchOptions),
    client.fetch<ColorPack[]>(colorPacksQuery, {}, fetchOptions),
    client.fetch<SiteSettings | null>(siteSettingsQuery, {}, fetchOptions),
  ]);

  return {
    projects: projects ?? [],
    categories: categories ?? [],
    colorPacks: colorPacks?.length ? colorPacks : mockColorPacks,
    settings: settings ?? null,
  };
}

export default async function HomePage() {
  const { projects, categories, colorPacks, settings } = await getData();

  return (
    <ColorThemeProvider colorPacks={colorPacks}>
      <div className="page">
        <Sidebar settings={settings} />
        <main className="main">
          <ProjectIndex projects={projects} categories={categories} />
        </main>
      </div>
    </ColorThemeProvider>
  );
}

import { SiteHeader } from "@/components/site-header";
import { RunwayArchive } from "@/components/runway-archive";
import { SiteFooter } from "@/components/site-footer";
import { getFeaturedRunways } from "../../lib/runways";
import { DISCOVER_QUERIES, PLACEHOLDER_QUERIES } from "../../lib/runway-data";

export default async function Home() {
  const featuredRunways = await getFeaturedRunways();

  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader />
      <RunwayArchive
        initialRunways={featuredRunways}
        discoverQueries={DISCOVER_QUERIES}
        placeholderQueries={PLACEHOLDER_QUERIES}
      />
      <SiteFooter />
    </div>
  );
}

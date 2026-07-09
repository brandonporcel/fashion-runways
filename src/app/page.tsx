import { SiteHeader } from "@/components/site-header";
import { RunwayArchive } from "@/components/runway-archive";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader />
      <RunwayArchive />
      <SiteFooter />
    </div>
  );
}

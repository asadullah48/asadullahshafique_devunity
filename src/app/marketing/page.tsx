import { bilingualMetadata } from "@/lib/page-metadata";
import PerformanceMarketing from "@/components/PerformanceMarketing";
import Footer from "@/components/Footer";
import PageHeading from "@/components/PageHeading";

export const metadata = bilingualMetadata(
  "en",
  "/marketing",
  "Performance Marketing | Asadullah Shafique",
  "How I plan and measure paid campaigns: twelve funnel disciplines with their formulas. Method only, no client results claimed."
);

export default function MarketingPage() {
  return (
    <>
      <PageHeading k="pages.marketing" />
      <PerformanceMarketing />
      <Footer />
    </>
  );
}

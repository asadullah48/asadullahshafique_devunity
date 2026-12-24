import { bilingualMetadata } from "@/lib/page-metadata";
import Projects from "@/components/Projects";
import Hackathons from "@/components/Hackathons";
import Footer from "@/components/Footer";
import PageHeading from "@/components/PageHeading";
import portfolio from "../../../backend/knowledge/portfolio.json";

export const metadata = bilingualMetadata(
  "en",
  "/projects",
  "Projects | Asadullah Shafique",
  "Every project, grouped by tier: flagship agent systems, business software and reference implementations on synthetic data."
);

export default function ProjectsPage() {
  return (
    <>
      <PageHeading k="pages.projects" />
      <Projects />
      <Hackathons results={portfolio.hackathons.results} />
      <Footer />
    </>
  );
}

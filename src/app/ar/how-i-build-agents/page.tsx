import { bilingualMetadata } from "@/lib/page-metadata";
import AgentDepth from "@/components/AgentDepth";
import AgentEngineering from "@/components/AgentEngineering";
import PageHeading from "@/components/PageHeading";

export const metadata = bilingualMetadata(
  "ar",
  "/how-i-build-agents",
  "كيف أبني الوكلاء | أسد الله شفيق",
  "الضوابط والاختبارات والتوجيه في مشاريعي المرجعية ذات البيانات الاصطناعية."
);

// The English page's long-form prose has no translation, so this twin leads with
// the translated methodology section instead.
export default function HowIBuildAgentsArPage() {
  return (
    <>
      <PageHeading k="pages.howIBuild" />
      <AgentEngineering />
      <AgentDepth />
    </>
  );
}

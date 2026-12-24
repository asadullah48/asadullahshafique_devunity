"use client";

import { useLocale } from "@/context/LocaleContext";

const source = "https://github.com/asadullah48/asadullahshafique_devunity/blob/2dcd8a6";

const tools = [
  {
    name: "OpenAI Agents SDK",
    use: "I use a triage agent to hand a request to one specialist, with typed shared context and a fallback when the SDK or model is unavailable.",
    ar: "أستخدم وكيل فرز يحوّل كل طلب إلى متخصص واحد، مع سياق مشترك محدد الأنواع ومسار بديل عند تعذّر الـ SDK أو النموذج.",
    path: "backend/orchestration/orchestrator.py",
  },
  {
    name: "MCP · FastMCP",
    use: "I expose portfolio data as tools through a FastMCP server over Streamable HTTP. The older REST endpoints are a separate compatibility layer.",
    ar: "أعرض بيانات المعرض كأدوات عبر خادم FastMCP باستخدام Streamable HTTP. أما نقاط REST الأقدم فهي طبقة توافق منفصلة.",
    path: "backend/mcp_server.py",
  },
  {
    name: "Guardrails",
    nameAr: "حواجز الحماية",
    use: "I check requests against written rules. The first check matches text and needs no model; it runs alongside the routing model, not before it. These checks have limits; they do not guarantee that every answer is safe or correct.",
    ar: "أفحص الطلبات وفق قواعد مكتوبة. الفحص الأول يطابق النص ولا يحتاج إلى نموذج، ويعمل بالتزامن مع نموذج التوجيه لا قبله. لهذه الفحوص حدود، ولا تضمن أن تكون كل إجابة آمنة أو صحيحة.",
    path: "backend/constitution/__init__.py",
  },
  {
    name: "Evals and regression tests",
    nameAr: "التقييمات واختبارات التراجع",
    use: "I check routing, tool calls and answer content, with a separate model judge for response quality. Model-based evals need a configured provider; source code alone is not a passing result.",
    ar: "أفحص التوجيه واستدعاءات الأدوات ومحتوى الإجابات، مع نموذج منفصل يحكم على جودة الرد. تحتاج التقييمات المعتمدة على نموذج إلى مزوّد مُعدّ؛ ووجود الشيفرة وحده لا يعني نجاح الاختبار.",
    path: "evals/README.md",
  },
];

export default function AgentToolkit() {
  const ar = useLocale().locale === "ar";
  return (
    <section id="agent-toolkit" aria-labelledby="agent-toolkit-title" className="container mx-auto scroll-mt-24 px-6 py-16">
      <p className="mb-3 font-mono text-xs uppercase tracking-widest text-brand">{ar ? "أدوات مع دليل من الشيفرة" : "Tools with source evidence"}</p>
      <h2 id="agent-toolkit-title" className="font-display text-3xl font-bold text-foreground lg:text-4xl">{ar ? "أدواتي لبناء الوكلاء" : "My agent toolkit"}</h2>
      <p className="mt-4 max-w-3xl text-muted-foreground">
        {ar
          ? "هذه أدوات أستخدمها في خادم هذا المعرض. يعرض كل رابط شيفرة التنفيذ."
          : "These are tools I use in this portfolio’s backend. Each link shows the implementation and what I use it for."}
      </p>
      <dl className="mt-8 divide-y divide-border border-y border-border">
        {tools.map((tool) => {
          const name = (ar && tool.nameAr) || tool.name;
          return (
          <div key={tool.name} className="grid gap-3 py-6 md:grid-cols-[15rem_1fr] md:gap-8">
            <dt className="font-semibold"><bdi>{name}</bdi></dt>
            <dd className="min-w-0">
              <p className="max-w-3xl text-muted-foreground">{ar ? tool.ar : tool.use}</p>
              <a href={`${source}/${tool.path}`} className="mt-3 inline-block rounded-sm text-sm text-brand underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                {ar ? <>عرض شيفرة <bdi>{name}</bdi> ←</> : `View ${name} source →`}
              </a>
            </dd>
          </div>
          );
        })}
      </dl>
      <p className="mt-6 max-w-3xl text-sm text-muted-foreground">
        {ar
          ? "تستخدم مشاريعي المرجعية مفتوحة المصدر متعددة الوكلاء بيانات اصطناعية. وهي أمثلة تعليمية وهندسية، وليست دليلاً على عملاء فعليين أو نتائج أعمال مدفوعة."
          : "My open-source multi-agent reference projects use synthetic data. They are learning and engineering examples, not evidence of production customers or paid client results."}
      </p>
    </section>
  );
}

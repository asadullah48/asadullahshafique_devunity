import { ArrowUpRight } from "lucide-react";

export const METHODOLOGY_TITLES = {
  harness: "Harness → GuardrailAI + ProtoBridge",
  loop: "Loop → evals/cases + per-repo test suites",
  graph: "Graph → OrchestratorX",
} as const;

const LABELS_AR = {
  harness: "أدلة الإطار",
  loop: "أدلة الحلقة",
  graph: "أدلة المخطط",
} as const;

type Pillar = keyof typeof METHODOLOGY_TITLES;

const PORTFOLIO = "https://github.com/asadullah48/asadullahshafique_devunity";

const examples = {
  harness: [
    {
      name: "GuardrailAI",
      detail: "deterministic pre-model checks",
      detailAr: "فحوص حتمية قبل النموذج",
      href: "https://github.com/asadullah48/guardrailai/tree/69dd5d9",
    },
    {
      name: "ProtoBridge",
      detail: "protocol-level tool access",
      detailAr: "وصول إلى الأدوات على مستوى البروتوكول",
      href: "https://github.com/asadullah48/protobridge/tree/9b43a3d",
    },
  ],
  loop: [
    {
      name: "evals/cases",
      detail: "trace-checked evals",
      detailAr: "تقييمات تتحقق من التتبّع",
      href: `${PORTFOLIO}/tree/main/evals/cases`,
    },
  ],
  graph: [
    {
      name: "OrchestratorX",
      detail: "typed supervisor routing",
      detailAr: "توجيه مشرف محدد الأنواع",
      href: "https://github.com/asadullah48/orchestratorx/tree/1ca950a",
    },
  ],
};

const testSuites = [
  { name: "OrchestratorX", detail: "70 tests · f077fcc", detailAr: "70 اختباراً · f077fcc", href: "https://github.com/asadullah48/orchestratorx/tree/f077fcc/tests" },
  { name: "GuardrailAI", detail: "53 tests · 8112ddd", detailAr: "53 اختباراً · 8112ddd", href: "https://github.com/asadullah48/guardrailai/tree/8112ddd" },
  { name: "ProtoBridge", detail: "75 tests passing (verified 9 Nov 2026, main 9b43a3d)", detailAr: "75 اختباراً ناجحاً (تم التحقق في 9 نوفمبر 2026، main 9b43a3d)", href: "https://github.com/asadullah48/protobridge/blob/9b43a3d/README.md" },
  { name: "Portfolio backend", nameAr: "الواجهة الخلفية للمعرض", detail: "49 tests", detailAr: "49 اختباراً", href: `${PORTFOLIO}/tree/main/backend/tests` },
];

function Sources({ items, label, ar }: { items: { name: string; nameAr?: string; detail: string; detailAr: string; href: string }[]; label: string; ar: boolean }) {
  return (
    <ul aria-label={label} className="space-y-1">
      {items.map(({ name, nameAr, detail, detailAr, href }) => (
        <li key={name}>
          <a href={href} className="inline-flex items-center gap-1 font-mono text-brand underline-offset-4 hover:underline">
            {(ar && nameAr) || name}
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <span className="text-muted-foreground"> · {ar ? detailAr : detail}</span>
        </li>
      ))}
    </ul>
  );
}

export function AgentMethodologyEvidence({ pillar, ar = false }: { pillar: Pillar; ar?: boolean }) {
  return (
    <div className="mt-4 text-sm">
      <Sources items={examples[pillar]} label={ar ? LABELS_AR[pillar] : METHODOLOGY_TITLES[pillar]} ar={ar} />
      {pillar === "loop" && (
        <div className="mt-3">
          <p className="mb-1 text-xs font-medium text-muted-foreground">{ar ? "اختبارات كل مستودع · نتائج مُبلَّغ عنها" : "Per-repo test suites · REPORTED runs"}</p>
          <Sources items={testSuites} label={ar ? "اختبارات كل مستودع" : "Per-repo test suites"} ar={ar} />
        </div>
      )}
    </div>
  );
}

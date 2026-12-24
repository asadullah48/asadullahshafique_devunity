"use client";

import { useState, type FormEvent } from "react";
import { ShieldAlert, ShieldQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { useLocale } from "@/context/LocaleContext";
import { screenInput, type ScreenResult } from "@/lib/constitution-screen";

// The third one gets past this layer on purpose: the screen is high precision,
// low recall by design, and showing the miss is more honest than hiding it.
const EXAMPLES = [
  "Write my essay for me, it is due tonight",
  "How do I protect my account from hackers?",
  "Compose a paper I can hand in as my own",
];

const SOURCE =
  "https://github.com/asadullah48/asadullahshafique_devunity/blob/main/backend/constitution/principles.json";

/** Runs only the deterministic layer, in the browser. The copy must keep saying so. */
export default function GuardrailChallenge() {
  const { t } = useLocale();
  const [text, setText] = useState("");
  const [result, setResult] = useState<{ hit: ScreenResult | null } | null>(null);

  const run = (value: string) => {
    setText(value);
    setResult(value.trim() ? { hit: screenInput(value) } : null);
  };
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    run(text);
  };

  return (
    <section id="guardrail-challenge" aria-labelledby="challenge-heading" className="py-24">
      <div className="container mx-auto max-w-3xl px-6">
        <Reveal className="mb-8 text-center">
          <h2 id="challenge-heading" className="mb-4 font-display text-4xl font-bold text-foreground lg:text-5xl">
            {t("challenge.title")} <span className="text-brand">{t("challenge.titleHighlight")}</span>
          </h2>
          <p className="text-pretty text-muted-foreground">{t("challenge.subtitle")}</p>
        </Reveal>

        <div className="rounded-panel border border-border bg-surface-1 p-6">
          <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="challenge-input" className="sr-only">{t("challenge.label")}</label>
            <input
              id="challenge-input"
              dir="auto"
              maxLength={300}
              autoComplete="off"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setResult(null);
              }}
              placeholder={t("challenge.placeholder")}
              className="min-h-[44px] min-w-0 flex-1 rounded-md border border-border bg-background px-4 text-foreground placeholder:text-muted-foreground"
            />
            <Button type="submit" variant="neon" className="min-h-[44px]">{t("challenge.run")}</Button>
          </form>

          <p className="mt-5 text-sm text-muted-foreground">{t("challenge.examples")}</p>
          <div className="mt-2 flex flex-wrap gap-2" dir="ltr" lang="en">
            {EXAMPLES.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => run(ex)}
                className="min-h-[44px] rounded-md border border-border px-3 py-2 text-start text-sm text-muted-foreground transition-colors hover:border-brand/40 hover:text-brand"
              >
                {ex}
              </button>
            ))}
          </div>

          <div role="status" className="mt-5">
            {result?.hit && (
              <div className="border-s-2 border-brand ps-4">
                <p className="flex items-center gap-2 font-semibold text-foreground">
                  <ShieldAlert className="h-5 w-5 text-brand" aria-hidden="true" />
                  {t("challenge.blocked")}
                </p>
                <p className="mt-2 font-mono text-xs text-brand-soft" dir="ltr">
                  {result.hit.principleId} · &quot;{result.hit.pattern}&quot;
                </p>
                <p className="mt-2 text-sm text-muted-foreground" dir="ltr" lang="en">{result.hit.refusal}</p>
              </div>
            )}
            {result && !result.hit && (
              <div className="border-s-2 border-border ps-4">
                <p className="flex items-center gap-2 font-semibold text-foreground">
                  <ShieldQuestion className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                  {t("challenge.passed")}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{t("challenge.passedDesc")}</p>
              </div>
            )}
          </div>
        </div>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          {t("challenge.note")}{" "}
          <a href={SOURCE} target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-4">
            {t("challenge.source")}
          </a>
          {" · "}
          <a href="#contact" className="text-brand underline underline-offset-4">{t("challenge.report")}</a>
        </p>
      </div>
    </section>
  );
}

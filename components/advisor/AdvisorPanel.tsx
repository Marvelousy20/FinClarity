"use client";

import { useState } from "react";
import Link from "next/link";
import { demoAdvisor, suggestedQuestions } from "@/lib/services/advisor";
import type { ChatMessage } from "@/lib/types";
import { PageHeader } from "@/components/app/PageHeader";
import { DemoNote } from "@/components/ui/DemoNote";
import { Button } from "@/components/ui/Button";
import { controlClass } from "@/components/ui/Field";

export function AdvisorPanel() {
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [pending, setPending] = useState(false);

  async function ask(question: string) {
    const text = question.trim();
    if (!text || pending) return;
    setDraft("");
    setMessages((current) => [...current, { id: `u-${Date.now()}`, role: "user", text }]);
    setPending(true);
    try {
      const reply = await demoAdvisor.ask(text);
      setMessages((current) => [...current, { id: `a-${Date.now()}`, role: "assistant", reply }]);
    } catch (error) {
      const message = error instanceof Error ? error.message : "The demo advisor failed.";
      setMessages((current) => [...current, { id: `e-${Date.now()}`, role: "error", text: message }]);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="grid gap-8">
      <PageHeader
        eyebrow="Analyst"
        title="Ask the question you actually have."
        description="Where the money went, which costs look heavy, whether a hire fits. Answers use the Bloom Fashion November figures. This is a prepared demo, not a live model. The arithmetic is done in the app."
      />
      <DemoNote>
        This is not a live analysis. Type “simulate error” if you want to see the failure state. Nothing is sent to an AI provider.
      </DemoNote>

      <div className="grid gap-3 sm:grid-cols-2">
        {suggestedQuestions.map((question) => (
          <button
            key={question}
            type="button"
            onClick={() => ask(question)}
            disabled={pending}
            className="border border-border bg-surface px-4 py-3 text-left text-sm transition-colors hover:border-foreground/30 hover:bg-surface-hover disabled:opacity-50"
          >
            {question}
          </button>
        ))}
      </div>

      <section className="min-h-64 border border-border bg-surface" aria-live="polite">
        {messages.length === 0 && !pending ? (
          <div className="px-5 py-10">
            <p className="text-lg font-medium">No question yet.</p>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
              Start with a hire, a dip in profit, costs, performance, or what to watch. If the sample cannot support an answer, the response will say so.
            </p>
          </div>
        ) : (
          <ol className="divide-y divide-border">
            {messages.map((message) => (
              <li key={message.id} className="px-5 py-5">
                {message.role === "user" ? (
                  <p className="text-sm font-medium">{message.text}</p>
                ) : message.role === "error" ? (
                  <div role="alert">
                    <p className="eyebrow text-danger">Demo error</p>
                    <p className="mt-2 text-sm">{message.text}</p>
                    <Button type="button" size="sm" variant="secondary" className="mt-3" onClick={() => ask(suggestedQuestions[0])}>
                      Try a suggested question
                    </Button>
                  </div>
                ) : (
                  <article>
                    <p className="eyebrow">Demo response · not a live analysis</p>
                    <h2 className="mt-3 text-xl font-medium tracking-[-0.02em]">{message.reply.directAnswer}</h2>
                    {message.reply.figures.length > 0 ? (
                      <dl className="mt-4 grid gap-px border border-border bg-border sm:grid-cols-2">
                        {message.reply.figures.map((figure) => (
                          <div key={figure.label} className="bg-background px-3 py-3">
                            <dt className="text-xs text-muted-foreground">{figure.label}</dt>
                            <dd className="mt-1 text-sm font-medium tabular-nums">{figure.value}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{message.reply.explanation}</p>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <div>
                        <h3 className="text-sm font-medium">Risks and assumptions</h3>
                        <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-muted-foreground">
                          {message.reply.risks.map((risk) => (
                            <li key={risk}>{risk}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium">Next steps</h3>
                        <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-muted-foreground">
                          {message.reply.nextSteps.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-4">
                      {message.reply.links.map((link) => (
                        <Link key={link.href + link.label} href={link.href} className="link-underline text-sm font-medium">
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </article>
                )}
              </li>
            ))}
            {pending ? <li className="px-5 py-5 text-sm text-muted-foreground">Preparing a demo response…</li> : null}
          </ol>
        )}
      </section>

      <form
        className="grid gap-3 border border-border bg-background p-4 sm:grid-cols-[1fr_auto]"
        onSubmit={(event) => {
          event.preventDefault();
          void ask(draft);
        }}
      >
        <label className="grid gap-1 text-sm">
          <span className="text-muted-foreground">Ask about the sample business</span>
          <input value={draft} onChange={(event) => setDraft(event.target.value)} className={controlClass} placeholder="Can I afford another employee?" />
        </label>
        <div className="flex items-end">
          <Button type="submit" disabled={pending || draft.trim().length === 0}>
            Send
          </Button>
        </div>
      </form>
      <p className="text-xs text-muted-foreground">This conversation stays on the page until you leave. It is not stored on a server.</p>
    </div>
  );
}

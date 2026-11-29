"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { pipeline } from "@/lib/data/marketing";
import { sampleDocuments } from "@/lib/data/demo-finance";
import { CATEGORIES, type Category, type ReviewStatus, type UploadedFileMeta } from "@/lib/types";
import { useDemo } from "@/lib/demo/store";
import { formatBytes, formatDate, formatSigned } from "@/lib/finance/money";
import { treatmentLabel, treatmentOf } from "@/lib/finance/treatment";
import { PageHeader } from "@/components/app/PageHeader";
import { DemoNote } from "@/components/ui/DemoNote";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { controlClass } from "@/components/ui/Field";

const MAX_BYTES = 10 * 1024 * 1024;
const EXTENSIONS = new Set(["pdf", "csv", "xls", "xlsx", "jpg", "jpeg", "png"]);

const statusOptions: Array<{ value: "all" | ReviewStatus; label: string }> = [
  { value: "all", label: "All statuses" },
  { value: "needs_review", label: "Needs review" },
  { value: "confirmed", label: "Confirmed" },
  { value: "flagged", label: "Flagged" },
  { value: "personal", label: "Personal" },
];

function extensionOf(name: string) {
  return name.split(".").pop()?.toLowerCase() ?? "";
}

function statusCopy(status: ReviewStatus) {
  switch (status) {
    case "needs_review":
      return "Needs review";
    case "confirmed":
      return "Confirmed";
    case "flagged":
      return "Flagged";
    case "personal":
      return "Personal";
  }
}

export function ImportWorkspace() {
  const demo = useDemo();
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const status = params.get("status") ?? "all";
  const category = params.get("category") ?? "all";
  const [query, setQuery] = useState("");
  const [duplicatesOnly, setDuplicatesOnly] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const [stepIndex, setStepIndex] = useState(-1);

  function replaceFilter(key: "status" | "category", value: string) {
    const next = new URLSearchParams(params.toString());
    if (value === "all") next.delete(key);
    else next.set(key, value);
    const queryString = next.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
  }

  useEffect(() => {
    if (phase !== "running") return;
    let cancelled = false;
    let timer = 0;
    const tick = (index: number) => {
      if (cancelled) return;
      setStepIndex(index);
      if (index >= 3) {
        demo.markFilesReady();
        setPhase("done");
        return;
      }
      timer = window.setTimeout(() => tick(index + 1), 550);
    };
    tick(0);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
    // markFilesReady identity changes with state; the run should not restart mid-flight.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  function addSelected(list: FileList | File[]) {
    const incoming = Array.from(list);
    const next: UploadedFileMeta[] = [];
    const problems: string[] = [];
    incoming.forEach((file) => {
      const extension = extensionOf(file.name);
      if (!EXTENSIONS.has(extension)) {
        problems.push(`${file.name} is not an accepted type.`);
        return;
      }
      if (file.size > MAX_BYTES) {
        problems.push(`${file.name} is over 10 MB.`);
        return;
      }
      next.push({
        id: `${file.name}-${file.size}-${file.lastModified}`,
        name: file.name,
        size: file.size,
        typeLabel: extension.toUpperCase(),
        status: "selected",
        message: "Selected in this browser. Not uploaded.",
      });
    });
    if (problems.length) setError(problems.join(" "));
    else setError(null);
    if (next.length) demo.addFiles(next);
  }

  const statementCount = demo.transactions.filter((transaction) => transaction.source === "Sample statement").length;
  const sheetCount = demo.transactions.filter((transaction) => transaction.source === "Sales spreadsheet").length;

  const visible = useMemo(() => {
    return demo.transactions.filter((transaction) => {
      if (query && !transaction.description.toLowerCase().includes(query.toLowerCase())) return false;
      if (status !== "all" && transaction.status !== status) return false;
      if (category !== "all" && transaction.category !== category) return false;
      if (duplicatesOnly && !transaction.possibleDuplicateOf) return false;
      return true;
    });
  }, [category, demo.transactions, duplicatesOnly, query, status]);

  return (
    <div className="grid gap-8">
      <PageHeader
        eyebrow="Upload"
        title="Give the analyst your files"
        description="Upload the statements, receipts, invoices and spreadsheets you already have. Files stay in this browser and are not extracted. You confirm a sample line only when the reading is uncertain."
      />
      <DemoNote>
        The sample statement stands for 142 lines the analyst would read. This queue is the lines it is unsure about, including 8 spreadsheet rows. Confirming a line does not recalculate the November briefing totals.
      </DemoNote>

      <section className="grid gap-px border border-border bg-border lg:grid-cols-2">
        {sampleDocuments.map((document) => (
          <article key={document.id} className="bg-surface p-5">
            <p className="eyebrow">{document.kind}</p>
            <h2 className="mt-2 text-lg font-medium">{document.name}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{document.detail}</p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Demo data · not uploaded</p>
          </article>
        ))}
      </section>

      <section className="border border-border bg-surface p-5 sm:p-6">
        <h2 className="text-lg font-medium">Upload a file you already have</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Bank statements: PDF, CSV, Excel. Receipts: JPG, PNG, PDF. Sales records and invoices: Excel, CSV, PDF. Up to 10 MB each.
        </p>
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            addSelected(event.dataTransfer.files);
          }}
          className={`mt-5 border border-dashed px-5 py-10 text-center ${dragging ? "border-foreground bg-muted" : "border-border"}`}
        >
          <p className="text-sm">Drag a file here, or browse.</p>
          <label className="mt-4 inline-flex h-11 cursor-pointer items-center border border-border px-4 text-sm font-medium">
            Browse files
            <input
              type="file"
              className="sr-only"
              multiple
              accept=".pdf,.csv,.xls,.xlsx,.jpg,.jpeg,.png"
              onChange={(event) => {
                if (event.target.files) addSelected(event.target.files);
                event.target.value = "";
              }}
            />
          </label>
        </div>
        {error ? (
          <p role="alert" className="mt-3 text-sm text-danger">
            {error}
          </p>
        ) : null}
        {demo.files.length > 0 ? (
          <ul className="mt-5 divide-y divide-border border border-border">
            {demo.files.map((file) => (
              <li key={file.id} className="flex flex-wrap items-center justify-between gap-3 px-3 py-3 text-sm">
                <span>
                  <span className="block font-medium">{file.name}</span>
                  <span className="text-muted-foreground">
                    {file.typeLabel} · {formatBytes(file.size)} · {file.message}
                  </span>
                </span>
                <button type="button" className="link-underline text-sm" onClick={() => demo.removeFile(file.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-muted-foreground">No file selected. The sample review set below is still available.</p>
        )}
        <div className="mt-5 flex flex-wrap gap-3">
          <Button
            type="button"
            onClick={() => {
              if (demo.files.length === 0) {
                setError("Select a file to run the demo pipeline. The sample review set is already loaded without it.");
                return;
              }
              setError(null);
              setStepIndex(-1);
              setPhase("running");
            }}
            disabled={phase === "running"}
          >
            {phase === "running" ? "Reading the sample…" : "Show a sample reading"}
          </Button>
        </div>
        <ol className="mt-6 grid gap-2" aria-live="polite">
          {pipeline.map((step, index) => {
            const active = phase === "running" && stepIndex === index;
            const done = phase === "done" ? index < 4 : phase === "running" && index < stepIndex;
            const later = index >= 4;
            return (
              <li key={step} className="flex items-baseline justify-between gap-3 border-t border-border pt-2 text-sm">
                <span>
                  <span className="mr-2 font-mono text-[11px] text-muted-foreground">0{index + 1}</span>
                  {step}
                </span>
                <span className="text-xs text-muted-foreground">
                  {later ? "Uses the loaded sample" : done ? "Demo step finished" : active ? "In progress" : "Waiting"}
                </span>
              </li>
            );
          })}
        </ol>
        {phase === "running" ? (
          <div className="mt-4 h-1 bg-muted" aria-valuemin={0} aria-valuemax={4} aria-valuenow={stepIndex + 1} role="progressbar" aria-label="Demo processing">
            <div className="h-full bg-foreground transition-[width]" style={{ width: `${((stepIndex + 1) / 4) * 100}%` }} />
          </div>
        ) : null}
        {phase === "done" ? (
          <p className="mt-4 text-sm text-muted-foreground">
            Demo processing finished. Nothing was uploaded, and the file was not read by an extraction service. The review set below is the Bloom Fashion sample.
          </p>
        ) : null}
      </section>

      <section className="grid gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-medium">Lines the analyst is unsure about</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {statementCount} statement lines and {sheetCount} spreadsheet rows in this queue. {visible.length} shown.
            </p>
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-4">
          <label className="grid gap-1 text-sm md:col-span-2">
            <span className="text-muted-foreground">Search description</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} className={controlClass} placeholder="Meta, rent, owner…" />
          </label>
          <label className="grid gap-1 text-sm">
            <span className="text-muted-foreground">Status</span>
            <select value={status} onChange={(event) => replaceFilter("status", event.target.value)} className={controlClass}>
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm">
            <span className="text-muted-foreground">Category</span>
            <select value={category} onChange={(event) => replaceFilter("category", event.target.value)} className={controlClass}>
              <option value="all">All categories</option>
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="inline-flex items-center gap-2 text-sm">
          <input type="checkbox" checked={duplicatesOnly} onChange={(event) => setDuplicatesOnly(event.target.checked)} className="size-4 accent-[var(--primary)]" />
          Possible duplicates only
        </label>

        {visible.length === 0 ? (
          <p className="border border-border bg-surface px-4 py-8 text-sm text-muted-foreground">No lines match those filters.</p>
        ) : (
          <ul className="grid gap-3">
            {visible.map((transaction) => {
              const treatment = treatmentOf(transaction.category);
              const blocked = transaction.category === "Needs review";
              return (
                <li key={transaction.id} id={`row-${transaction.id}`} className="border border-border bg-surface p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-medium">{transaction.description}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {formatDate(transaction.date)} · {transaction.source}
                      </p>
                    </div>
                    <p className="text-lg font-medium tabular-nums">{formatSigned(transaction.amount)}</p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge tone={transaction.status === "needs_review" ? "caution" : transaction.status === "confirmed" ? "positive" : "outline"}>
                      {statusCopy(transaction.status)}
                    </Badge>
                    <Badge tone={treatment === "excluded" ? "outline" : treatment === "unresolved" ? "caution" : "neutral"}>
                      {treatmentLabel(treatment)}
                    </Badge>
                    {transaction.possibleDuplicateOf ? <Badge tone="caution">Possible duplicate</Badge> : null}
                  </div>
                  {transaction.note ? <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{transaction.note}</p> : null}
                  <div className="mt-4 grid gap-3 lg:grid-cols-[1fr_auto]">
                    <label className="grid gap-1 text-sm">
                      <span className="text-muted-foreground">Suggested category</span>
                      <select
                        value={transaction.category}
                        onChange={(event) => demo.setCategory(transaction.id, event.target.value as Category)}
                        className={controlClass}
                        aria-label={`Category for ${transaction.description}`}
                      >
                        {CATEGORIES.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </label>
                    <div className="flex flex-wrap items-end gap-2">
                      <Button type="button" size="sm" disabled={blocked || transaction.status === "confirmed"} onClick={() => demo.confirmTransaction(transaction.id)}>
                        Confirm
                      </Button>
                      <Button type="button" size="sm" variant="secondary" onClick={() => demo.markPersonal(transaction.id)}>
                        Mark personal
                      </Button>
                      <Button type="button" size="sm" variant="ghost" onClick={() => demo.flagTransaction(transaction.id)}>
                        Flag for later
                      </Button>
                    </div>
                  </div>
                  {blocked ? (
                    <p className="mt-2 text-sm text-caution">Choose a category before confirming. This line will not be filed automatically.</p>
                  ) : null}
                  {transaction.possibleDuplicateOf ? (
                    <button
                      type="button"
                      className="link-underline mt-3 text-sm"
                      onClick={() => document.getElementById(`row-${transaction.possibleDuplicateOf}`)?.scrollIntoView({ behavior: "smooth", block: "center" })}
                    >
                      Show the matching line
                    </button>
                  ) : null}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { ImportWorkspace } from "@/components/import/ImportWorkspace";

export const metadata: Metadata = { title: "Import records" };

export default function ImportPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Loading records…</p>}>
      <ImportWorkspace />
    </Suspense>
  );
}

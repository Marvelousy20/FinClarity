import Link from "next/link";

export default function NotFound() {
  return (
    <main id="content" className="mx-auto flex min-h-[70vh] w-full max-w-xl flex-col justify-center px-6">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl font-medium tracking-[-0.03em]">That page is not in the product.</h1>
      <p className="mt-3 text-sm text-muted-foreground">That link does not match a page. Head back, or write to hello@monivvia.com.</p>
      <Link href="/" className="link-underline mt-6 text-sm font-medium">
        Back to monivvia
      </Link>
    </main>
  );
}

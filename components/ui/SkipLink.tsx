export function SkipLink() {
  return (
    <a
      href="#content"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:bg-foreground focus:px-3 focus:py-2 focus:text-background"
    >
      Skip to content
    </a>
  );
}

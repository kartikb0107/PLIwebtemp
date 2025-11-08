export default function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-brand-600 text-white px-4 py-2 rounded-md z-[100] focus:z-[100] text-sm font-medium transition-all duration-200"
    >
      Skip to main content
    </a>
  );
}

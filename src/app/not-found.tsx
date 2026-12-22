import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="grid min-h-[100svh] place-items-center px-6">
      <div className="text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
          This page doesn&rsquo;t exist.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-secondary">
          The link may be out of date. Everything lives on the home page.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-base transition-transform hover:scale-[1.03]"
        >
          <ArrowLeft size={15} />
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}

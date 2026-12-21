import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col justify-center border-b-[5px] border-black p-5 md:p-12">
      <p className="section-kicker">Error / 404</p>
      <h1 className="mt-4 font-display text-[clamp(3.5rem,15vw,10rem)] uppercase leading-[0.85]">
        Lost page.
      </h1>
      <p className="mt-6 max-w-md text-lg leading-relaxed">
        This URL doesn&apos;t exist — or it moved. Let&apos;s get you back to
        the work.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn--primary">
          Back to home
        </Link>
        <Link href="/#projects" className="btn btn--secondary">
          View projects
        </Link>
      </div>
    </section>
  );
}

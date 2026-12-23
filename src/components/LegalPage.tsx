import { GoldRule } from "./GoldRule";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <article className="container-site max-w-3xl pt-40 pb-28 lg:pt-48">
      <p className="eyebrow">Legal</p>
      <h1 className="display mt-6 text-5xl lg:text-6xl">{title}</h1>
      <p className="mt-4 text-sm text-navy-600">Last updated {updated}</p>
      <GoldRule className="mt-10" />
      <div className="mt-10 space-y-6 leading-relaxed text-navy-600 [&_h2]:mt-12 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:font-medium [&_h2]:text-navy-900 [&_a]:text-navy-900 [&_a]:underline [&_a]:decoration-gold-500 [&_a]:underline-offset-4">
        {children}
      </div>
    </article>
  );
}

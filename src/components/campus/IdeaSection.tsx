import { cn } from "@/lib/utils";
import { IDEA_CARDS } from "@/lib/certily";

export function IdeaSection() {
  return (
    <section className="bg-white pb-6 pt-16 sm:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.18em] text-[#5B4CF5]">
          The Certily idea in three words
        </p>
        <h2 className="mt-3 text-center font-display text-3xl font-extrabold tracking-tight text-[#0D0C1D] sm:text-4xl">
          Skills. Certified. Personalised.
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {IDEA_CARDS.map((c) => (
            <article
              key={c.title}
              className={cn(
                "relative overflow-hidden rounded-2xl bg-gradient-to-br p-6 text-white shadow-[0_18px_40px_-20px_rgba(15,21,51,0.45)]",
                c.bg,
              )}
            >
              <div className="pointer-events-none absolute -bottom-12 -right-10 h-40 w-40 rounded-full bg-white/10" />
              <p className="relative text-[10px] font-bold uppercase tracking-[0.16em] text-white/80">{c.kicker}</p>
              <h3 className="relative mt-3 font-display text-xl font-extrabold leading-snug">{c.title}</h3>
              <p className="relative mt-3 text-[13px] leading-relaxed text-white/85">{c.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
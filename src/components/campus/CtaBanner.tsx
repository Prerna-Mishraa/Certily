import { Link } from "@tanstack/react-router";

type CtaLink = { label: string; to: any; search?: any; hash?: string };

export function CtaBanner({
  title = "Not sure where to start? Tell us who is learning.",
  body = "An advisor will suggest the right first certification or pathway.",
  primary = { label: "Find a certification", to: "/learning/select" },
  secondary = { label: "Talk to us", to: "/contact" },
}: {
  title?: string;
  body?: string;
  primary?: CtaLink;
  secondary?: CtaLink;
}) {
  const { label: primaryLabel, ...primaryProps } = primary;
  const { label: secondaryLabel, ...secondaryProps } = secondary;

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className="relative overflow-hidden px-7 py-9 text-white sm:px-10 sm:py-11"
          style={{
            borderRadius: 28,
            background: "linear-gradient(110deg,#5B4CF5 0%,#8F4FE5 35%,#E8478B 70%,#FF7A59 100%)",
          }}
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full"
            style={{ border: "28px solid rgba(255,255,255,0.12)" }}
          />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="max-w-md font-display text-2xl font-extrabold leading-tight sm:text-3xl">{title}</h2>
              <p className="mt-2 text-sm text-white/85">{body}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                {...(primaryProps as any)}
                className="inline-flex h-11 items-center rounded-full bg-white px-6 text-[13px] font-bold text-[#0D0C1D] shadow-md transition-colors hover:bg-[#F5F3FF]"
              >
                {primaryLabel}
              </Link>
              <Link
                {...(secondaryProps as any)}
                className="inline-flex h-11 items-center rounded-full border border-white/70 px-6 text-[13px] font-bold text-white transition-colors hover:bg-white/10"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
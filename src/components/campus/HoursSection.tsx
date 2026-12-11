import livePhoto from "@/assets/certily/step-2-learn-live.png";
import projectPhoto from "@/assets/certily/make-capstone-defence.png";
import fallbackSelfPaced from "@/assets/certily/hero-main.png";

// Drop-in photo: add hours-self-paced.png (or .webp / .jpg) to src/assets/certily/
// and it replaces the stand-in automatically.
const selfPacedFiles = import.meta.glob("@/assets/certily/hours-self-paced.{png,webp,jpg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const selfPacedPhoto = Object.values(selfPacedFiles)[0] ?? fallbackSelfPaced;

const BLOCKS = [
  {
    title: "70% · 14 h live",
    sub: "Facilitator-led classes",
    image: livePhoto,
    line: "#5B4CF5",
    heading: "14 hours live with a facilitator",
    body: "18 × 45-minute classes (3 a week for 6 weeks) plus one 30-minute milestone clinic.",
  },
  {
    title: "20% · 4 h self-paced",
    sub: "Videos, practice and quizzes",
    image: selfPacedPhoto,
    line: "#14B8A6",
    heading: "4 hours self-paced",
    body: "Videos, readings, practice and quizzes, about 40 minutes a week.",
  },
  {
    title: "10% · 2 h project",
    sub: "Create, test and present",
    image: projectPhoto,
    line: "#FDB92F",
    heading: "2 hours project",
    body: "Create, test and present a real artefact.",
  },
];

export function HoursSection({
  kicker = "Inside every certification",
  title = "20 hours, one clear structure",
  bg = "#F5F3FF",
  showNotice = false,
}: {
  kicker?: string;
  title?: string;
  bg?: string;
  showNotice?: boolean;
}) {
  return (
    <section className="py-16 sm:py-20" style={{ backgroundColor: bg }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4F3BE0]">{kicker}</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-[#0D0C1D] sm:text-4xl">
          {title}
        </h2>

        {/* photo cards */}
        <div className="hours-row mt-9">
          {BLOCKS.map((b) => (
            <article
              key={b.title}
              className="overflow-hidden rounded-2xl bg-white shadow-[0_14px_36px_-22px_rgba(15,21,51,0.3)]"
            >
              <div className="h-1" style={{ backgroundColor: b.line }} />
              <img
                src={b.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-full object-cover"
                style={{ aspectRatio: "2.3 / 1" }}
              />
              <div className="px-4 pb-4 pt-3">
                <p className="font-display text-[15px] font-bold text-[#0D0C1D]">{b.title}</p>
                <p className="mt-0.5 text-xs text-[#5A5872]">{b.sub}</p>
              </div>
            </article>
          ))}
        </div>

        {/* proportion bar */}
        <div className="mt-6 flex h-11 overflow-hidden rounded-2xl shadow-[0_10px_26px_-16px_rgba(15,21,51,0.4)]">
          <div
            className="flex items-center gap-3 px-4 text-white"
            style={{ width: "70%", background: "linear-gradient(90deg,#5B4CF5,#8B5CF6)" }}
          >
            <span className="text-sm font-bold">70%</span>
            <span className="hidden text-[11px] font-medium text-white/90 sm:inline">Facilitator-led · 14 h</span>
          </div>
          <div className="flex items-center gap-2 bg-[#14B8A6] px-3 text-white" style={{ width: "20%" }}>
            <span className="text-sm font-bold">20%</span>
            <span className="hidden text-[11px] font-medium text-white/90 md:inline">Self-paced · 4 h</span>
          </div>
          <div className="flex items-center bg-[#FDB92F] px-3 text-[#3B2A00]" style={{ width: "10%" }}>
            <span className="text-sm font-bold">10%</span>
          </div>
        </div>

        {/* explanations, aligned with the cards */}
        <div className="hours-row mt-4">
          {BLOCKS.map((b) => (
            <div key={b.heading}>
              <p className="text-[13px] font-bold text-[#0D0C1D]">{b.heading}</p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#5A5872]">{b.body}</p>
            </div>
          ))}
        </div>

        {showNotice && (
          <div className="mt-8 flex gap-3 rounded-xl border border-[#F2D272] bg-[#FFF6D6] p-4">
            <span
              aria-hidden
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FDB92F] text-sm font-extrabold text-white"
            >
              !
            </span>
            <p className="text-xs leading-relaxed text-[#6B5300]">
              <strong className="font-bold text-[#3B2A00]">Coverage mapping, not a formal equivalency claim.</strong>{" "}
              This is a common-core coverage matrix. Local board examinations remain outside the Certcia certificate
              unless separately approved.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
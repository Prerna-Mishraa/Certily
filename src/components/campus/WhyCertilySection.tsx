import { Award, Code, Globe, Heart, ShieldCheck, Users } from "lucide-react";
import type { ReactNode } from "react";
import sensorPhoto from "@/assets/certily/make-sensor-prototype.png";
import livePhoto from "@/assets/certily/step-2-learn-live.png";
import certificatePhoto from "@/assets/certily/step-3-certificate.png";
import tabletsPhoto from "@/assets/certily/step-1-choose.png";
import familyPhoto from "@/assets/certily/hero-main.png";
import teensPhoto from "@/assets/certily/hero-teens-robot.png";

// Drop-in photos: add why-tutor / why-safety / why-frameworks (.png, .webp or .jpg)
// to src/assets/certily/ and they replace the stand-ins below automatically.
const whyFiles = import.meta.glob("@/assets/certily/why-*.{png,webp,jpg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

function whyPhoto(name: string): string | undefined {
  const key = Object.keys(whyFiles).find((k) => k.includes(`/${name}.`));
  return key ? whyFiles[key] : undefined;
}

const CARDS: { title: string; body: string; image: string; icon: ReactNode; tile: string }[] = [
  {
    title: "Skill-based, not just theory",
    body: "Each certification names the skills it builds and proves them with an artefact.",
    image: sensorPhoto,
    icon: <Code className="h-5 w-5 text-[#E2552D]" />,
    tile: "bg-[#FFEDE8]",
  },
  {
    title: "Live, facilitator-led",
    body: "14 of every 20 hours are live classes with a facilitator.",
    image: livePhoto,
    icon: <Users className="h-5 w-5 text-[#B45309]" />,
    tile: "bg-[#FFF4D6]",
  },
  {
    title: "Certified via Certifier",
    body: "A verifiable digital certificate for every certification passed.",
    image: certificatePhoto,
    icon: <Award className="h-5 w-5 text-[#7C3AED]" />,
    tile: "bg-[#F1EEFF]",
  },
  {
    title: "Personalised Tutor",
    body: "Guidance and support that adapts to each learner’s pace.",
    image: whyPhoto("why-tutor") ?? tabletsPhoto,
    icon: <Heart className="h-5 w-5 text-[#E11D48]" />,
    tile: "bg-[#FFE8F0]",
  },
  {
    title: "Safety assessed",
    body: "Responsible use is 20% of every assessment and required to pass.",
    image: whyPhoto("why-safety") ?? familyPhoto,
    icon: <ShieldCheck className="h-5 w-5 text-[#0F9F8F]" />,
    tile: "bg-[#DDF7F3]",
  },
  {
    title: "Mapped to 10 frameworks",
    body: "CSTA, CBSE, Cambridge, IB and more (coverage, not equivalency).",
    image: whyPhoto("why-frameworks") ?? teensPhoto,
    icon: <Globe className="h-5 w-5 text-[#2F6BFF]" />,
    tile: "bg-[#E3ECFF]",
  },
];

export function WhyCertilySection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4F3BE0]">Why Certily</p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-extrabold leading-tight tracking-tight text-[#0D0C1D] sm:text-4xl">
          Why families choose a skill-based academy
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((c) => (
            <article
              key={c.title}
              className="overflow-hidden rounded-2xl border border-[#EEEBFA] bg-white shadow-[0_14px_40px_-22px_rgba(15,21,51,0.3)]"
            >
              <div className="relative aspect-[2.2/1]">
                <img
                  src={c.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span
                  className={`absolute -bottom-6 left-5 flex h-12 w-12 items-center justify-center rounded-xl shadow-md ${c.tile}`}
                >
                  {c.icon}
                </span>
              </div>
              <div className="px-5 pb-6 pt-9">
                <h3 className="font-display text-[17px] font-bold text-[#0D0C1D]">{c.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5A5872]">{c.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
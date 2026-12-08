import { Link } from "@tanstack/react-router";
import logoImg from "@/assets/certily/logo.png";
import certifierLogo from "@/assets/certily/certifier-logo.png";

// Age-group links open the learning page on that stage (same as the home page cards).
const AGE_LINKS = [
  { text: "Pre-elementary", stage: "pre-elementary", dot: "#FF6B4A" },
  { text: "Elementary", stage: "elementary", dot: "#FDB92F" },
  { text: "Middle School", stage: "middle", dot: "#14B8A6" },
  { text: "High School", stage: "high", dot: "#2F6BFF" },
  { text: "College & Universities", stage: "college", dot: "#8B5CF6" },
  { text: "Professionals", stage: "professional", dot: "#34D399" },
];

// Temporary targets map to existing pages. Change "to" when the new routes exist.
const LEARN_LINKS: { text: string; to: any }[] = [
  { text: "All certifications", to: "/learning" },
  { text: "Skills & pathways", to: "/learning" },
  { text: "How it works", to: "/certcia-way" },
  { text: "Personalised Tutor", to: "/certcia-way" },
  { text: "Packages & enrol", to: "/learning/select" },
];

const TRUST_LINKS: { text: string; to: any }[] = [
  { text: "Certificates via Certifier", to: "/certcia-way" },
  { text: "Safety & responsible AI", to: "/about" },
  { text: "Curriculum alignment", to: "/learning" },
  { text: "For educators", to: "/for-enterprises" },
  { text: "Schools & organisations", to: "/for-enterprises" },
];

const COMPANY_LINKS: { text: string; to: any }[] = [
  { text: "About", to: "/about" },
  { text: "FAQ", to: "/faqs" },
  { text: "Contact", to: "/contact" },
];

const LEGAL_LINKS: { text: string; to: any }[] = [
  { text: "Privacy", to: "/privacy-policy" },
  { text: "Terms", to: "/terms-and-conditions" },
  { text: "Cookies", to: "/cookies" },
];

const LINK_CLASS = "text-[13px] text-white/70 transition-colors hover:text-white";
const HEADING_CLASS = "text-[13px] font-semibold text-white";

export function Footer() {
  return (
    <footer style={{ backgroundColor: "#121032" }} className="text-white">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <Link to="/" aria-label="Certcia home" className="inline-flex items-center gap-2.5">
              <img
                src={logoImg}
                alt=""
                width={36}
                height={36}
                decoding="async"
                className="h-9 w-9 rounded-[10px] object-cover"
              />
              <span className="font-display text-[22px] font-extrabold">Certcia</span>
            </Link>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-white/70">
              A skill-based AI and coding academy for every age. Live classes, real projects, certificates issued via
              Certifier and a Personalised Tutor.
            </p>
            <div className="mt-5 inline-flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
              <span className="text-[8px] font-semibold uppercase leading-tight tracking-[0.12em] text-white/80">
                Certificates
                <br />
                issued via
              </span>
              <img src={certifierLogo} alt="Certifier" className="h-3.5 w-auto" />
            </div>
            <div className="mt-3">
              <span
                className="inline-block rounded-md px-2 py-1 text-[10px] font-bold"
                style={{ backgroundColor: "#FFF3C4", border: "1px dashed #E2B93B", color: "#7A5A00" }}
              >
                PLACEHOLDER: email · phone · address
              </span>
            </div>
          </div>

          {/* Who is learning? */}
          <div>
            <p className={HEADING_CLASS}>Who is learning?</p>
            <ul className="mt-4 space-y-2.5">
              {AGE_LINKS.map((a) => (
                <li key={a.text}>
                  <Link
                    to="/learning"
                    search={{ stage: a.stage }}
                    hash="courses-section"
                    className={`${LINK_CLASS} inline-flex items-center gap-2.5`}
                  >
                    <span
                      aria-hidden
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: a.dot }}
                    />
                    {a.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Learn */}
          <div>
            <p className={HEADING_CLASS}>Learn</p>
            <ul className="mt-4 space-y-2.5">
              {LEARN_LINKS.map((l) => (
                <li key={l.text}>
                  <Link to={l.to} className={LINK_CLASS}>
                    {l.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust */}
          <div>
            <p className={HEADING_CLASS}>Trust</p>
            <ul className="mt-4 space-y-2.5">
              {TRUST_LINKS.map((l) => (
                <li key={l.text}>
                  <Link to={l.to} className={LINK_CLASS}>
                    {l.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className={HEADING_CLASS}>Company</p>
            <ul className="mt-4 space-y-2.5">
              {COMPANY_LINKS.map((l) => (
                <li key={l.text}>
                  <Link to={l.to} className={LINK_CLASS}>
                    {l.text}
                  </Link>
                </li>
              ))}
              <li className="text-[13px] text-white/70">
                {LEGAL_LINKS.map((l, i) => (
                  <span key={l.text}>
                    {i > 0 && <span aria-hidden> · </span>}
                    <Link to={l.to} className="transition-colors hover:text-white">
                      {l.text}
                    </Link>
                  </span>
                ))}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© Certcia. All rights reserved.</p>
          <p>Curriculum coverage mapping is not a formal equivalency claim.</p>
        </div>
      </div>

      <div
        aria-hidden
        className="h-1"
        style={{ background: "linear-gradient(90deg,#FF6B4A,#FDB92F,#14B8A6,#2F6BFF,#8B5CF6)" }}
      />
    </footer>
  );
}
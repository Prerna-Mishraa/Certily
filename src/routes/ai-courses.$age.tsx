import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { AgeHero } from "@/components/campus/AgeHero";
import { AgeSkillsSection } from "@/components/campus/AgeSkills";
import { AgeCertsSection } from "@/components/campus/AgeCerts";
import { AgeOrderSection, AgeOutcomeSection } from "@/components/campus/AgeJourney";
import { HoursSection } from "@/components/campus/HoursSection";
import { FaqSection } from "@/components/campus/FaqSection";
import { CtaBanner } from "@/components/campus/CtaBanner";
import { StatsBand } from "@/components/campus/StatsBand";
import { AGE_EXTRAS, AGE_PAGES } from "@/lib/certily";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ai-courses/$age")({
  head: ({ params }) => {
    const page = AGE_PAGES[params.age];
    return pageHead({
      title: page ? page.seoTitle : "AI & coding courses",
      description: page
        ? page.seoDescription
        : "Skill-based AI and coding certifications for every age, from Nursery to Professionals.",
      path: `/ai-courses/${params.age}`,
    });
  },
  component: AgeCoursesPage,
});

function AgeCoursesPage() {
  const { age } = Route.useParams();
  const navigate = Route.useNavigate();
  const known = Boolean(AGE_PAGES[age]);

  // Age pages that are not designed yet go to the learning page, like before.
  useEffect(() => {
    if (!known && typeof window !== "undefined") {
      navigate({ to: "/learning", replace: true });
    }
  }, [known, navigate]);

  if (!known) return null;
  const extras = AGE_EXTRAS[age];

  return (
    <div className="overflow-x-hidden bg-white">
      <AgeHero slug={age} />
      <StatsBand />
      <AgeSkillsSection slug={age} />
      <AgeCertsSection slug={age} />
      <AgeOrderSection slug={age} />
      <AgeOutcomeSection slug={age} />
      {extras && (
        <>
          <HoursSection
            kicker="How each certification runs"
            title={extras.hoursTitle}
            bg="#FFFFFF"
            showNotice
          />
          <FaqSection title={extras.faqTitle} faqs={extras.faqs} />
          <CtaBanner {...extras.next} />
        </>
      )}
    </div>
  );
}
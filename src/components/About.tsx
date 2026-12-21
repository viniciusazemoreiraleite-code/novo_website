import { ABOUT_PARAGRAPHS, PROFILE } from "@/data/content";

export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="about-heading"
      className="overflow-x-clip border-t border-stroke bg-bg py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <h2
              id="about-heading"
              className="break-words font-display text-3xl sm:text-4xl font-bold tracking-tight text-text-primary"
            >
              Sobre mim
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {PROFILE.totalDesignExperience} em design, com os últimos{" "}
              {PROFILE.yearsExperience} focados em UX/UI, e-commerce e CRO.
            </p>
          </div>

          <div className="max-w-[65ch] space-y-4 lg:col-span-8">
            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base leading-relaxed text-[#E4E4E7]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

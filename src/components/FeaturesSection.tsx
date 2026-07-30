import { useEffect, useRef, useState } from "react";

const LogoSvg = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="40"
    height="40"
    viewBox="0 0 256 256"
    fill="none"
    className="shrink-0"
  >
    <path
      d="M 256 256 L 178 256 C 150.386 256 128 233.614 128 206 L 128 256 L 0 256 L 0 192 C 0 156.654 28.654 128 64 128 C 99.346 128 128 156.654 128 192 L 128 128 L 256 128 Z M 78 0 C 105.614 0 128 22.386 128 50 L 128 0 L 256 0 L 256 64 C 256 99.346 227.346 128 192 128 C 156.654 128 128 99.346 128 64 L 128 128 L 0 128 L 0 0 Z"
      fill="rgba(255,255,255,0.85)"
    />
  </svg>
);

const features = [
  {
    id: "ease",
    title: "Built for ease, not urgency",
    description:
      "Drift strips away the noise that makes organizing feel draining. Every surface is made to be soft, quiet, and intuitive so you can move forward, not get stuck decoding.",
    video:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_102608_5fa1187d-9ac6-44fb-82ab-54376200abc0.mp4",
  },
  {
    id: "start",
    title: "The gentlest way to start",
    description:
      "Beginning your day should feel natural, not daunting. Drift eases you into motion with subtle cues and a quiet view of what deserves your energy right now.",
    video:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260625_174131_395bc785-bb21-4e65-abf6-27c56f0764b6.mp4",
  },
  {
    id: "focus",
    title: "Deep, undivided focus",
    description:
      "No interruptions, no clutter. Drift holds you in the present task with a stripped-back layout that softens all else until you are truly ready to shift.",
    video:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260525_052706_d2e390fd-1846-4fe7-a4d8-8d2f1c875358.mp4",
  },
];

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const [activeFeature, setActiveFeature] = useState("ease");

  const [revealedCards, setRevealedCards] = useState<Set<string>>(
    new Set(["ease"])
  );

  useEffect(() => {
    const cards =
      sectionRef.current?.querySelectorAll<HTMLElement>("[data-feature-id]");

    if (!cards) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute("data-feature-id");

          if (!id) return;

          if (entry.isIntersecting) {
            setRevealedCards((prev) => {
              const next = new Set(prev);
              next.add(id);
              return next;
            });
          }

          if (entry.intersectionRatio > 0.6) {
            setActiveFeature(id);
          }
        });
      },
      {
        threshold: [0.15, 0.6],
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const scrollToFeature = (id: string) => {
    const el = document.querySelector(
      `[data-feature-id="${id}"]`
    ) as HTMLElement | null;

    if (!el) return;

    el.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };
    const renderCard = (feature: (typeof features)[0]) => {
    const revealed = revealedCards.has(feature.id);

    return (
      <article
        key={feature.id}
        data-feature-id={feature.id}
        className={`rounded-[32px] bg-black/25 backdrop-blur-md p-8 transition-all duration-700 ease-out
        ${
          revealed
            ? "translate-x-0 opacity-100"
            : "translate-x-16 opacity-0"
        }`}
      >
        <LogoSvg />

        <h3 className="mt-6 text-4xl font-medium text-white">
          {feature.title}
        </h3>

        <div className="mt-8 overflow-hidden rounded-3xl aspect-video bg-black/30">
          <video
            src={feature.video}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
          />
        </div>

        <p className="mt-8 max-w-[520px] text-lg leading-9 text-white/70">
          {feature.description}
        </p>
      </article>
    );
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-40"
    >
      {/* Fixed Background */}

      <div
        className="fixed inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260709_082449_46df5cc4-ad98-4541-9236-a2659c1478a4.png&w=1920&q=85)",
        }}
      />

      <div className="absolute inset-0 -z-10 bg-black/35 backdrop-blur-xl" />

      <div className="mx-auto max-w-[1600px] px-8 xl:px-16">

        <div className="grid grid-cols-1 gap-28 xl:grid-cols-[420px_1fr] xl:gap-40">

          {/* LEFT COLUMN */}

          <aside className="hidden xl:flex sticky top-0 h-screen flex-col justify-between py-28">

            <div>

              <h2 className="max-w-[360px] text-[46px] leading-[1.15] font-normal text-white">
                Software that flows with your mind, not over it
              </h2>

              <div className="mt-12 flex flex-col gap-3">

                {features.map((feature) => (

                  <button
                    key={feature.id}
                    onClick={() => scrollToFeature(feature.id)}
                    className={`rounded-xl px-5 py-3 text-left text-sm transition-all
                    ${
                      activeFeature === feature.id
                        ? "bg-black/30 text-white"
                        : "bg-black/15 text-white/45 hover:text-white"
                    }`}
                  >
                    {feature.title}
                  </button>

                ))}

              </div>

            </div>

            <div>

              <p className="mb-6 max-w-[330px] text-white/70 leading-relaxed">
                No noise. No complicated systems.
                <br />
                Just your day, gently sorted.
              </p>

              <button className="rounded-xl bg-white px-6 py-3 font-medium text-black transition hover:bg-white/90">
                Start for free
              </button>

            </div>

          </aside>

          {/* RIGHT COLUMN */}

          <div className="mx-auto flex w-full max-w-[720px] flex-col gap-24">

            {features.map(renderCard)}

          </div>

        </div>

      </div>

    </section>
  );
}
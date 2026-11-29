"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  BarChart3,
  Search,
  BadgeDollarSign,
  UserPlus,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { VideoFrame } from "@/components/video-frame";
import { SectionLabel } from "./section-label";
import { FeatureCard } from "./feature-card";
import { appUrl } from "@/lib/utils";
import { fadeUp } from "@/lib/motion";
import {
  FloatingShape,
  KineticArc,
  PlateShape,
} from "@/components/motion/gym-shapes";
import { SplitText } from "@/components/motion/split-text";
import { Magnetic } from "@/components/motion/magnetic";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  { key: "visibility", icon: Search },
  { key: "memberships", icon: BadgeDollarSign },
  { key: "hiring", icon: UserPlus },
  { key: "insights", icon: BarChart3 },
] as const;

export function GymsSection() {
  const t = useTranslations("Gyms");
  const locale = useLocale();

  const sectionRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = featuresRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const cards = el.querySelectorAll(".reveal-item");
    if (!cards.length) return;

    // Set initial states only if below viewport
    if (el.getBoundingClientRect().top <= window.innerHeight * 0.98) return;
    gsap.set(cards, { opacity: 0, y: 16 });

    // Animate and stagger features on scroll
    gsap.to(cards, {
      opacity: 1,
      y: 0,
      duration: 0.35,
      ease: "power2.out",
      stagger: 0.06,
      clearProps: "transform",
      scrollTrigger: {
        trigger: el,
        start: "top 98%",
        toggleActions: "play none none none",
        once: true,
      },
    });
  }, { scope: featuresRef });

  return (
    <section
      ref={sectionRef}
      id="gyms"
      className="relative scroll-mt-24 overflow-hidden py-14 px-4 sm:px-6"
    >
      {/* Sparse gym motif */}
      <FloatingShape
        className="-end-10 top-10 z-0 hidden w-48 text-primary/[0.05] xl:block"
        spin
        parallax={70}
      >
        <PlateShape className="h-full w-full" />
      </FloatingShape>
      <KineticArc className="bottom-12 start-[4%] z-0 hidden w-24 text-primary/15 lg:block" />

      {/* 1. Header (Scrolls normally) */}
      <div className="relative z-10 mx-auto max-w-3xl text-center mb-10">
        <Reveal className="flex justify-center">
          <SectionLabel index="01">{t("label")}</SectionLabel>
        </Reveal>
        <SplitText
          as="h2"
          text={t("title")}
          className="mx-auto mt-7 max-w-3xl text-4xl font-black leading-[1.04] tracking-tight sm:text-5xl md:text-6xl text-foreground"
          delay={0.05}
        />
        <SplitText
          as="p"
          text={t("description")}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground/60"
          delay={0.1}
        />
      </div>

      {/* 2. Showcase Image */}
      <div className="relative z-10 mx-auto mt-10 mb-10 max-w-5xl">
        <VideoFrame src="/images/gym-showcase.webp" caption={t("videoCaption")} />
      </div>

      {/* 3. Features & CTA (Scrolls up naturally below video) */}
      <div
        ref={featuresRef}
        className="relative z-10 mx-auto max-w-3xl flex flex-col items-center"
      >
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 w-full">
          {FEATURES.map(({ key, icon }) => (
            <FeatureCard
              key={key}
              icon={icon}
              title={t(`features.${key}.title`)}
              desc={t(`features.${key}.desc`)}
            />
          ))}
        </div>

        <Reveal
          variants={fadeUp}
          delay={0.1}
          className="mt-10 flex justify-center w-full"
        >
          <Magnetic>
            <a href={appUrl("/gyms", locale)}>
              <Button variant="primary" size="lg">
                {t("cta")}
                <ArrowRight className="rtl:rotate-180" />
              </Button>
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}

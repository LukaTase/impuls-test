"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ExternalLink, ShieldCheck } from "lucide-react"
import { useLanguage } from "@/components/language-context"

const copy = {
  en: {
    eyebrow: "Mobile self-service spaces",
    title: "Veloform",
    subtitle: "Secure self-service pavilions for banks and savings banks.",
    introTitle: "Banking, built for the site.",
    intro:
      "Veloform has designed and produced secure self-service pavilions since 2015. Built from steel-reinforced concrete, these mobile spaces are designed to house ATMs and adapt to different locations and system requirements.",
    robustTitle: "Built for security",
    robust: "Steel-reinforced concrete walls, 12–20 cm thick, and an integrated foundation.",
    flexibleTitle: "Made to fit",
    flexible: "Pavilion formats and equipment can be matched to the location and ATM requirements.",
    completeTitle: "From planning to installation",
    complete:
      "Veloform supports projects from planning and production through transport and on-site implementation.",
    contact: "Discuss a project",
    official: "Visit Veloform",
  },
  mk: {
    eyebrow: "Мобилни самоуслужни простори",
    title: "Veloform",
    subtitle: "Безбедни СБ-павилјони за банки и штедилници.",
    introTitle: "Банкарство приспособено на локацијата.",
    intro:
      "Veloform дизајнира и произведува безбедни самоуслужни павилјони од 2015 година. Изработени од армиран бетон, овие мобилни простори се наменети за банкомати и се приспособуваат на различни локации и системи.",
    robustTitle: "Изградени за безбедност",
    robust: "Ѕидови од армиран бетон со дебелина од 12–20 cm и интегрирана основа.",
    flexibleTitle: "Приспособени на потребите",
    flexible: "Форматот и опремата на павилјонот може да се усогласат со локацијата и барањата за банкоматот.",
    completeTitle: "Од планирање до поставување",
    complete:
      "Veloform ги поддржува проектите од планирање и производство, до транспорт и реализација на лице место.",
    contact: "Разговарајте за проект",
    official: "Посетете го Veloform",
  },
} as const

export default function VeloformPage() {
  const { language } = useLanguage()
  const content = language === "mk" ? copy.mk : copy.en

  return (
    <main className="min-h-screen bg-white text-gray-950">
      <section className="relative isolate flex min-h-[34rem] items-end overflow-hidden bg-slate-900 md:min-h-[42rem]">
        <Image
          src="/veloform-pavilion.png"
          alt="Modern self-service banking pavilion built from reinforced concrete"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-slate-950/10" />
        <div className="container relative z-10 mx-auto px-4 pb-16 pt-32 md:px-6 md:pb-24">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-white/75">{content.eyebrow}</p>
          <h1 className="max-w-3xl text-balance text-5xl font-bold tracking-tight text-white md:text-7xl">{content.title}</h1>
          <p className="mt-5 max-w-2xl text-pretty text-xl leading-relaxed text-white/90 md:text-2xl">{content.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center gap-2 rounded-md bg-white px-6 py-3 font-semibold text-slate-950 transition-colors hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {content.contact}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="https://veloform.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/70 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {content.official}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 md:px-6 md:py-24">
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div>
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-800">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">{content.introTitle}</h2>
          </div>
          <p className="text-pretty text-lg leading-relaxed text-gray-600">{content.intro}</p>
        </div>

        <div className="mt-14 grid gap-8 border-t border-gray-200 pt-8 md:mt-20 md:grid-cols-3 md:gap-10">
          {[content.robustTitle, content.flexibleTitle, content.completeTitle].map((title, index) => {
            const descriptions = [content.robust, content.flexible, content.complete]
            return (
              <article key={title} className="max-w-sm">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-gray-600">{descriptions[index]}</p>
              </article>
            )
          })}
        </div>
      </section>
    </main>
  )
}

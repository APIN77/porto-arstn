'use client'

import { useState } from 'react'
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  GraduationCap,
  Mail,
  MapPin,
} from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'
import { copyToClipboard, scrollToSection } from '@/lib/utils'
import { profile } from '@/data/profile'
import { StrokeDrawType } from '@/components/ui/stroke-draw-type'

const footerNavIds = ['home', 'about', 'expertise', 'projects', 'contact'] as const

const socialItems = [
  {
    label: 'GitHub',
    handle: '@apin77',
    href: 'https://github.com/apin77',
  },
  {
    label: 'Instagram',
    handle: '@aarstn_',
    href: 'https://instagram.com/aarstn_',
  },
] as const

export function Footer() {
  const { lang, t } = useLanguage()
  const [copied, setCopied] = useState(false)

  const footerLabels = [
    t.nav.home,
    t.nav.about,
    t.nav.expertise,
    t.nav.projects,
    t.nav.contact,
  ]

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(profile.email)
    if (ok) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <footer className="relative overflow-hidden border-t border-border bg-primary">
      {/* Subtle Ambient Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-56 w-[42rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        {/* Top Sign-off Header & Animated Stroke Draw Signature */}
        <div className="border-b border-border pb-12 mb-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold tracking-tight bg-accent text-white shadow-sm">
                ARSTN®
              </span>
              <span className="text-xs font-semibold tracking-wider text-accent uppercase">
                {lang === 'id' ? 'Portofolio Digital' : 'Digital Portfolio'}
              </span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary border border-border">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-text-secondary">
                {t.nav.availability}
              </span>
            </div>
          </div>

          <div className="py-2">
            <StrokeDrawType
              text={profile.fullName}
              trigger="in-view"
              strokeWidth={1.6}
              duration={1.3}
              stagger={0.05}
              delay={0.1}
              fontSize={120}
              fontWeight={800}
              letterSpacing={-0.025}
              drainOnHover
              align="left"
              ariaLabel={profile.fullName}
            />
          </div>

          <div className="mt-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-text-secondary text-sm md:text-base max-w-xl leading-relaxed font-normal">
              {t.footer.tagline}
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="group self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-white text-xs font-semibold tracking-wide hover:bg-accent-hover transition-all shadow-sm hover:shadow-md"
            >
              <span>{t.hero.cta.connect}</span>
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </button>
          </div>
        </div>

        {/* Middle Bento Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 mb-14">
          {/* Bio & Credentials Summary Card */}
          <div className="md:col-span-5 p-6 rounded-3xl border border-border bg-card shadow-sm flex flex-col justify-between gap-5">
            <div>
              <span className="text-xs font-semibold tracking-wider text-accent uppercase block mb-2.5">
                {lang === 'id' ? 'Tentang Alfian' : 'About Alfian'}
              </span>
              <p className="text-sm text-text-secondary leading-relaxed font-normal">
                {lang === 'id'
                  ? 'Lulusan S1 Teknik Informatika dari Universitas Stikubank Semarang. Berfokus pada Artificial Intelligence, Machine Learning, Data Analytics, dan rekayasa web modern.'
                  : 'Informatics Engineering graduate from Universitas Stikubank Semarang. Focused on Artificial Intelligence, Machine Learning, Data Analytics, and modern web engineering.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-3 border-t border-border">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-secondary border border-border text-text-secondary">
                <MapPin size={12} className="text-accent" />
                Semarang, Indonesia
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-secondary border border-border text-text-secondary">
                <GraduationCap size={12} className="text-accent" />
                UNISBANK
              </span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 p-6 rounded-3xl border border-border bg-card shadow-sm">
            <span className="text-xs font-semibold tracking-wider text-accent uppercase block mb-4">
              {lang === 'id' ? 'Navigasi' : 'Navigation'}
            </span>
            <ul className="space-y-2.5">
              {footerNavIds.map((id, i) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(id)}
                    className="group w-full flex items-center justify-between text-sm text-text-secondary hover:text-accent transition-colors font-medium text-left"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="text-[11px] font-mono text-text-muted group-hover:text-accent transition-colors">
                        0{i + 1}
                      </span>
                      <span>{footerLabels[i]}</span>
                    </span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Direct Contact Column */}
          <div className="md:col-span-4 p-6 rounded-3xl border border-border bg-card shadow-sm flex flex-col justify-between gap-4">
            <div>
              <span className="text-xs font-semibold tracking-wider text-accent uppercase block mb-4">
                {lang === 'id' ? 'Terhubung' : 'Connect'}
              </span>

              <div className="space-y-2.5">
                {socialItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between px-3.5 py-2.5 rounded-2xl border border-border bg-secondary/60 hover:border-accent hover:bg-card-hover transition-all"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm font-semibold text-text-primary group-hover:text-accent transition-colors">
                        {item.label}
                      </span>
                      <span className="text-xs text-text-muted">{item.handle}</span>
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="text-text-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </a>
                ))}

                {/* Direct Email with One-Click Copy */}
                <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl border border-border bg-secondary/60">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-2 min-w-0 text-sm font-medium text-text-primary hover:text-accent transition-colors truncate"
                  >
                    <Mail size={14} className="text-accent shrink-0" />
                    <span className="truncate">{profile.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-card border border-border text-text-secondary hover:text-accent hover:border-accent transition-colors shrink-0"
                    aria-label={t.contact.copyEmail}
                  >
                    {copied ? (
                      <>
                        <Check size={12} className="text-emerald-500" />
                        <span>{lang === 'id' ? 'Tersalin' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>{lang === 'id' ? 'Salin' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p className="font-normal text-center sm:text-left">
            {t.footer.copyright}
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-secondary text-text-secondary hover:text-accent hover:border-accent transition-all text-xs font-semibold"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp
              size={13}
              className="group-hover:-translate-y-0.5 transition-transform"
            />
          </button>
        </div>
      </div>
    </footer>
  )
}

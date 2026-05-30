'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Globe, Compass } from 'lucide-react'

const locales = [
  { code: 'de', label: 'DE' },
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
  { code: 'ja', label: 'JA' },
]

export function Navigation() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navLinks = [
    { href: `/${locale}/harmonisierung`, label: t('system') },
    { href: `/${locale}/objektanalyse`, label: t('objektanalyse') },
    { href: `/${locale}/wissenschaft`, label: t('wissenschaft') },
    { href: `/${locale}/produkte`, label: t('produkte') },
    { href: `/${locale}/partner`, label: t('partner') },
  ]

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? 'rgba(10,9,5,0.95)'
            : 'linear-gradient(to bottom, rgba(10,9,5,0.8), transparent)',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(200,160,90,0.12)' : 'none',
        }}
      >
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between py-5">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex flex-col leading-none">
            <span className="text-xl font-light tracking-[0.25em] uppercase" style={{ color: '#f5f0e8' }}>
              TERVICA
            </span>
            <span className="text-[8px] tracking-[0.35em] uppercase" style={{ color: '#c8a05a', opacity: 0.8 }}>
              Energie · Information · Harmonie
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm tracking-wide transition-all hover:opacity-100"
                style={{ color: 'rgba(245,240,232,0.65)' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#c8a05a')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.65)')}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right */}
          <div className="hidden lg:flex items-center gap-5">
            {/* Language */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 text-sm transition-colors"
                style={{ color: 'rgba(245,240,232,0.5)' }}
              >
                <Globe size={13} />
                <span className="tracking-wider">{locale.toUpperCase()}</span>
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="absolute right-0 top-8 rounded-xl overflow-hidden py-1 w-20"
                    style={{ background: '#1e1810', border: '1px solid rgba(200,160,90,0.2)' }}
                  >
                    {locales.map((l) => (
                      <Link
                        key={l.code}
                        href={`/${l.code}`}
                        onClick={() => setLangOpen(false)}
                        className="block px-4 py-2 text-sm text-center transition-colors"
                        style={{
                          color: l.code === locale ? '#c8a05a' : 'rgba(245,240,232,0.6)',
                        }}
                      >
                        {l.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Navigator CTA */}
            <button
              data-navigator-trigger
              className="flex items-center gap-2 text-sm px-5 py-2.5 rounded-full transition-all"
              style={{
                background: 'rgba(200,160,90,0.15)',
                border: '1px solid rgba(200,160,90,0.4)',
                color: '#c8a05a',
              }}
            >
              <Compass size={13} />
              <span>{t('navigator')}</span>
            </button>
          </div>

          {/* Mobile */}
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ color: '#f5f0e8' }} className="lg:hidden">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 pt-20 px-6"
            style={{ background: '#0a0905' }}
          >
            <div className="flex flex-col gap-6 pt-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-2xl font-light pb-6"
                  style={{ color: '#f5f0e8', borderBottom: '1px solid rgba(200,160,90,0.15)' }}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-3 pt-4 flex-wrap">
                {locales.map((l) => (
                  <Link
                    key={l.code}
                    href={`/${l.code}`}
                    onClick={() => setMenuOpen(false)}
                    className="text-sm px-4 py-2 rounded-full"
                    style={{
                      background: l.code === locale ? 'rgba(200,160,90,0.2)' : 'transparent',
                      border: '1px solid rgba(200,160,90,0.3)',
                      color: l.code === locale ? '#c8a05a' : 'rgba(245,240,232,0.5)',
                    }}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

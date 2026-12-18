import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '../ui/Button';
import { Globe, Menu, X } from 'lucide-react';
import { VoiceShieldLogo } from '../brand/VoiceShieldLogo';
import { changeAppLanguage, SupportedLanguage } from '../../i18n';

const LANGUAGE_OPTIONS: { code: SupportedLanguage; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'te', label: 'తెలుగు' },
  { code: 'hi', label: 'हिन्दी' },
];

export function Navbar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentLang = (i18n.language?.slice(0, 2) || 'en') as SupportedLanguage;

  const links = [
    { name: t('nav.dashboard'), path: '/dashboard' },
    { name: t('nav.demo'), path: '/demo' },
    { name: t('nav.history'), path: '/history' },
    { name: t('nav.settings'), path: '/settings' },
    { name: t('nav.product'), path: '/product' },
    { name: t('nav.howItWorks'), path: '/how-it-works' },
    { name: t('nav.docs'), path: '/docs' },
  ];

  return (
    <nav className="border-b border-[#DCE3EA] bg-white/95 backdrop-blur-md z-50 sticky top-0 shadow-xs">
      <div className="h-16 flex items-center justify-between gap-4 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        {/* Left: VoiceShield Logo */}
        <div className="flex items-center justify-start shrink-0">
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0"
            onClick={() => setMobileMenuOpen(false)}
          >
            <VoiceShieldLogo className="h-9 w-9 shrink-0" />
            <div className="flex flex-col">
              <span className="font-bold tracking-tight text-sm sm:text-base text-[#13233A] leading-none whitespace-nowrap">
                {t('common.brandName')}
              </span>
              <span className="text-[10px] font-semibold text-[#5E6E82] tracking-wide mt-0.5 hidden sm:block whitespace-nowrap">
                {t('common.brandTagline')}
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Desktop Navigation Links (centered in space between logo & right controls) */}
        <div className="hidden lg:flex flex-1 items-center justify-center gap-3.5 xl:gap-5 text-sm font-semibold text-[#5E6E82] tracking-wide min-w-0">
          {links.map((link) => {
            const isActive =
              location.pathname === link.path ||
              (link.path !== '/' && location.pathname.startsWith(link.path));
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative py-1 whitespace-nowrap transition-colors hover:text-[#1F3B64] ${
                  isActive ? 'text-[#1F3B64] font-bold' : ''
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1F3B64] rounded-full" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right: Language Switcher, Request Demo & Mobile Menu Button */}
        <div className="flex items-center justify-end gap-2 sm:gap-3 shrink-0">
          <div
            className="hidden sm:flex items-center gap-1 bg-[#F7F9FC] border border-[#DCE3EA] rounded-lg p-1"
            role="group"
            aria-label={t('nav.languageLabel')}
          >
            <Globe className="w-3.5 h-3.5 text-[#5E6E82] ml-1.5 mr-0.5" aria-hidden="true" />
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = currentLang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => changeAppLanguage(opt.code)}
                  aria-pressed={active}
                  className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1F3B64] text-white'
                      : 'text-[#5E6E82] hover:text-[#13233A] hover:bg-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="hidden xl:inline-flex shrink-0">
            <Button
              variant="primary"
              size="sm"
              href="/contact"
              className="whitespace-nowrap"
            >
              {t('nav.requestDemo')}
            </Button>
          </div>

          {/* Mobile / Tablet hamburger button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 text-[#5E6E82] hover:text-[#13233A] border border-[#DCE3EA] bg-[#F7F9FC] rounded-lg cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label={t('nav.toggleMenu')}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet dropdown menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#DCE3EA] bg-white px-4 py-5 space-y-4 shadow-lg">
          <div
            className="flex flex-wrap items-center gap-2 pb-3 border-b border-[#DCE3EA]"
            role="group"
            aria-label={t('nav.languageLabel')}
          >
            <span className="text-xs font-semibold text-[#5E6E82] flex items-center gap-1 mr-1">
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              {t('nav.languageLabel')}:
            </span>
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = currentLang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => changeAppLanguage(opt.code)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer min-h-[36px] ${
                    active
                      ? 'bg-[#1F3B64] text-white border-[#1F3B64]'
                      : 'bg-[#F7F9FC] text-[#5E6E82] border-[#DCE3EA] hover:text-[#13233A]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col space-y-1.5">
            {links.map((link) => {
              const isActive =
                location.pathname === link.path ||
                (link.path !== '/' && location.pathname.startsWith(link.path));
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-medium px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#F1F4F8] text-[#1F3B64] font-bold border-l-4 border-[#1F3B64]'
                      : 'text-[#5E6E82] hover:bg-[#F7F9FC] hover:text-[#13233A]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
          <div className="pt-3 border-t border-[#DCE3EA] flex flex-col gap-2">
            <Button
              variant="primary"
              size="md"
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full justify-center"
            >
              {t('nav.requestDemo')}
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}

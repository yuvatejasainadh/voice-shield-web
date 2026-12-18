import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { VoiceShieldLogo } from '../brand/VoiceShieldLogo';

export function Footer() {
  const { t } = useTranslation();

  const footerLinks = [
    { name: t('nav.dashboard'), path: '/dashboard' },
    { name: t('nav.demo'), path: '/demo' },
    { name: t('nav.history'), path: '/history' },
    { name: t('nav.settings'), path: '/settings' },
    { name: t('nav.product'), path: '/product' },
    { name: t('nav.howItWorks'), path: '/how-it-works' },
    { name: t('nav.technology'), path: '/technology' },
    { name: t('nav.docs'), path: '/docs' },
  ];

  return (
    <footer className="border-t border-[#DCE3EA] bg-white text-xs text-[#5E6E82] mt-auto shrink-0 relative z-10 py-8 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <VoiceShieldLogo className="h-9 w-9 shrink-0" />
          <div>
            <div className="font-bold text-sm text-[#13233A] tracking-tight">
              {t('common.brandName')} - {t('common.brandTagline')}
            </div>
            <div className="text-[11px] text-[#7A8798]">
              Real-Time AI-Powered Voice Impersonation Detection, Prevention &amp; Risk Assessment
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-medium text-[#5E6E82]">
          {footerLinks.map((link) => (
            <Link key={link.path} to={link.path} className="hover:text-[#1F3B64] transition-colors">
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs text-[#7A8798]">
          <Link to="/security" className="hover:text-[#1F3B64] transition-colors">
            {t('nav.security')}
          </Link>
          <span aria-hidden="true">·</span>
          <span>© {t('common.brandName')}</span>
        </div>
      </div>
    </footer>
  );
}

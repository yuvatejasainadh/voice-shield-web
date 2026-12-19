import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PROJECT_CONFIG } from '../../config/project';
import { ExternalLink, Lock } from 'lucide-react';

export function DocSidebar() {
  const { t } = useTranslation();
  const location = useLocation();

  const navItems = [
    {
      category: t('docSidebar.overview'),
      items: [
        { name: t('docSidebar.gettingStarted'), path: '/docs' },
        { name: t('docSidebar.architecture'), path: '/docs/architecture' },
      ],
    },
    {
      category: t('docSidebar.systemModules'),
      items: [
        { name: t('docSidebar.backendApi'), path: '/docs/api' },
        { name: t('docSidebar.androidClient'), path: '/docs/android' },
        { name: t('docSidebar.realtimeAiMl'), path: '/docs/ml' },
      ],
    },
    {
      category: t('docSidebar.reference'),
      items: [
        { name: t('docSidebar.techStack'), path: '/technology' },
        { name: t('docSidebar.securityPrivacy'), path: '/security' },
        { name: t('docSidebar.productRoadmap'), path: '/roadmap' },
      ],
    },
  ];

  return (
    <aside className="w-full md:w-64 flex-shrink-0 border-b md:border-b-0 md:border-r border-[#DCE3EA] bg-[#F7F9FC] p-6 overflow-y-auto">
      <div className="mb-6 pb-4 border-b border-[#DCE3EA]">
        <div className="text-xs font-extrabold text-[#13233A] tracking-tight">
          {t('common.brandName')}
        </div>
        <div className="text-[11px] font-semibold text-[#1F3B64]">
          {t('common.brandTagline')}
        </div>
      </div>

      {navItems.map((section) => (
        <div key={section.category} className="mb-6">
          <h2 className="text-xs font-bold text-[#7A8798] uppercase tracking-wider mb-2.5">
            {section.category}
          </h2>
          <ul className="space-y-1">
            {section.items.map((item) => {
              const exactActive = location.pathname === item.path;

              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`block px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                      exactActive
                        ? 'bg-[#1F3B64] text-white shadow-xs'
                        : 'text-[#5E6E82] hover:bg-[#EAEFF6] hover:text-[#13233A]'
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}

      <div className="mb-6 pt-5 border-t border-[#DCE3EA]">
        <h2 className="text-xs font-bold text-[#7A8798] uppercase tracking-wider mb-2.5">
          {t('docSidebar.sourceCode')}
        </h2>
        <ul className="space-y-1.5 text-xs font-medium">
          <li>
            <div
              className="text-[#94A3B8] cursor-not-allowed flex items-center justify-between px-3 py-1.5 rounded-md"
              title={t('docSidebar.restrictedTitle')}
            >
              <div className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" />
                <span>{t('docSidebar.androidRepo')}</span>
              </div>
            </div>
          </li>
          <li>
            <div
              className="text-[#94A3B8] cursor-not-allowed flex items-center justify-between px-3 py-1.5 rounded-md"
              title={t('docSidebar.restrictedTitle')}
            >
              <div className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" />
                <span>{t('docSidebar.apiRepo')}</span>
              </div>
            </div>
          </li>
          <li>
            <a
              href={PROJECT_CONFIG.repositories.docs}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#5E6E82] hover:text-[#1F3B64] transition-colors flex items-center justify-between px-3 py-1.5 rounded-md hover:bg-[#EAEFF6]"
            >
              <span>{t('docSidebar.docsRepo')}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
}

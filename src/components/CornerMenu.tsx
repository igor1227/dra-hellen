import React, {useEffect, useState} from 'react';
import {Menu, X, ArrowUpRight} from 'lucide-react';
import {EXPERT_INFO, NAV_LINKS} from '../data/expertData';
import {WhatsAppIcon} from './WhatsAppIcon';

export function CornerMenu() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleNavigate = (href: string) => {
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
        aria-expanded={isOpen}
        aria-controls="corner-navigation-drawer"
        className="fixed top-4 right-4 z-50 w-11 h-11 rounded-full bg-white/90 hover:bg-[#F5EFE6] text-[#2C2621] backdrop-blur-md border border-[#DFD2BF] shadow-sm flex items-center justify-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A744F] cursor-pointer"
      >
        {isOpen ? (
          <X className="w-5 h-5" strokeWidth={1.6} />
        ) : (
          <Menu className="w-5 h-5" strokeWidth={1.6} />
        )}
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#2C2621]/25 backdrop-blur-[2px] transition-opacity duration-150"
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
        />
      )}

      <nav
        id="corner-navigation-drawer"
        aria-label="Navegação da página"
        className={`fixed top-17 right-4 z-50 w-64 rounded-2xl bg-white text-[#2C2621] border border-[#EFEAE2] shadow-xl p-4 transition-all duration-150 origin-top-right ${
          isOpen
            ? 'opacity-100 scale-100 pointer-events-auto'
            : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        <ul className="flex flex-col divide-y divide-[#EDE3D5]">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.href);
                }}
                className="flex items-center justify-between py-3 px-2 text-sm font-medium text-[#2C2621] hover:text-[#9A744F] transition-colors whitespace-nowrap"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-4 h-4 opacity-40" strokeWidth={1.5} />
              </a>
            </li>
          ))}
          <li className="pt-3 mt-1">
            <a
              href={EXPERT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#188040] hover:bg-[#146C36] text-white text-sm font-semibold py-3 px-4 transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}

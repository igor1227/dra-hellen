import React from 'react';
import {EXPERT_INFO} from '../data/expertData';

interface WhatsAppIconProps {
  className?: string;
}

export function WhatsAppIcon({className = 'w-5 h-5'}: WhatsAppIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.87 9.87 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.45 9.88-9.9 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

interface WhatsAppButtonProps {
  label?: string;
  microtext?: string;
  fullWidthMobile?: boolean;
  className?: string;
}

export function WhatsAppCtaButton({
  label = 'Agendar primeira consulta gratuita',
  microtext,
  fullWidthMobile = true,
  className = '',
}: WhatsAppButtonProps) {
  return (
    <div className={`inline-flex flex-col items-start gap-2.5 ${fullWidthMobile ? 'w-full sm:w-auto' : ''}`}>
      <a
        href={EXPERT_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-3 rounded-lg bg-[#188040] hover:bg-[#146C36] active:scale-[0.99] text-white font-semibold text-base px-6 py-4 min-h-[52px] shadow-md transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] ${
          fullWidthMobile ? 'w-full sm:w-auto' : ''
        } ${className}`}
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span className="whitespace-nowrap">{label}</span>
      </a>
      {microtext ? (
        <p className="text-xs tracking-wide opacity-80 pl-0.5">{microtext}</p>
      ) : null}
    </div>
  );
}

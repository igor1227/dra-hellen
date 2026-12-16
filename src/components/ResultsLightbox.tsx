import React, {useEffect} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {GalleryItem} from '../data/expertData';
import {ResilientImage} from './ResilientImage';

interface ResultsLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function ResultsLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: ResultsLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length, onChangeIndex, onClose]);

  if (activeIndex === null) return null;

  const current = items[activeIndex];
  if (!current) return null;

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % items.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C2621]/90 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Visualização ampliada de resultado"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between text-[#FCFBF9]">
          <span className="text-xs font-medium tracking-widest tabular-nums text-[#EDE3D5]">
            {activeIndex + 1} / {items.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar ampliação"
            className="w-11 h-11 rounded-full bg-[#FCFBF9]/15 hover:bg-[#9A744F] text-[#FCFBF9] flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCFBF9]"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="relative flex items-center justify-center bg-[#FCFBF9] rounded-2xl border border-[#DFD2BF]/30 overflow-hidden shadow-2xl">
          <ResilientImage
            src={current.src}
            alt={current.alt}
            loading="eager"
            wrapperClassName="w-full max-h-[74vh] flex items-center justify-center bg-[#F5EFE6]"
            className="w-full max-h-[74vh] object-contain"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Imagem anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#2C2621] border border-[#DFD2BF] shadow-md flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Próxima imagem"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#2C2621] border border-[#DFD2BF] shadow-md flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </>
          )}
        </div>

        <div className="flex justify-end text-[#FCFBF9]">
          <span className="text-xs text-[#EDE3D5]/80">
            Resultados podem variar de pessoa para pessoa.
          </span>
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

interface CardItem {
  id: string;
  label: string;
  src: string;
  downloadName: string;
  alt: string;
}

const INVITATION_CARDS: CardItem[] = [
  {
    id: 'cover',
    label: 'Front Cover & Envelope',
    src: '/images/invitation/cards/wedding-card-cover.jpg',
    downloadName: 'Shafi-Sana-Wedding-Card-Cover.jpg',
    alt: 'Shafi and Sana Wedding Invitation Front Cover and Envelope',
  },
  {
    id: 'inside',
    label: 'Invitation Card · English & Urdu',
    src: '/images/invitation/cards/wedding-card-inside.jpg',
    downloadName: 'Shafi-Sana-Wedding-Card-Inside.jpg',
    alt: 'Shafi and Sana Wedding Invitation Inside Spread in English and Urdu',
  },
];

interface InvitationCardGalleryProps {
  dividerSrc: string;
}

export const InvitationCardGallery: React.FC<InvitationCardGalleryProps> = ({
  dividerSrc,
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const activeCard = activeIndex !== null ? INVITATION_CARDS[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
        setIsZoomed(false);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % INVITATION_CARDS.length
        );
        setIsZoomed(false);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + INVITATION_CARDS.length) % INVITATION_CARDS.length
        );
        setIsZoomed(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  const openCard = (index: number) => {
    setActiveIndex(index);
    setIsZoomed(false);
  };

  const closeModal = () => {
    setActiveIndex(null);
    setIsZoomed(false);
  };

  const goPrev = () => {
    setActiveIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + INVITATION_CARDS.length) % INVITATION_CARDS.length
    );
    setIsZoomed(false);
  };

  const goNext = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev + 1) % INVITATION_CARDS.length
    );
    setIsZoomed(false);
  };

  return (
    <div className="w-full flex flex-col items-center text-center">
      <h2 className="gld-script text-[40px] md:text-[46px] text-center text-[#806b43] mb-1">
        Invitation Card
      </h2>
      <div className="flex justify-center mb-2 w-full">
        <img
          src={dividerSrc}
          alt="divider"
          className="h-[20px] md:h-[25px] object-contain opacity-90 drop-shadow-sm"
        />
      </div>
      <p className="gld-cinzel text-[10px] tracking-[0.2em] uppercase text-[#806b43]/75 mb-7">
        Tap a card to view in full detail
      </p>

      <div className="w-full flex flex-col gap-7">
        {INVITATION_CARDS.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.12 }}
            className="w-full flex flex-col items-center"
          >
            <button
              type="button"
              onClick={() => openCard(index)}
              aria-label={`Zoom ${card.label}`}
              className="group relative w-full rounded-[18px] border-[2px] border-[#806b43]/45 overflow-hidden shadow-md bg-[#F4EADB] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#806b43]"
            >
              <img
                src={card.src}
                alt={card.alt}
                loading="lazy"
                className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.015]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F9F0E0]/90 backdrop-blur-sm border border-[#806b43]/35 text-[#806b43] gld-cinzel text-[9px] uppercase tracking-[0.16em] shadow-sm">
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Zoom</span>
              </span>
            </button>

            <div className="w-full flex items-center justify-between gap-2 mt-2.5 px-1">
              <span className="gld-cinzel text-[10.5px] uppercase tracking-[0.15em] text-[#806b43] font-semibold text-left">
                {card.label}
              </span>
              <a
                href={card.src}
                download={card.downloadName}
                className="inline-flex items-center gap-1.5 text-[#806b43]/85 hover:text-[#806b43] gld-cinzel text-[10px] uppercase tracking-[0.16em] underline underline-offset-4 transition-colors shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save</span>
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeModal}
            className="fixed inset-0 z-[1000] bg-black/90 backdrop-blur-sm flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label={activeCard.label}
          >
            {/* Top Toolbar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between gap-3 px-4 py-3 bg-black/50 border-b border-white/10 text-[#F9F0E0] shrink-0"
            >
              <span className="gld-cinzel text-[11px] uppercase tracking-[0.16em] truncate">
                {activeCard.label}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsZoomed((z) => !z)}
                  aria-label={isZoomed ? 'Zoom out' : 'Zoom in'}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isZoomed ? (
                    <ZoomOut className="w-4 h-4" />
                  ) : (
                    <ZoomIn className="w-4 h-4" />
                  )}
                </button>
                <a
                  href={activeCard.src}
                  download={activeCard.downloadName}
                  aria-label={`Download ${activeCard.label}`}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <Download className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close card viewer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Image Viewport */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex-1 overflow-auto flex items-center justify-center p-3 md:p-6"
            >
              <img
                src={activeCard.src}
                alt={activeCard.alt}
                onClick={() => setIsZoomed((z) => !z)}
                className={
                  isZoomed
                    ? 'w-[180vw] md:w-[140vw] max-w-none h-auto rounded-lg shadow-2xl cursor-zoom-out self-start m-auto'
                    : 'max-w-full max-h-full w-auto h-auto object-contain rounded-lg shadow-2xl cursor-zoom-in'
                }
              />
            </div>

            {/* Bottom Switcher */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center gap-4 px-4 py-3 bg-black/50 border-t border-white/10 text-[#F9F0E0] shrink-0"
            >
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous card"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 gld-cinzel text-[10px] uppercase tracking-[0.15em] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>
              <span className="gld-cinzel text-[11px] tracking-[0.2em] opacity-80">
                {(activeIndex ?? 0) + 1} / {INVITATION_CARDS.length}
              </span>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next card"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 gld-cinzel text-[10px] uppercase tracking-[0.15em] transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

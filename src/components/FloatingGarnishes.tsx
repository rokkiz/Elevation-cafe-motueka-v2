import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FloatingGarnish, GarnishVisualType } from '../types/menu';

interface FloatingGarnishesProps {
  dishId: string;
  garnishes: FloatingGarnish[];
}

const GarnishCutout: React.FC<{ type: GarnishVisualType }> = ({ type }) => {
  switch (type) {
    case 'star-anise':
      return (
        <svg viewBox="0 0 56 56" className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[0_10px_16px_rgba(0,0,0,0.85)]">
          <g fill="#6B3417" stroke="#A66538" strokeWidth="1.2">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <path
                key={deg}
                d="M28 28 L23 8 Q28 3 33 8 Z"
                transform={`rotate(${deg} 28 28)`}
              />
            ))}
          </g>
          <circle cx="28" cy="28" r="5" fill="#3D1A09" stroke="#C89B54" strokeWidth="1" />
        </svg>
      );
    case 'lime-wedge':
      return (
        <svg viewBox="0 0 60 60" className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow-[0_12px_18px_rgba(0,0,0,0.85)]">
          <path d="M8 38 A24 24 0 0 1 52 38 Z" fill="#3E7B27" stroke="#99D168" strokeWidth="2.2" />
          <path d="M12 37 A20 20 0 0 1 48 37 Z" fill="#82C93C" />
          <line x1="30" y1="37" x2="30" y2="18" stroke="#E4F7C5" strokeWidth="1.4" />
          <line x1="30" y1="37" x2="17" y2="25" stroke="#E4F7C5" strokeWidth="1.4" />
          <line x1="30" y1="37" x2="43" y2="25" stroke="#E4F7C5" strokeWidth="1.4" />
          <line x1="30" y1="37" x2="13" y2="33" stroke="#E4F7C5" strokeWidth="1.2" />
          <line x1="30" y1="37" x2="47" y2="33" stroke="#E4F7C5" strokeWidth="1.2" />
        </svg>
      );
    case 'basil-leaf':
    case 'mint-leaf':
    case 'perilla-leaf':
    case 'lettuce':
      return (
        <svg viewBox="0 0 60 60" className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow-[0_12px_18px_rgba(0,0,0,0.85)]">
          <path
            d="M10 48 C10 20 28 8 50 10 C48 30 36 48 10 48 Z"
            fill={
              type === 'perilla-leaf'
                ? '#2F6441'
                : type === 'lettuce'
                  ? '#5BA642'
                  : '#27742E'
            }
            stroke="#7EC96D"
            strokeWidth="1.3"
          />
          <path d="M12 46 C22 36 33 24 46 13" stroke="#B7E8A7" strokeWidth="1.3" fill="none" />
          <path d="M24 35 C22 27 25 22 28 18" stroke="#A1DD8F" strokeWidth="0.9" fill="none" />
          <path d="M32 27 C37 26 40 24 43 21" stroke="#A1DD8F" strokeWidth="0.9" fill="none" />
        </svg>
      );
    case 'chili-slice':
    case 'chili-droplet':
      return (
        <svg viewBox="0 0 52 52" className="w-11 h-11 sm:w-12 sm:h-12 drop-shadow-[0_10px_16px_rgba(0,0,0,0.85)]">
          {type === 'chili-droplet' ? (
            <path
              d="M26 7 C33 18 40 26 40 33 A14 14 0 1 1 12 33 C12 26 19 18 26 7 Z"
              fill="#B82927"
              stroke="#F48A6A"
              strokeWidth="1.3"
            />
          ) : (
            <>
              <circle cx="20" cy="24" r="11" fill="#C92A2A" stroke="#FF6B6B" strokeWidth="1.6" />
              <circle cx="20" cy="24" r="6" fill="#FDE68A" opacity="0.9" />
              <circle cx="18" cy="23" r="1.4" fill="#B45309" />
              <circle cx="22" cy="25" r="1.4" fill="#B45309" />
              <circle cx="35" cy="34" r="8.5" fill="#B91C1C" stroke="#F87171" strokeWidth="1.4" />
              <circle cx="35" cy="34" r="4.2" fill="#FEF3C7" opacity="0.88" />
            </>
          )}
        </svg>
      );
    case 'carrot-curl':
    case 'pickled-daikon':
      return (
        <svg viewBox="0 0 56 56" className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[0_10px_16px_rgba(0,0,0,0.85)]">
          <path
            d="M10 38 C15 20 26 14 44 14"
            stroke="#EA7C24"
            strokeWidth="4.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M15 44 C22 29 33 24 47 24"
            stroke={type === 'pickled-daikon' ? '#F5F0E1' : '#F4A261'}
            strokeWidth="3.6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M18 26 C26 20 35 19 46 19"
            stroke="#FDBA74"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case 'coriander':
    case 'microgreens':
      return (
        <svg viewBox="0 0 56 56" className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[0_10px_16px_rgba(0,0,0,0.85)]">
          <path d="M28 48 L28 22" stroke="#65A30D" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="19" cy="25" r="7" fill="#3F8F29" />
          <circle cx="37" cy="25" r="7" fill="#4D9E36" />
          <circle cx="28" cy="16" r="7.5" fill="#5DB242" />
          <circle cx="22" cy="34" r="5" fill="#2F7A1F" />
          <circle cx="34" cy="34" r="5" fill="#3F8F29" />
        </svg>
      );
    case 'scallion':
    case 'cucumber':
      return (
        <svg viewBox="0 0 56 56" className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[0_10px_16px_rgba(0,0,0,0.85)]">
          <circle
            cx="24"
            cy="26"
            r="14"
            fill={type === 'cucumber' ? '#A7E3A0' : '#2F855A'}
            stroke="#1E4D36"
            strokeWidth="3"
          />
          <circle
            cx="24"
            cy="26"
            r="7"
            fill={type === 'cucumber' ? '#D9F9D4' : '#E6FFFA'}
            opacity="0.88"
          />
          <circle
            cx="39"
            cy="37"
            r="9"
            fill={type === 'cucumber' ? '#8CD684' : '#276749'}
            stroke="#1E4D36"
            strokeWidth="2.2"
          />
        </svg>
      );
    case 'garlic':
    case 'bean-sprouts':
    case 'lemongrass':
      return (
        <svg viewBox="0 0 56 56" className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[0_10px_16px_rgba(0,0,0,0.85)]">
          <path
            d="M12 42 Q24 20 44 12"
            stroke={type === 'lemongrass' ? '#B5D678' : '#EDE4CC'}
            strokeWidth="4.8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M19 46 Q30 28 47 23"
            stroke={type === 'lemongrass' ? '#8DB64B' : '#F5EFE0'}
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case 'peanuts':
    case 'crispy-shallot':
    case 'sesame':
    default:
      return (
        <svg viewBox="0 0 56 56" className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[0_10px_16px_rgba(0,0,0,0.85)]">
          <ellipse cx="20" cy="23" rx="6.5" ry="4" transform="rotate(-25 20 23)" fill="#C89B54" />
          <ellipse cx="34" cy="19" rx="5.5" ry="3.4" transform="rotate(20 34 19)" fill="#DFBA7B" />
          <ellipse cx="31" cy="35" rx="6.5" ry="4" transform="rotate(-12 31 35)" fill="#B58038" />
          <ellipse cx="17" cy="36" rx="4.5" ry="2.8" transform="rotate(30 17 36)" fill="#D6AA64" />
        </svg>
      );
  }
};

export const FloatingGarnishes: React.FC<FloatingGarnishesProps> = ({
  dishId,
  garnishes,
}) => {
  return (
    <div className="pointer-events-none absolute inset-0 z-25">
      <AnimatePresence mode="popLayout">
        {garnishes.map((g) => (
          <motion.div
            key={`${dishId}-${g.id}`}
            initial={{
              opacity: 0,
              scale: 0.6,
              left: `${g.x}%`,
              top: `${g.y}%`,
              rotate: g.rotate - 28,
            }}
            animate={{
              opacity: 1,
              scale: g.scale,
              left: `${g.x}%`,
              top: `${g.y}%`,
              rotate: g.rotate,
            }}
            exit={{
              opacity: 0,
              scale: 0.6,
              left: `${g.x}%`,
              top: `${g.y}%`,
              rotate: g.rotate + 28,
              transition: { duration: 0.24, ease: 'easeIn' },
            }}
            transition={{
              type: 'spring',
              stiffness: 190,
              damping: 20,
              delay: g.delay,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 will-change-transform"
          >
            <motion.div
              animate={{
                y: [-g.floatAmp * 0.6, g.floatAmp * 0.6, -g.floatAmp * 0.6],
                rotate: [-3.5, 3.5, -3.5],
              }}
              transition={{
                duration: g.floatDuration,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <GarnishCutout type={g.type} />
            </motion.div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

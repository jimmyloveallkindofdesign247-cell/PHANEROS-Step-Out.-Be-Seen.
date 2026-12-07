import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import type { SectionKey } from '../types/phaneros';

interface FluidBackgroundProps {
  activeSection: SectionKey;
}

export function FluidBackground({ activeSection }: FluidBackgroundProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 38,
    damping: 18,
    mass: 0.95,
  });

  // Soft, fluid multi-plane movement linked directly to scroll up & down
  const primaryY = useTransform(smoothProgress, [0, 1], ['2%', '-16%']);
  const primaryX = useTransform(smoothProgress, [0, 0.5, 1], ['-2%', '1.5%', '-1.5%']);
  const primaryScale = useTransform(smoothProgress, [0, 0.5, 1], [1.28, 1.38, 1.3]);

  const secondaryY = useTransform(smoothProgress, [0, 1], ['-4%', '10%']);
  const gridY = useTransform(smoothProgress, [0, 1], ['0%', '-8%']);

  const overlayTint =
    activeSection === 'forms' || activeSection === 'order'
      ? 'from-[#0E0F11]/80 via-[#0E0F11]/72 to-[#0E0F11]/90'
      : activeSection === 'discoveries' || activeSection === 'culture'
        ? 'from-[#0E0F11]/84 via-[#0E0F11]/74 to-[#123524]/82'
        : 'from-[#0E0F11]/72 via-[#0E0F11]/68 to-[#0E0F11]/88';

  return (
    <>
      {/* Top Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-gradient-to-r from-[#123524] via-[#D4AF37] to-[#E05A36] pointer-events-none"
      />

      <div
        aria-hidden="true"
        data-testid="fluid-background"
        className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#0E0F11]"
      >
        {/* Primary fluidly scrolling PHANEROS!™ flagship store background layer */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  y: primaryY,
                  x: primaryX,
                  scale: primaryScale,
                  willChange: 'transform',
                }
          }
          className="absolute -inset-x-[8%] -top-[10%] h-[132%] w-[116%]"
        >
          <img
            src="/assets/aistudio/Phaneros_Hero_Section_Background_75657922.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-55 filter saturate-[0.95] contrast-[1.06]"
          />
        </motion.div>

        {/* Counter-drifting gold-emerald atmospheric ambient glow */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  y: secondaryY,
                  willChange: 'transform',
                }
          }
          className="absolute -inset-[12%] opacity-60"
        >
          <div
            className="h-full w-full"
            style={{
              background:
                'radial-gradient(ellipse 55% 45% at 75% 28%, rgba(163, 127, 63, 0.22) 0%, rgba(18, 53, 36, 0.35) 45%, transparent 78%)',
            }}
          />
        </motion.div>

        {/* Secondary parallax architectural hairline grid */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: gridY, willChange: 'transform' }}
          className="absolute -inset-[10%] opacity-25"
        >
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(163, 127, 63, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(163, 127, 63, 0.14) 1px, transparent 1px)',
              backgroundSize: '96px 96px',
            }}
          />
        </motion.div>

        {/* Dynamic section-aware scrim ensuring 4.5:1+ contrast */}
        <div
          className={`absolute inset-0 bg-gradient-to-b transition-colors duration-700 ${overlayTint}`}
        />
      </div>
    </>
  );
}

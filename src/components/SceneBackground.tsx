import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ComponentType } from 'react';

import { durations, easings } from '@/lib';

interface SceneBackgroundProps {
  /** Full-bleed background component (self-contained SVG art). Pass undefined to fade out. */
  Backdrop: ComponentType<{ className?: string }> | undefined;
  /** Scene step ID, used as the AnimatePresence key so scenes crossfade on change. */
  sceneId: string | undefined;
}

// Full-bleed scene background layer rendered behind the quiz card (z-10, below AppHeader z-40,
// above the dark canvas at z-auto). Uses AnimatePresence so scenes crossfade as the step changes
// and the background fades out entirely on non-scene steps (MC questions, results navigation).
export function SceneBackground({ Backdrop, sceneId }: SceneBackgroundProps) {
  const reduce = !!useReducedMotion();

  return (
    <AnimatePresence>
      {Backdrop && (
        <motion.div
          key={sceneId}
          className="pointer-events-none fixed inset-0 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduce ? durations.snap : durations.pour,
            ease: easings.soft,
          }}
        >
          {/* Full-bleed cover behavior comes from the SVG's own
              preserveAspectRatio="xMidYMid slice", not object-cover. */}
          <Backdrop className="absolute inset-0 h-full w-full" />
          {/* Dark veil that keeps all text legible across both dark and light scene
              illustrations. 50% (up from 30%) is the minimum that brings white
              text (#f2f4f5) to ≥ 4.5:1 contrast on the lightest background in the
              set (scene 2, light gray-blue). Dark scenes like scene 1 (deep teal)
              remain well above threshold at any overlay level. */}
          <div className="absolute inset-0 bg-black/50" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

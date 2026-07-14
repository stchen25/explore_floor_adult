import type { ComponentType } from 'react';

import { FactoryBackdrop } from '@/screens/Flow/FactoryBackdrop';

// Maps each scene step ID to a full-bleed background. Presentation assets live
// here, not in the flow data, so quiz content stays independent of visuals and
// both can be tuned separately. The value is a React component (self-contained
// SVG art) rather than an image path, so SceneBackground renders <Backdrop />
// instead of an <img>. Add a new entry here when a scene's background is ready;
// scenes without an entry fall back to the dark canvas background.
// All scenes share the same FactoryBackdrop for now; swap per-scene once
// distinct scene art is ready.
export const SCENE_BACKGROUNDS: Record<string, ComponentType<{ className?: string }>> = {
  'n-s1': FactoryBackdrop,
  'n-s2': FactoryBackdrop,
  'n-s3': FactoryBackdrop,
  'n-s4': FactoryBackdrop,
  'n-s5': FactoryBackdrop,
  'n-s6': FactoryBackdrop,
};

// Default character shown on entrance; bounce swaps to a random variation.
export const CHARACTER_DEFAULT = '/explore_floor_adult/scenes/character.svg';
export const CHARACTER_VARIATIONS = [
  '/explore_floor_adult/scenes/character-variation-1.svg',
  '/explore_floor_adult/scenes/character-variation-2.svg',
  '/explore_floor_adult/scenes/character-variation-3.svg',
] as const;

// Maps each scene step ID to a character image path shown during the rating
// phase (after the user clicks Continue). Character slides in from the right
// while the quiz card shifts left. All scenes share the same placeholder
// character for now; swap per-scene once pose assets are ready.
export const SCENE_CHARACTERS: Record<string, string> = {
  'n-s1': CHARACTER_DEFAULT,
  'n-s2': CHARACTER_DEFAULT,
  'n-s3': CHARACTER_DEFAULT,
  'n-s4': CHARACTER_DEFAULT,
  'n-s5': CHARACTER_DEFAULT,
  'n-s6': CHARACTER_DEFAULT,
};

// Maps each scene step ID to a thought bubble (presence signals that a bubble
// should render for this scene). The value is kept as a path for forward-compat
// (future scenes may carry different illustration assets), but ThoughtBubble
// renders with CSS, not as an <img>. All scenes share the same placeholder entry.
const BUBBLE = '/explore_floor_adult/scenes/thought-bubble.svg';
export const SCENE_BUBBLES: Record<string, string> = {
  'n-s1': BUBBLE,
  'n-s2': BUBBLE,
  'n-s3': BUBBLE,
  'n-s4': BUBBLE,
  'n-s5': BUBBLE,
  'n-s6': BUBBLE,

};

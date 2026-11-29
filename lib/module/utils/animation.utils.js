"use strict";

import { ANIMATION_PRESET_TABLES, CONTENT_DAMPING_FRACTION } from "../constants/index.js";
const defaultSpringTable = duration => ({
  present: [0.4, 0.75],
  dismiss: [0.35, 1],
  morph: [0.5, 0.86],
  layout: [duration * 1.2, 0.8],
  content: [duration, CONTENT_DAMPING_FRACTION],
  drag: [0.3, 0.7]
});
const springTable = (preset, duration) => preset === 'default' ? defaultSpringTable(duration) : ANIMATION_PRESET_TABLES[preset];
const springFromResponse = (response, dampingFraction) => {
  const r = Math.max(response, 0.01);
  return {
    mass: 1,
    stiffness: Math.pow(2 * Math.PI / r, 2),
    damping: 4 * Math.PI * dampingFraction / r
  };
};
const resolveSpring = (spring, fallback) => {
  if (!spring) {
    return springFromResponse(fallback[0], fallback[1]);
  }
  if ('stiffness' in spring && spring.stiffness !== undefined) {
    const mass = spring.mass ?? 1;
    const damping = spring.damping ?? 2 * 0.8 * Math.sqrt(spring.stiffness * mass);
    return {
      mass,
      stiffness: spring.stiffness,
      damping
    };
  }
  const swiftUI = spring;
  return springFromResponse(swiftUI.response ?? fallback[0], swiftUI.dampingFraction ?? fallback[1]);
};
const resolveAnimation = (animation, duration) => {
  const config = typeof animation === 'string' ? {
    preset: animation
  } : animation ?? {};
  const table = springTable(config.preset ?? 'default', duration);
  return {
    present: resolveSpring(config.present, table.present),
    dismiss: resolveSpring(config.dismiss, table.dismiss),
    morph: resolveSpring(config.morph, table.morph),
    layout: resolveSpring(config.layout, table.layout),
    content: resolveSpring(config.content, table.content),
    drag: resolveSpring(config.drag, table.drag)
  };
};
const resolveContentSpring = (spring, duration, rootSprings, rootDuration) => {
  if (spring) {
    return resolveSpring(spring, [duration ?? rootDuration, CONTENT_DAMPING_FRACTION]);
  }
  if (duration !== undefined) {
    return springFromResponse(duration, CONTENT_DAMPING_FRACTION);
  }
  return rootSprings?.content ?? springFromResponse(rootDuration, CONTENT_DAMPING_FRACTION);
};
export { springFromResponse, resolveSpring, resolveAnimation, resolveContentSpring };
//# sourceMappingURL=animation.utils.js.map
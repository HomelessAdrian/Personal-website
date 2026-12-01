import { useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";

const springConfig = { stiffness: 200, damping: 20, mass: 0.5 };

export const useTilt = (maxTilt = 10) => {
  const shouldReduceMotion = useReducedMotion();

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(y, [0, 1], [maxTilt, -maxTilt]), springConfig);
  const rotateY = useSpring(useTransform(x, [0, 1], [-maxTilt, maxTilt]), springConfig);

  const onMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const pointerX = (event.clientX - rect.left) / rect.width;
    const pointerY = (event.clientY - rect.top) / rect.height;
    x.set(pointerX);
    y.set(pointerY);
    event.currentTarget.style.setProperty("--glare-x", `${pointerX * 100}%`);
    event.currentTarget.style.setProperty("--glare-y", `${pointerY * 100}%`);
  };

  const onMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  if (shouldReduceMotion) {
    return { style: undefined, handlers: {} };
  }

  return {
    style: { rotateX, rotateY, transformPerspective: 800 },
    handlers: { onMouseMove, onMouseLeave },
  };
};

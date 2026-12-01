import { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import style from "./style.module.scss";

const INTERACTIVE = 'a, button, [role="button"], [data-cursor]';
const FOLLOW = 0.15;

const Cursor = () => {
  const shouldReduceMotion = useReducedMotion();
  const [isVisible, setVisible] = useState(false);
  const [hover, setHover] = useState(null);
  const isShown = useRef(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const ringX = useMotionValue(0);
  const ringY = useMotionValue(0);

  useAnimationFrame((_, delta) => {
    const step = 1 - (1 - FOLLOW) ** (delta / (1000 / 60));
    ringX.set(ringX.get() + (x.get() - ringX.get()) * step);
    ringY.set(ringY.get() + (y.get() - ringY.get()) * step);
  });

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const root = document.documentElement;
    const inspect = (element) => {
      const target = element?.closest(INTERACTIVE);
      setHover(target ? target.dataset.cursor ?? "" : null);
    };
    const hide = () => {
      isShown.current = false;
      setVisible(false);
      root.classList.remove("custom-cursor");
    };
    const move = (event) => {
      if (event.pointerType !== "mouse") {
        hide();
        return;
      }

      x.set(event.clientX);
      y.set(event.clientY);

      if (!isShown.current) {
        isShown.current = true;
        ringX.jump(event.clientX);
        ringY.jump(event.clientY);
        setVisible(true);
        root.classList.add("custom-cursor");
        inspect(event.target);
      }
    };
    const over = (event) => inspect(event.target);
    const scroll = () => {
      if (isShown.current) {
        inspect(document.elementFromPoint(x.get(), y.get()));
      }
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    root.addEventListener("pointerleave", hide);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("scroll", scroll);
      root.removeEventListener("pointerleave", hide);
      hide();
    };
  }, [shouldReduceMotion, x, y, ringX, ringY]);

  const state = {
    "data-visible": isVisible,
    "data-hover": hover !== null,
  };

  return (
    <div aria-hidden="true">
      <motion.div className={style.dotPosition} style={{ x, y }} {...state}>
        <div className={style.dot} />
      </motion.div>

      <motion.div
        className={style.ringPosition}
        style={{ x: ringX, y: ringY }}
        {...state}
      >
        <div className={style.ring} />
        <span className={style.label}>{hover}</span>
      </motion.div>
    </div>
  );
};

export default Cursor;

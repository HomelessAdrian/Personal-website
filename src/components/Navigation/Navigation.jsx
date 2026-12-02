import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import style from "./style.module.scss";

const links = [
  { label: "Home", href: "#home" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const MOBILE_QUERY = "(max-width: 720px)";

const useActiveSection = () => {
  const [active, setActive] = useState(links[0].href);

  useEffect(() => {
    const sections = links
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
};

const Navigation = () => {
  const [isOpen, setOpen] = useState(false);
  const active = useActiveSection();
  const shouldReduceMotion = useReducedMotion();
  const navRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const media = window.matchMedia(MOBILE_QUERY);
    const close = () => setOpen(false);
    const onKeyDown = (event) => {
      if (event.key === "Escape") close();
    };
    const onPointerDown = (event) => {
      if (!navRef.current?.contains(event.target)) close();
    };
    const onMediaChange = (event) => {
      if (!event.matches) close();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    media.addEventListener("change", onMediaChange);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      media.removeEventListener("change", onMediaChange);
    };
  }, [isOpen]);

  const renderLinks = (className, onClick) =>
    links.map(({ label, href }) => (
      <a
        className={className}
        href={href}
        key={label}
        onClick={onClick}
        aria-current={active === href ? "true" : undefined}
      >
        {label}
      </a>
    ));

  return (
    <nav className={style.nav} ref={navRef} aria-label="Main">
      <div className={style.navWrapper}>{renderLinks(style.navItem)}</div>

      <div className={style.mobileBar}>
        <button
          type="button"
          className={style.burger}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          data-open={isOpen}
          onClick={() => setOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            className={style.mobileMenu}
            initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {renderLinks(style.mobileItem, () => setOpen(false))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation;

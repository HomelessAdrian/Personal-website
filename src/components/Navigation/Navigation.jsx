import style from "./style.module.scss";

const links = [
  { label: "Home", href: "#home" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Navigation = () => {
  return (
    <nav className={style.nav}>
      <div className={style.navWrapper}>
        {links.map(({ label, href }) => (
          <a className={style.navItem} href={href} key={label}>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;

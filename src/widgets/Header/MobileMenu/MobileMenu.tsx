import { useEffect, useState, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import NavigationLink from "@/shared/NavigationLink";
import type { AccentLink } from "../../layout.config";
import css from "./MobileMenu.module.css";

type MobileMenuProps = {
  accentLink: AccentLink;
};

const MobileMenu = ({ accentLink }: MobileMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onResize = () => {
      if (window.innerWidth > 1024) close();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [isOpen]);

  const handleContentClick = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a")) close();
  };

  return (
    <>
      <button
        type="button"
        className={css.burger}
        aria-label="Відкрити меню"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen(true)}
      >
        <svg
          className={css.burgerIcon}
          viewBox="0 0 16 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 1V0H16V1H0ZM0 12V11H16V12H0ZM0 6.5V5.5H16V6.5H0Z" />
        </svg>
      </button>

      <div
        id="mobile-menu"
        className={`${css.overlay} ${isOpen ? css.overlayOpen : ""}`}
        aria-hidden={!isOpen}
      >
        <div className={css.bgGradient} />
        <div className={css.bar}>
          <Link
            to="/"
            className={css.logoWrapper}
            aria-label="На головну"
            onClick={close}
          >
            <svg viewBox="0 0 512 512" className={css.logo} aria-hidden="true">
              <path d="M256 32 20 464h472L256 32z" />
            </svg>
          </Link>

          <button
            type="button"
            className={css.close}
            aria-label="Закрити меню"
            onClick={close}
          >
            <svg
              className={css.closeIcon}
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M0.897626 16L0 15.1024L7.10237 8L0 0.897626L0.897626 0L8 7.10237L15.1024 0L16 0.897626L8.89762 8L16 15.1024L15.1024 16L8 8.89762L0.897626 16Z" />
            </svg>
          </button>
        </div>

        <div className={css.body} onClick={handleContentClick}>
          <div className={css.bodyTop}>
            <nav className={css.nav}>
              <ul className={css.primaryList}>
                {accentLink.to !== "/" && (
                  <li>
                    <NavigationLink to="/">Головна</NavigationLink>
                  </li>
                )}
                <li>
                  <NavigationLink to={accentLink.to} accent>
                    {accentLink.label}
                  </NavigationLink>
                </li>
              </ul>

              <ul className={css.secondaryList}>
                <li>
                  <NavigationLink to="#about">Про проєкт</NavigationLink>
                </li>
                <li>
                  <NavigationLink to="#features">Ціль</NavigationLink>
                </li>
                <li>
                  <NavigationLink to="#contact">
                    Зв'яжіться з нами
                  </NavigationLink>
                </li>
              </ul>
            </nav>

            <ul className={css.contactsList}>
              <li className={css.contactItem}>
                <span className={css.contactLabel}>Email</span>
                <a
                  className={css.contactValue}
                  href="mailto:timohavysach@gmail.com"
                >
                  timohavysach@gmail.com
                </a>
              </li>
              <li className={css.contactItem}>
                <span className={css.contactLabel}>Телефон</span>
                <a
                  className={`${css.contactValue} ${css.contactPhone}`}
                  href="tel:+380688754013"
                >
                  +380 68 875 40 13
                </a>
              </li>
            </ul>
          </div>

          <div className={css.footer}>
            <div className={css.footerBrand}>
              <svg
                viewBox="0 0 512 512"
                className={css.logo}
                aria-hidden="true"
              >
                <path d="M256 32 20 464h472L256 32z" />
              </svg>
              <span className={css.footerName}>DigitalArmsLab</span>
            </div>
            <p className={css.footerText}>
              Занурся у світ сучасних та історичних зразків озброєння.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;

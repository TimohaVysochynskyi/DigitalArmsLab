import { useEffect } from "react";
import { Link } from "react-router-dom";

import { hideAppLoader } from "@/shared/lib/appLoader";

import css from "./NotFoundPage.module.css";

const NotFoundPage = () => {
  // Немає важкого 3D → відкриваємо сторінку одразу (ховаємо стартовий лоадер).
  useEffect(() => {
    hideAppLoader();
  }, []);

  return (
    <div className={css.page}>
      <div className={css.bgEffect} />
      <div className={css.content}>
        <h1 className={css.title}>Сторінку не знайдено</h1>
        <p className={css.description}>
          Посилання застаріло або в адресі є помилка — перейдіть на головну чи
          до Лабораторії.
        </p>
        <div className={css.links}>
          <Link to="/" className={css.backLink}>
            На головну
          </Link>
          <Link to="/lab" className={css.backLink}>
            До Лабораторії
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;

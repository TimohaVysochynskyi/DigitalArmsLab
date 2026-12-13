import type { FormEvent } from "react";

import { useFeedbackForm, type FeedbackStatus } from "@/features/feedback";

import css from "./ContactSection.module.css";

const STATUS_TEXT: Partial<Record<FeedbackStatus, string>> = {
  sending: "Надсилаємо повідомлення…",
  success: "Дякуємо! Повідомлення надіслано — відповімо найближчим часом.",
};

const ContactSection = () => {
  const {
    values,
    errors,
    status,
    submitError,
    botcheck,
    setField,
    setBotcheck,
    preload,
    submit,
  } = useFeedbackForm();
  const isSending = status === "sending";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submit();
  };

  return (
    <>
      <section id="contact" className={css.sectionWrapper}>
        <div className={css.section}>
          <div className={css.infoWrapper}>
            <div className={css.titleWrapper}>
              <h2 className={css.title}>Зв'яжіться з нами</h2>
              <p className={css.subtitle}>
                Заповніть форму – відповімо протягом 1-2 робочих днів.
              </p>
            </div>
            <ul className={css.contactsList}>
              <li className={css.contactsItem}>
                <svg
                  className={css.contactsIcon}
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect x="0.5" y="0.5" width="47" height="47" />
                  <path d="M15.1053 14H32.8947C35.1663 14 37 15.7867 37 18V30C37 32.2133 35.1663 34 32.8947 34H15.1053C12.8337 34 11 32.2133 11 30V18C11 15.7867 12.8337 14 15.1053 14ZM15.1053 15.3333C14.4211 15.3333 13.8189 15.56 13.3537 15.96L24 22.6667L34.6463 15.96C34.1811 15.56 33.5789 15.3333 32.8947 15.3333H15.1053ZM24 24.28L12.5463 17.04C12.4368 17.3333 12.3684 17.6667 12.3684 18V30C12.3684 31.4667 13.6 32.6667 15.1053 32.6667H32.8947C34.4 32.6667 35.6316 31.4667 35.6316 30V18C35.6316 17.6667 35.5632 17.3333 35.4537 17.04L24 24.28Z" />
                </svg>
                <div className={css.contactInfo}>
                  <h3 className={css.contactTitle}>Email</h3>
                  <p className={css.contactText}>
                    Наша команда тут для того щоб допомогти.
                  </p>
                  <a
                    href="mailto:timohavysach@gmail.com"
                    className={css.contactLink}
                  >
                    timohavysach@gmail.com
                  </a>
                </div>
              </li>
              <li className={css.contactsItem}>
                <svg
                  className={css.contactsIcon}
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect x="0.5" y="0.5" width="47" height="47" />
                  <path d="M33.2632 35C34.2242 35 35 34.2242 35 33.2632V29.2105C35 28.2495 34.2242 27.4737 33.2632 27.4737C31.9084 27.4737 30.5768 27.2653 29.3032 26.8368C28.6895 26.64 28.0179 26.8021 27.5432 27.2653L25.8758 28.9326C23.0042 27.3695 20.6074 24.9726 19.0558 22.1126L20.7116 20.4568C21.1863 20.0053 21.36 19.3337 21.1516 18.6853C20.7347 17.4232 20.5263 16.0916 20.5263 14.7368C20.5263 13.7758 19.7505 13 18.7895 13H14.7368C13.7758 13 13 13.7758 13 14.7368C13 25.9105 22.0895 35 33.2632 35ZM14.7368 14.1579H18.7895C19.1137 14.1579 19.3684 14.4126 19.3684 14.7368C19.3684 16.2189 19.6 17.6663 20.0516 19.0442C20.1095 19.2063 20.0979 19.4379 19.9126 19.6232L17.6316 21.8926C19.5421 25.6326 22.3442 28.4347 26.0958 30.3684L28.3537 28.0874C28.5158 27.9253 28.7358 27.8789 28.9442 27.9368C30.3337 28.4 31.7811 28.6316 33.2632 28.6316C33.5874 28.6316 33.8421 28.8863 33.8421 29.2105V33.2632C33.8421 33.5874 33.5874 33.8421 33.2632 33.8421C22.7263 33.8421 14.1579 25.2737 14.1579 14.7368C14.1579 14.4126 14.4126 14.1579 14.7368 14.1579Z" />
                </svg>

                <div className={css.contactInfo}>
                  <h3 className={css.contactTitle}>Телефон</h3>
                  <p className={css.contactText}>Пн-Пт з 9:00 до 18:00</p>
                  <a href="tel:+380688754013" className={css.contactLink}>
                    +380 68 875 40 13
                  </a>
                </div>
              </li>
              <li className={css.contactsItem}>
                <svg
                  className={css.contactsIcon}
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect x="0.5" y="0.5" width="47" height="47" />
                  <path d="M24 16.4737C25.9108 16.4737 27.4615 18.0063 27.4615 19.8947C27.4615 21.7832 25.9108 23.3158 24 23.3158C22.0892 23.3158 20.5385 21.7832 20.5385 19.8947C20.5385 18.0063 22.0892 16.4737 24 16.4737ZM24 17.8421C22.8508 17.8421 21.9231 18.7589 21.9231 19.8947C21.9231 21.0305 22.8508 21.9474 24 21.9474C25.1492 21.9474 26.0769 21.0305 26.0769 19.8947C26.0769 18.7589 25.1492 17.8421 24 17.8421ZM17.4923 23.8084L24 34.3863L30.5077 23.8084C31.2138 22.6316 31.6154 21.3316 31.6154 19.8947C31.6154 15.7347 28.2092 12.3684 24 12.3684C19.7908 12.3684 16.3846 15.7347 16.3846 19.8947C16.3846 21.3316 16.7862 22.6316 17.4923 23.8084ZM31.6846 24.52L24 37L16.3154 24.52C15.4846 23.1653 15 21.5916 15 19.8947C15 14.9821 19.0292 11 24 11C28.9708 11 33 14.9821 33 19.8947C33 21.5916 32.5154 23.1653 31.6846 24.52Z" />
                </svg>

                <div className={css.contactInfo}>
                  <h3 className={css.contactTitle}>Локація</h3>
                  <p className={css.contactValue}>Київ, Україна</p>
                </div>
              </li>
            </ul>
          </div>

          <div className={css.formWrapper}>
            <form
              className={css.form}
              onSubmit={handleSubmit}
              onFocus={preload}
              noValidate
            >
              <div className={css.formGroup}>
                <div className={css.labelWrapper}>
                  <label htmlFor="name" className={css.label}>
                    Ім'я
                  </label>
                  <span id="name-error" className={css.errorMessage}>
                    {errors.name}
                  </span>
                </div>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className={css.input}
                  placeholder="Як до вас звертатись"
                  autoComplete="name"
                  disabled={isSending}
                  value={values.name}
                  onChange={(event) => setField("name", event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
              </div>
              <div className={css.formGroup}>
                <div className={css.labelWrapper}>
                  <label htmlFor="message" className={css.label}>
                    Повідомлення
                  </label>
                  <span id="message-error" className={css.errorMessage}>
                    {errors.message}
                  </span>
                </div>
                <textarea
                  id="message"
                  name="message"
                  className={`${css.input} ${css.textarea}`}
                  placeholder="Розкажи детальніше — що саме на думці"
                  disabled={isSending}
                  value={values.message}
                  onChange={(event) => setField("message", event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
              </div>
              <input
                type="checkbox"
                name="botcheck"
                className={css.honeypot}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                checked={botcheck}
                onChange={(event) => setBotcheck(event.target.checked)}
              />
              <div className={css.buttonWrapper}>
                <svg
                  className={css.buttonIcon}
                  viewBox="0 0 17 78"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M1.00003 17.6667L1 1L16.8167 1" strokeWidth="2" />
                  <path d="M1 17.6667V77L16.8167 77" strokeWidth="2" />
                </svg>

                <button
                  type="submit"
                  className={css.button}
                  disabled={isSending}
                >
                  {isSending ? "Надсилаємо…" : "Надіслати фідбек"}
                </button>

                <svg
                  className={css.buttonIcon}
                  viewBox="0 0 17 78"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M15.8184 17V77L0.00170539 77" strokeWidth="2" />
                  <path
                    d="M15.8183 17.6667L15.8184 1L0.00170539 1"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <p
                className={`${css.formStatus} ${status === "success" ? css.formStatusSuccess : ""} ${status === "error" ? css.formStatusError : ""}`}
                role="status"
                aria-live="polite"
              >
                {status === "error" ? submitError : STATUS_TEXT[status]}
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactSection;

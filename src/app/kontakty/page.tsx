import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ContactForm from "@/components/ContactForm/ContactForm";
import { company } from "@/lib/site-data";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Контакти — напишіть, зателефонуйте або завітайте до офісу",
  description:
    "Зв'яжіться з GEFEST у Верховині: телефон, WhatsApp, email або форма запиту. Офіс на вул. Грушевського, 1.",
};

export default function KontaktyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Контакти"
        title="Поговорімо про вашу ділянку чи проєкт"
        text="Зателефонуйте, напишіть у WhatsApp або заповніть форму — відповідаємо особисто, без автоматичних розсилок."
      />

      <section className="section">
        <div className={`container ${styles.grid}`}>
          <ContactForm />

          <div className={styles.info}>
            <div className={styles.directActions}>
              <a href={company.phoneHref} className="btn btn-primary">
                Зателефонувати {company.phoneDisplay}
              </a>
              <a
                href={company.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Написати у WhatsApp
              </a>
            </div>

            <dl className={styles.details}>
              <div>
                <dt>Адреса</dt>
                <dd>
                  <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer">
                    {company.address.full}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={company.emailHref}>{company.email}</a>
                </dd>
              </div>
              <div>
                <dt>Графік роботи</dt>
                <dd>{company.hours}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}

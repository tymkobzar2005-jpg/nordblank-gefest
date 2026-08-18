import Link from "next/link";
import { company } from "@/lib/site-data";
import styles from "./CtaSection.module.css";

export default function CtaSection() {
  return (
    <section className={`section ${styles.section}`}>
      <div className={`container ${styles.inner}`}>
        <h2 className={styles.heading}>Вже маєте ділянку на думці, чи ще шукаєте?</h2>
        <p className={styles.text}>
          Напишіть нам через форму, зателефонуйте або надішліть повідомлення у WhatsApp —
          відповідаємо особисто, зазвичай протягом одного робочого дня.
        </p>
        <div className={styles.actions}>
          <Link href="/kontakty" className="btn btn-primary">
            Надіслати запит
          </Link>
          <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            WhatsApp
          </a>
          <a href={company.phoneHref} className="btn btn-outline">
            {company.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import styles from "./Directions.module.css";

const directions = [
  {
    title: "Нерухомість",
    description:
      "Земельні ділянки, комерційні приміщення та житло в Карпатах. Перевірене право власності та прозорі умови передачі.",
    href: "/nerukhomist",
    cta: "Каталог нерухомості",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 22L24 8L40 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 19V40H35V19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 40V28H28V40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Будівництво",
    description:
      "Реалізація об'єктів від фундаменту до завершення — власні інженери та технічний нагляд безпосередньо на місці.",
    href: "/kontakty",
    cta: "Безкоштовна консультація",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 40H42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M10 40V26L20 18V40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 24L34 12V40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M34 18H42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Проєктування",
    description:
      "Архітектурні проєкти готелів, садиб, будинків і ресторанів, розроблені під гірський рельєф.",
    href: "/proektuvannya",
    cta: "Наші напрями проєктування",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="8" width="26" height="26" rx="1" stroke="currentColor" strokeWidth="2" />
        <path d="M8 18H34" stroke="currentColor" strokeWidth="2" />
        <path d="M18 8V34" stroke="currentColor" strokeWidth="2" />
        <path d="M34 26L42 34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Directions() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <p className="eyebrow">Три напрями, один партнер</p>
        <h2 className={styles.heading}>Від ділянки до готового проєкту</h2>

        <div className={styles.grid}>
          {directions.map((item) => (
            <Link key={item.title} href={item.href} className={styles.card}>
              <span className={styles.icon}>{item.icon}</span>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardText}>{item.description}</p>
              <span className={styles.cardCta}>{item.cta} →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

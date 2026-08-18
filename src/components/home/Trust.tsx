import Link from "next/link";
import styles from "./Trust.module.css";

const stats = [
  { value: "40+", label: "реалізованих будівельних проєктів" },
  { value: "120+", label: "проданих об'єктів нерухомості в регіоні" },
  { value: "6", label: "фахівців у власній команді" },
  { value: "2014", label: "рік заснування компанії" },
];

export default function Trust() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.top}>
          <div>
            <p className="eyebrow">Чому GEFEST</p>
            <h2 className={styles.heading}>Власна команда, а не посередники</h2>
            <p className={styles.text}>
              Землевпорядники, архітектори та інженери-будівельники працюють під одним дахом. Вам
              не потрібно координувати п&#39;ять різних компаній — від купівлі ділянки до здачі
              об&#39;єкта з вами залишається один партнер, який знає кадастр, рельєф і місцеві органи
              влади.
            </p>
            <Link href="/pro-nas" className="btn btn-outline">
              Познайомитися з командою
            </Link>
          </div>

          <dl className={styles.stats}>
            {stats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dt className={styles.statValue}>{stat.value}</dt>
                <dd className={styles.statLabel}>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

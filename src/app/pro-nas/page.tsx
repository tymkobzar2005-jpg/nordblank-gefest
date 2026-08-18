import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import TeamGrid from "@/components/o-nas/TeamGrid";
import { company } from "@/lib/site-data";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Про нас — команда архітекторів, інженерів і землевпорядників GEFEST",
  description:
    "GEFEST — агентство нерухомості та проєктна майстерня у Верховині. Познайомтеся з командою архітекторів, інженерів-будівельників і землевпорядників.",
};

const values = [
  {
    title: "Знання регіону",
    text: "Регіон Верховина та навколишні Карпати знаємо зсередини — кадастр, рельєф і місцеві органи влади.",
  },
  {
    title: "Комплексний сервіс",
    text: "Нерухомість, проєкт і реалізацію будівництва забезпечує одна команда без зайвих посередників.",
  },
  {
    title: "Прозорість",
    text: "Чіткі умови передачі права власності та відкрита комунікація на кожному етапі угоди.",
  },
  {
    title: "Довготривалі стосунки",
    text: `З ${company.founded} року будуємо стосунки з клієнтами, які повертаються до нас навіть через роки.`,
  },
];

export default function ProNasPage() {
  return (
    <>
      <PageHeader
        eyebrow="Про нас"
        title="Команда, що знає Карпати як власну ділянку"
        text="GEFEST об'єднує ріелторів, архітекторів, інженерів-будівельників і землевпорядників в одну команду з офісом безпосередньо у Верховині."
      />

      <section className="section">
        <div className="container">
          <div className={styles.values}>
            {values.map((value) => (
              <div key={value.title} className={styles.value}>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p className={styles.valueText}>{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.teamSection}`}>
        <div className="container">
          <p className="eyebrow">Наша команда</p>
          <h2 className={styles.teamHeading}>Люди за проєктами GEFEST</h2>
          <TeamGrid />
        </div>
      </section>
    </>
  );
}

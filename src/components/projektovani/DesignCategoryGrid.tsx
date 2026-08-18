import Link from "next/link";
import { designCategories } from "@/lib/site-data";
import styles from "./DesignCategoryGrid.module.css";

export default function DesignCategoryGrid() {
  return (
    <div className={styles.grid}>
      {designCategories.map((category, index) => (
        <article key={category.id} id={category.id} className={styles.card}>
          <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
          <h2 className={styles.title}>{category.title}</h2>
          <p className={styles.text}>{category.description}</p>
          <ul className={styles.points}>
            {category.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Link href="/kontakty" className={styles.cta}>
            Замовити проєкт →
          </Link>
        </article>
      ))}
    </div>
  );
}

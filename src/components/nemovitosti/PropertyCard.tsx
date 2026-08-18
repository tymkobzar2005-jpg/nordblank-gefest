import { categoryLabels, type Property } from "@/lib/site-data";
import styles from "./PropertyCard.module.css";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <article className={styles.card}>
      <div className={styles.media} aria-hidden="true">
        <span className={styles.tag}>{categoryLabels[property.category]}</span>
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{property.title}</h3>
        <p className={styles.location}>{property.location}</p>
        <div className={styles.metaRow}>
          <span>{property.area}</span>
          <span className={styles.price}>{property.price}</span>
        </div>
        <p className={styles.description}>{property.description}</p>
        <ul className={styles.features}>
          {property.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

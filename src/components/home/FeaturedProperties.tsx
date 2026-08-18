import Link from "next/link";
import PropertyCard from "@/components/nemovitosti/PropertyCard";
import { properties } from "@/lib/site-data";
import styles from "./FeaturedProperties.module.css";

const featured = [properties[0], properties[3], properties[6]];

export default function FeaturedProperties() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <p className="eyebrow">Актуальна пропозиція</p>
            <h2 className={styles.heading}>Обрана нерухомість</h2>
          </div>
          <Link href="/nerukhomist" className="btn btn-outline">
            Весь каталог
          </Link>
        </div>

        <div className={styles.grid}>
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}

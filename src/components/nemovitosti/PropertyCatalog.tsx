"use client";

import { useMemo, useState } from "react";
import PropertyCard from "./PropertyCard";
import { categoryLabels, properties, type PropertyCategory } from "@/lib/site-data";
import styles from "./PropertyCatalog.module.css";

type Filter = "vse" | PropertyCategory;

const filters: { value: Filter; label: string }[] = [
  { value: "vse", label: "Усі" },
  { value: "land", label: categoryLabels.land },
  { value: "commerce", label: categoryLabels.commerce },
  { value: "residential", label: categoryLabels.residential },
];

function countLabel(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return "об'єкт";
  if ([2, 3, 4].includes(mod10) && ![12, 13, 14].includes(mod100)) return "об'єкти";
  return "об'єктів";
}

export default function PropertyCatalog() {
  const [active, setActive] = useState<Filter>("vse");

  const filtered = useMemo(
    () => (active === "vse" ? properties : properties.filter((p) => p.category === active)),
    [active]
  );

  return (
    <div>
      <div className={styles.filters} role="group" aria-label="Фільтр нерухомості за типом">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => setActive(filter.value)}
            className={`${styles.filterBtn} ${active === filter.value ? styles.filterActive : ""}`}
            aria-pressed={active === filter.value}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <p className={styles.count}>
        {filtered.length} {countLabel(filtered.length)}
      </p>

      <div className={styles.grid}>
        {filtered.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
}

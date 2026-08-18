import Link from "next/link";
import MountainSilhouette from "@/components/ui/MountainSilhouette";
import { company } from "@/lib/site-data";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <p className="eyebrow">Агентство нерухомості та проєктування — Верховина</p>
        <h1 className={styles.title}>{company.tagline}</h1>
        <p className={styles.subtitle}>
          Нерухомість, архітектурне проєктування та будівництво під одним дахом. Власна команда
          землевпорядників, архітекторів та інженерів знає регіон так само добре, як вашу майбутню
          ділянку.
        </p>
        <div className={styles.actions}>
          <Link href="/nerukhomist" className="btn btn-primary">
            Переглянути нерухомість
          </Link>
          <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            Написати у WhatsApp
          </a>
        </div>
      </div>
      <MountainSilhouette className={styles.mountains} />
    </section>
  );
}

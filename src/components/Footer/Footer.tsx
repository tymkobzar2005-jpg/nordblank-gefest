import Link from "next/link";
import { company } from "@/lib/site-data";
import YearStamp from "./YearStamp";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <p className={styles.logo}>GEFEST</p>
          <p className={styles.tagline}>{company.tagline}</p>
          <div className={styles.social}>
            <a href={company.social.facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
            <a href={company.social.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </div>
        </div>

        <nav className={styles.links} aria-label="Навігація у підвалі">
          <p className={styles.colTitle}>Навігація</p>
          <Link href="/">Головна</Link>
          <Link href="/nerukhomist">Нерухомість</Link>
          <Link href="/proektuvannya">Проєктування</Link>
          <Link href="/pro-nas">Про нас</Link>
          <Link href="/kontakty">Контакти</Link>
        </nav>

        <div className={styles.contact}>
          <p className={styles.colTitle}>Контакти</p>
          <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer">
            {company.address.full}
          </a>
          <a href={company.phoneHref}>{company.phoneDisplay}</a>
          <a href={company.emailHref}>{company.email}</a>
          <p className={styles.hours}>{company.hours}</p>
        </div>
      </div>

      <p className={`container ${styles.disclaimer}`}>
        Це концепт редизайну, створений агенцією Nord Blank як приклад для портфоліо. Це не
        офіційний сайт компанії GEFEST. Офіційний сайт:{" "}
        <a href="https://gefestproekt.com.ua" target="_blank" rel="noopener noreferrer">
          gefestproekt.com.ua
        </a>
      </p>

      <div className={`container ${styles.bottom}`}>
        <p>
          © <YearStamp /> {company.name}. Усі права захищені.
        </p>
        <a href="https://nordblank.cz" target="_blank" rel="noopener noreferrer">
          Web vytvořen agenturou Nord blank
        </a>
      </div>
    </footer>
  );
}

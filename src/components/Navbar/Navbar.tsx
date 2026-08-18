"use client";

import { useState } from "react";
import Link from "next/link";
import { company } from "@/lib/site-data";
import styles from "./Navbar.module.css";

const links = [
  { href: "/", label: "Головна" },
  { href: "/nerukhomist", label: "Нерухомість" },
  { href: "/proektuvannya", label: "Проєктування" },
  { href: "/pro-nas", label: "Про нас" },
  { href: "/kontakty", label: "Контакти" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Link href="/" className={styles.logo} onClick={() => setOpen(false)}>
          GEFEST
        </Link>

        <nav className={`${styles.nav} ${open ? styles.navOpen : ""}`} aria-label="Головна навігація">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={company.phoneHref} className={styles.navPhone}>
            {company.phoneDisplay}
          </a>
        </nav>

        <div className={styles.actions}>
          <a href={company.phoneHref} className={styles.phoneDesktop}>
            {company.phoneDisplay}
          </a>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-label={open ? "Закрити меню" : "Відкрити меню"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

import { team } from "@/lib/site-data";
import styles from "./TeamGrid.module.css";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

export default function TeamGrid() {
  return (
    <div className={styles.grid}>
      {team.map((member) => (
        <article key={member.name} className={styles.card}>
          <div className={styles.avatar} aria-hidden="true">
            {initials(member.name)}
          </div>
          <h3 className={styles.name}>{member.name}</h3>
          <p className={styles.role}>{member.role}</p>
          <p className={styles.bio}>{member.bio}</p>
        </article>
      ))}
    </div>
  );
}

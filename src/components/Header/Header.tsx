import { Wallet } from "lucide-react";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <span className={styles.icon} aria-hidden="true">
        <Wallet size={26} />
      </span>
      <div>
        <h1 className={styles.title}>Budget Planner</h1>
        <p className={styles.description}>Manage your monthly expenses</p>
      </div>
    </header>
  );
}

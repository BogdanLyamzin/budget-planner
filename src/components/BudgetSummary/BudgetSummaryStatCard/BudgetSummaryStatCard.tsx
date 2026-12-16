import clsx from "clsx";
import styles from "./BudgetSummaryStatCard.module.css";

type BudgetSummaryStatCardProps = {
  title: string;
  value: string;
  variant?: "blue" | "orange" | "green" | "red" | "purple";
};

export function BudgetSummaryStatCard({
  title,
  value,
  variant = "blue",
}: BudgetSummaryStatCardProps) {
  return (
    <div className={clsx(styles.card, styles[variant])}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.value}>{value}</p>
    </div>
  );
}

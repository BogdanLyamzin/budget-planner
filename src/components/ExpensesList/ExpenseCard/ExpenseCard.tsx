import { Minus, Plus } from "lucide-react";
import type { ReactNode } from "react";

import styles from "./ExpenseCard.module.css";

type ExpenseCardProps = {
  title: string;
  amount: number;
  currency?: string;
  icon?: ReactNode;
  onChangeAmount: (delta: number) => void;
};

export function ExpenseCard({
  title,
  amount,
  currency = "$",
  icon,
  onChangeAmount,
}: ExpenseCardProps) {

  return (
    <div className={styles.card}>
      <div className={styles.category}>
        {icon && (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        )}
        <div>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.status}>
            {amount > 0 ? "Has expenses" : "No expenses"}
          </p>
        </div>
      </div>

      <div className={styles.controls}>
        <button
          onClick={() => onChangeAmount(-10)}
          className={styles.button}
          type="button"
          aria-label={`Decrease expenses for ${title}`}
          // disabled={currentAmount === 0}
        >
          <Minus size={16} aria-hidden="true" />
        </button>
        <p className={styles.amount}>
          {currency}
          {amount}
        </p>
        <button
          onClick={() => onChangeAmount(10)}
          className={styles.button}
          type="button"
          aria-label={`Increase expenses for ${title}`}
        >
          <Plus size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

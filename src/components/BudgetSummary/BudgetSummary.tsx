import { Section } from "../Section/Section";
import { Notification } from "../Notification/Notification";
import { BudgetSummaryStatCard } from "./BudgetSummaryStatCard/BudgetSummaryStatCard";
import { ResetButton } from "../ResetButton/ResetButton";
import styles from "./BudgetSummary.module.css";

type BudgetSummaryProps = {
  expenses: number;
  onResetExpense: ()=> void;
}

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
});

export function BudgetSummary({expenses = 0, onResetExpense}: BudgetSummaryProps) {
  const budget = 1000;
  const remainingBudget = budget - expenses;
  const budgetUsed = (expenses / budget) * 100;

  return (
    <Section title="Budget summary">
      <div className={styles.stats}>
        <BudgetSummaryStatCard
          title="Monthly budget"
          value={dollars.format(budget)}
          variant="blue"
        />
        <BudgetSummaryStatCard
          title="Total expenses"
          value={dollars.format(expenses)}
          variant="orange"
        />
        <BudgetSummaryStatCard
          title="Remaining budget"
          value={dollars.format(remainingBudget)}
          variant={remainingBudget >= 0 ? "green" : "red"}
        />
        <BudgetSummaryStatCard
          title="Budget used"
          value={`${budgetUsed}%`}
          variant="purple"
        />
      </div>

      <div className={styles.usage}>
        <label className={styles.progressLabel} htmlFor="budget-progress">
          Budget usage
        </label>
        <progress
          className={styles.progress}
          id="budget-progress"
          value={expenses}
          max={budget}
        />
      </div>

      <div className={styles.actions}>
        <Notification budget={budget} expenses={expenses} />
        {expenses > 0 && <ResetButton onClick={onResetExpense} />}
      </div>
    </Section>
  );
}

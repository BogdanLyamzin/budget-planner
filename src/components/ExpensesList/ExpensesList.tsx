import { Bus, Gamepad2, Package, ShoppingBasket } from "lucide-react";
import type { ReactNode } from "react";
import { Section } from "../Section/Section";
import { ExpenseCard } from "./ExpenseCard/ExpenseCard";

import type { Expense } from "../../types/budget";

import styles from "./ExpensesList.module.css";

type ExpenseListProps = {
  list: Expense[];
  onChangeExpense: (title: string, delta: number) => void;
}

const categoryIcons: Record<number, ReactNode> = {
  1: <ShoppingBasket size={20} />,
  2: <Bus size={20} />,
  3: <Gamepad2 size={20} />,
  4: <Package size={20} />,
};

export function ExpensesList({list, onChangeExpense} : ExpenseListProps) {
  const elements = list.map((expense) => (
    <li key={expense.id}>
      <ExpenseCard
        title={expense.title}
        amount={expense.amount}
        icon={categoryIcons[expense.id]}
        onChangeAmount={(delta: number)=> onChangeExpense(expense.title, delta)}
      />
    </li>
  ));

  return (
    <Section title="Expenses">
      <ul className={styles.list}>{elements}</ul>
    </Section>
  );
}

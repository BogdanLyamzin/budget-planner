import clsx from "clsx";
import { CircleCheck, Info, TriangleAlert } from "lucide-react";
import styles from "./Notification.module.css";

type NotificationProps = {
  budget: number;
  expenses: number;
};

export function Notification({ budget, expenses }: NotificationProps) {
  if (expenses === 0) {
    return (
      <p className={clsx(styles.notification, styles.info)}>
        <Info size={18} aria-hidden="true" />
        No expenses yet
      </p>
    );
  }

  if (expenses > budget) {
    return (
      <p className={clsx(styles.notification, styles.warning)}>
        <TriangleAlert size={18} aria-hidden="true" />
        Budget exceeded!
      </p>
    );
  }

  return (
    <p className={clsx(styles.notification, styles.success)}>
      <CircleCheck size={18} aria-hidden="true" />
      You are within your budget
    </p>
  );
}

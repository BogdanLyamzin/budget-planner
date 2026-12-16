import { RotateCcw } from "lucide-react";
import styles from "./ResetButton.module.css";

type ResetButtonProps = {
  onClick: ()=> void;
}

export function ResetButton({onClick}: ResetButtonProps) {
  return (
    <button onClick={onClick} className={styles.button} type="button">
      <RotateCcw size={16} aria-hidden="true" />
      Reset expenses
    </button>
  );
}

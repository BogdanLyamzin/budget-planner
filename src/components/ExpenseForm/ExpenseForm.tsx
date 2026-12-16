import { useState, useId, type ChangeEvent } from "react";

type ExpenseType = {
  amount: number;
  category: string;
};

type ExpenseFormProps = {
  expenses: number;
  onSubmit: (expense: ExpenseType) => void;
};

export function ExpenseForm({ expenses, onSubmit }: ExpenseFormProps) {
  const [amount, setAmount] = useState("");

  const amountId = useId();

  const handleSubmit = (formData: FormData) => {
    const category = formData.get("category");
    const amount = Number(formData.get("amount"));

    if (typeof category !== "string") {
      throw new Error("Category must be selected");
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("amount must be positive finite number");
    }
    onSubmit({ category, amount });
    setAmount("");
  };

  const handleAmountChange = (event: ChangeEvent<HTMLInputElement>) => {
    setAmount(event.currentTarget.value);
  };

  return (
    <form action={handleSubmit}>
      <label htmlFor={amountId}>Amount ($)</label>
      <input
        onChange={handleAmountChange}
        type="number"
        name="amount"
        id={amountId}
        placeholder="Amount"
      />
      <select name="category" id="" defaultValue="food">
        <option value="food">Food</option>
        <option value="transport">Transport</option>
        <option value="entertaiment">Entertaiment</option>
        <option value="other">Other</option>
      </select>
      <button type="submit">Add expense</button>
      <p>Total after adding expense: {expenses + Number(amount)} $</p>
    </form>
  );
}

export const initialAmounts = {
  food: 150,
  transport: 50,
  entertaiment: 50,
  other: 150,
};

export type ExpenseCategory = keyof typeof initialAmounts;

export const resetAmounts: typeof initialAmounts = {
  food: 0,
  transport: 0,
  entertaiment: 0,
  other: 0,
};

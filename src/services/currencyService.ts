import type { ExchangeRate } from "../types/currency";

const apiUrl = import.meta.env.VITE_CURRENCY_API_URL;

export async function fetchExchangeRate(
  currency: string,
): Promise<ExchangeRate> {
  const response = await fetch(`${apiUrl}/rate/USD/${currency}`);
  if (!response.ok) {
    throw new Error("Failed fetch exchange rate");
  }

  const data = await response.json();

  return data;
}

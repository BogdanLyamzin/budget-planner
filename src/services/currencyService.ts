import type { ExchangeRate } from "../types/currency";

const base_url = "https://api.frankfurter.dev/v2";

export async function fetchExchangeRate(
  currency: string,
): Promise<ExchangeRate> {
  const response = await fetch(`${base_url}/rate/USD/${currency}`);
  if (!response.ok) {
    throw new Error("Failed fetch exchange rate");
  }

  const data = await response.json();

  return data;
}

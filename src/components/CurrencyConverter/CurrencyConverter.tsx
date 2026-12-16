import { useState } from "react";

import { Section } from "../Section/Section";

import { fetchExchangeRate } from "../../services/currencyService";

import type { ExchangeRate } from "@/types/currency";

type CurrencyConverterProps = {
  expenses: number;
};

export function CurrencyConverter({ expenses }: CurrencyConverterProps) {
  const [exchangeRate, setExchangeRate] = useState<ExchangeRate | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  const handleConvert = async (formData: FormData) => {
    const currency = formData.get("currency");
    if (typeof currency !== "string") {
      return;
    }
    try {
      setIsLoading(true);
      setExchangeRate(null);
      setIsError(false);
      const data = await fetchExchangeRate(currency);
      setExchangeRate(data);
    } catch {
        setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Section title="Currency converter">
      <form action={handleConvert}>
        <select name="currency">
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
          <option value="PLN">PLN</option>
          <option value="UAH">UAH</option>
        </select>
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Converting..." : "Convert"}
        </button>

        {isError && <p>Falied to fetch exchange rate</p>}

        {exchangeRate && (
          <p>
            Converted expenses: {(expenses * exchangeRate.rate).toFixed(2)}{" "}
            {exchangeRate.quote}
          </p>
        )}
      </form>
    </Section>
  );
}

import { useState } from "react";

import { CurrencyForm } from "../CurrencyForm/CurrencyForm";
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

  const handleConvert = async (currency: string) => {
    let timeoutId: number | undefined;

    try {
      setIsLoading(true);
      setExchangeRate(null);
      setIsError(false);

      const requestTimeout = new Promise<never>((_, reject) => {
        timeoutId = window.setTimeout(() => {
          reject(new Error("Exchange rate request timed out"));
        }, 10_000);
      });
      const data = await Promise.race([fetchExchangeRate(currency), requestTimeout]);
      setExchangeRate(data);
    } catch {
      setIsError(true);
    } finally {
      window.clearTimeout(timeoutId);
      setIsLoading(false);
    }
  };

  return (
    <Section title="Currency converter">
      <CurrencyForm onConvert={handleConvert} isLoading={isLoading} />

      {isError && <p>Failed to fetch exchange rate. Try again.</p>}

      {exchangeRate && (
        <p>
          Converted expenses: {(expenses * exchangeRate.rate).toFixed(2)}{" "}
          {exchangeRate.quote}
        </p>
      )}
    </Section>
  );
}

type CurrencyFormProps = {
  onConvert: (currency: string) => void;
  isLoading: boolean;
};

export function CurrencyForm({ onConvert, isLoading }: CurrencyFormProps) {
  const handleFormSubmit = (formData: FormData) => {
    const currency = formData.get("currency");
    if (typeof currency !== "string") {
      return;
    }

    onConvert(currency);
  };

  return (
    <form action={handleFormSubmit}>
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
    </form>
  );
}

import { useState } from "react";
import { fetchRates } from "../services/api";
import { Currency } from "../types";

export default function Converter() {
  const [amount, setAmount] = useState(1);
const [from, setFrom] = useState<Currency>(Currency.USD);
const [to, setTo] = useState<Currency>(Currency.EUR);
  const [result, setResult] = useState<number | null>(null);

async function handleConvert() {
  try {
    const data = await fetchRates(from);

    if (!data.rates) {
      throw new Error("No rates found in response");
    }

    const rate = data.rates[to];
    if (rate === undefined) {
      throw new Error(`Rate for currency ${to} not found`);
    }

    setResult(amount * rate);
  } catch (e) {
    console.error("Error fetching rates:", e);
  }
}


  return (
    <div className="max-w-md mx-auto p-6 bg-gray-50 rounded-lg shadow-md font-sans">
      <div className="flex gap-4 mb-4 items-center">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="flex-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          min={0}
        />
        <select
          value={from}
          onChange={(e) => setFrom(e.target.value as Currency)}
          className="flex-1 p-2 border border-gray-300 rounded bg-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {Object.values(Currency).map((cur) => (
            <option key={cur} value={cur}>
              {cur}
            </option>
          ))}
        </select>
        <select
          value={to}
          onChange={(e) => setTo(e.target.value as Currency)}
          className="flex-1 p-2 border border-gray-300 rounded bg-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {Object.values(Currency).map((cur) => (
            <option key={cur} value={cur}>
              {cur}
            </option>
          ))}
        </select>
      </div>
      <button
        onClick={handleConvert}
        className="w-full py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition-colors"
      >
        Convert
      </button>
      {result !== null && (
        <p className="mt-4 text-lg font-medium text-gray-700">
          Result: {result.toFixed(2)}
        </p>
      )}
    </div>
  );
}

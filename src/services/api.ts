import type { IApiResponse } from "../types";

const HARDCODED_RATES: IApiResponse = {
  base: "USD",
  date: "2025-08-10",
  rates: {
    EUR: 0.92,
    GBP: 0.81,
    UAH: 42,
    USD: 1,
  },
};

export async function fetchRates(base: string): Promise<IApiResponse> {
  // Імітуємо асинхронний запит
  return new Promise((resolve) => {
    // Якщо база не USD, робимо елементарне перерахування курсів:
    if (base === HARDCODED_RATES.base) {
      resolve(HARDCODED_RATES);
    } else {
      // Перевіряємо чи є курс від base до USD
      const baseRate = HARDCODED_RATES.rates[base];
      if (!baseRate) {
        throw new Error(`Currency ${base} not supported in hardcoded data`);
      }
      // Перерахунок курсів від base валюти
      const adjustedRates: Record<string, number> = {};
      for (const [cur, rate] of Object.entries(HARDCODED_RATES.rates)) {
        adjustedRates[cur] = rate / baseRate;
      }
      resolve({
        base,
        date: HARDCODED_RATES.date,
        rates: adjustedRates,
      });
    }
  });
}

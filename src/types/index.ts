export interface IConversionRecord{
    date: string;
    from: string;
    to: string;
    amount: number;
    result: number;
}

export interface IApiResponse {
    base: string,
    rates: Record<string, number>;
    date: string;
}

export const Currency = {
  USD: "USD",
  EUR: "EUR",
  GBP: "GBP",
  UAH: "UAH",
} as const;

export type Currency = (typeof Currency)[keyof typeof Currency];

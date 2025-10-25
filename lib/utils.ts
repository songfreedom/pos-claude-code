import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number | string): string {
  const num = typeof amount === "string" ? parseFloat(amount) : amount;
  return new Intl.NumberFormat("lo-LA", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(num) + " ₭";
}

export function formatNumber(value: number | string, decimals: number = 2): string {
  const num = typeof value === "string" ? parseFloat(value) : value;
  return new Intl.NumberFormat("lo-LA", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  }).format(num);
}

export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("lo-LA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
}

export function formatDateTime(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("lo-LA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

// Parse barcode from weight scale
// Format: [Prefix 2 digits][Product Code 5 digits][Weight/Price 5 digits][Check digit 1 digit]
export function parseWeightBarcode(barcode: string) {
  if (barcode.length !== 13) return null;

  const prefix = barcode.substring(0, 2);
  const productCode = barcode.substring(2, 7);
  const weightOrPrice = barcode.substring(7, 12);
  const checkDigit = barcode.substring(12, 13);

  // Prefix 20-29 = weight in grams
  // Prefix 21 = weight in kg (with 3 decimals)
  const isWeight = ["20", "21", "22", "23", "24", "25", "26", "27", "28", "29"].includes(prefix);

  if (!isWeight) return null;

  let weight = 0;
  if (prefix === "21") {
    // Weight in kg with 3 decimals (e.g., 01234 = 1.234 kg)
    weight = parseInt(weightOrPrice) / 1000;
  } else if (prefix === "20") {
    // Weight in grams (e.g., 01234 = 1234 grams = 1.234 kg)
    weight = parseInt(weightOrPrice) / 1000;
  }

  return {
    productCode,
    weight,
    unit: "KG",
  };
}

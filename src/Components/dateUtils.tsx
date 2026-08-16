export function getTodayFormatted(): string {
  return new Intl.DateTimeFormat("fa-IR-u-nu-latn", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function getCurrentYearMonth(): { year: number; month: number } {
  const parts = new Intl.DateTimeFormat("fa-IR-u-nu-latn", {
    year: "numeric",
    month: "numeric",
  }).formatToParts(new Date());

  return {
    year: Number(parts.find((p) => p.type === "year")?.value),
    month: Number(parts.find((p) => p.type === "month")?.value),
  };
}

export const persianMonths = [
  "فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور",
  "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند",
];

export function getLastNMonths(n: number): { year: number; month: number }[] {
  const { year: currentYear, month: currentMonth } = getCurrentYearMonth();
  const result: { year: number; month: number }[] = [];

  for (let i = n - 1; i >= 0; i--) {
    let month = currentMonth - i;
    let year = currentYear;
    if (month <= 0) {
      month += 12;
      year -= 1;
    }
    result.push({ year, month });
  }

  return result;
}
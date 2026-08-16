import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts";
import { useTransactions } from "./TransactionsContext";
import { getLastNMonths, persianMonths } from "./dateUtils";

const legendItems = [
  { name: "درآمد", color: "#22C55E" },
  { name: "هزینه", color: "#EF4444" },
];

function CustomLegend() {
  return (
    <div className="flex items-center justify-center gap-4" dir="rtl">
      {legendItems.map((item) => (
        <div key={item.name} className="flex items-center gap-1">
          <span
            className="w-2.5 h-2.5 rounded-sm"
            style={{ backgroundColor: item.color }}
          />
          <span className="text-white text-xs">{item.name}</span>
        </div>
      ))}
    </div>
  );
}

export default function IncomeExpenseChart() {
  const { transactions } = useTransactions();

  const lastThreeMonths = getLastNMonths(3);

  const chartData = lastThreeMonths.map(({ year, month }) => {
    const monthTransactions = transactions.filter((t) => {
      const [tYear, tMonth] = t.date.split("/").map(Number);
      return tYear === year && tMonth === month;
    });

    const income = monthTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const expense = monthTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      month: persianMonths[month - 1],
      income,
      expense,
    };
  });

  return (
    <div className="w-full lg:w-1/2 h-[220px] flex flex-col gap-2">
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={chartData}>
          <XAxis dataKey="month" stroke="#fff" fontSize={12} />
          <YAxis stroke="#fff" fontSize={12} />
          <Bar
            dataKey="income"
            fill="#22C55E"
            name="درآمد"
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="expense"
            fill="#EF4444"
            name="هزینه"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
      <CustomLegend />
    </div>
  );
}

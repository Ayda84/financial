import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { useTransactions } from "./TransactionsContext";

const COLORS = ["#3B82F6", "#EF4444", "#22C55E", "#F97316", "#A855F7", "#EC4899"];

export default function CategoryPieChart() {
  const { transactions } = useTransactions();

  const categoryTotals = transactions.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(categoryTotals).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="w-full lg:w-1/2 h-[220px] flex items-center justify-center gap-4">
      <ResponsiveContainer width="60%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={45}
            outerRadius={70}
            paddingAngle={3}
          >
            {chartData.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="flex flex-col gap-2" dir="rtl">
        {chartData.map((item, index) => (
          <div key={item.name} className="flex items-center gap-1">
            <span
              className="w-2.5 h-2.5 rounded-sm"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <span className="text-white text-xs">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
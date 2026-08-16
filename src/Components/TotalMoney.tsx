import { getCurrentYearMonth } from "./dateUtils";
import { useTransactions } from "./TransactionsContext";

export default function TotalMoney() {
  const { transactions } = useTransactions();
  const { year: currentYear, month: currentMonth } = getCurrentYearMonth();

  const isCurrentMonth = (date: string) => {
    const [year, month] = date.split("/").map(Number);
    return year === currentYear && month === currentMonth;
  };

  const incomeMonth = transactions
    .filter((t) => t.type === "income" && isCurrentMonth(t.date))
    .reduce((sum, t) => sum + t.amount, 0);

  const expenseMonth = transactions
    .filter((t) => t.type === "expense" && isCurrentMonth(t.date))
    .reduce((sum, t) => sum + t.amount, 0);

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const mainmoney = totalIncome - totalExpense;

  return (
    <div>
      <div className="flex flex-col items-center justify-center mt-7 mb-2">
        <div className="flex flex-col items-center justify-center bg-bgitem/70 md:w-[600px] w-[350px] rounded-[14px] pb-5 border-2 border-gray-700">
          <div className="flex flex-row items-center justify-center p-7 gap-2">
            <p className="text-four font-bold">موجودی کل :</p>
            <div className="flex flex-row items-center justify-center font-bold text-white gap-2">
              <p className="md:text-[24px]">{mainmoney.toLocaleString("fa-IR")}</p>
              <p>تومان</p>
            </div>
          </div>
          <div className="flex md:flex-row flex-col items-center justify-center p-2 gap-4">
            <div className="flex flex-col items-start justify-start gap-2 w-[250px] p-2 border-1 border-gray-500 rounded-[12px] bg-black/50 ">
              <p className="text-gray-500 text-[10px]">ورودی(ماه)</p>
              <div className="flex flex-row items-center justify-center gap-1 font-bold text-secondary">
                <p>+</p>
                <p>{incomeMonth.toLocaleString("fa-IR")}</p>
              </div>
            </div>
            <div className="flex flex-col items-start justify-start gap-2 w-[250px] p-2 border-1 border-gray-500 rounded-[12px] bg-black/50 ">
              <p className="text-gray-500 text-[10px]">خروجی(ماه)</p>
              <div className="flex flex-row items-center justify-center gap-1 font-bold text-accent">
                <p>-</p>
                <p>{expenseMonth.toLocaleString("fa-IR")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import CategoryPieChart from "./CategoryPieChart";
import IncomeExpenseChart from "./IncomeExpenseChart";
import moneyGif from "../images/Money/money.gif";

export default function ChartsSection() {
  return (
    <div className="mr-10 mt-7 flex flex-row items-center justify-center gap-10">
      <div className="md:w-[850px] w-[350px] bg-bgitem/70 rounded-xl p-4 flex flex-col lg:flex-row gap-4">
        <IncomeExpenseChart />
        <CategoryPieChart />
      </div>
      <div>
        <img src={moneyGif} alt="money" className="w-[400px] h-[240px] rounded-2xl md:flex hidden" />
      </div>
    </div>
  );
}
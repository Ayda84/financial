import ChartsSection from "./ChartsSection";
import Footer from "./Footer";
import MainTransaction from "./MainTransaction";
import Menu from "./Menu";
import TodayDate from "./TodayDate";
import TotalMoney from "./TotalMoney";
import TransactionSection from "./TransactionSection";

export default function HomePage() {
  return (
    <>
      <Menu />
      <TodayDate />
      <TotalMoney />
      <ChartsSection />
      <MainTransaction />
      <TransactionSection />
      <Footer />
    </>
  );
}

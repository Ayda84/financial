import TransactionForm from "./TransactionForm";
import TransactionsTable from "./TransactionsTable";

export default function TransactionSection() {
  return (
    <div className=" flex md:flex-row flex-col gap-8 items-center justify-center mb-10">
      <TransactionsTable />
      <TransactionForm />
    </div>
  );
}

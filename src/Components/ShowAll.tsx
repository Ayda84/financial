import { useState } from "react";
import { useTransactions } from "./TransactionsContext";
import type { Transaction } from "./types";
import EditButton from "./EditButton";
import DeleteButton from "./DeleteButton";
import EditTransactionModal from "./EditTransactionModal";
import DeleteConfirmModal from "./DeleteConfirmModal";
import { Link } from "react-router-dom";

function dateToNumber(date: string): number {
  const [year, month, day] = date.split("/").map(Number);
  return year * 10000 + month * 100 + day;
}

export default function ShowAll() {
  const { transactions, deleteTransaction, updateTransaction } =
    useTransactions();

  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [editTarget, setEditTarget] = useState<Transaction | null>(null);

  const sortedTransactions = [...transactions].sort(
    (a, b) => dateToNumber(b.date) - dateToNumber(a.date)
  );

  const handleConfirmDelete = () => {
    if (deleteTarget) {
      deleteTransaction(deleteTarget);
      setDeleteTarget(null);
    }
  };

  const handleSaveEdit = (updated: Omit<Transaction, "id">) => {
    if (editTarget) {
      updateTransaction(editTarget.id, updated);
      setEditTarget(null);
    }
  };

  return (
    <>
    <Link to="/">
     <button className="text-white px-4 py-2 text-[13px] border border-secondary m-6 cursor-pointer">بازگشت به صفحه قبل</button>
    </Link>
      <div
        className="md:w-[1000px] w-[380px] bg-bgitem/70 rounded-xl p-6 mx-auto mt-4 mb-8"
        dir="rtl"
      >
        <h2 className="text-white font-bold mb-6 md:text-[16px] text-[12px]">همه‌ی تراکنش‌ها</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="border-b-2 border-accent/50">
                <th className="text-white/70 font-normal md:py-3 px-2 py-4">تاریخ</th>
                <th className="text-white/70 font-normal md:py-3 px-2 py-4">عنوان</th>
                <th className="text-white/70 font-normal md:py-3 px-2 py-4">دسته</th>
                <th className="text-white/70 font-normal md:py-3 px-2 py-4">نوع</th>
                <th className="text-white/70 font-normal md:py-3 px-2 py-4">مبلغ</th>
                <th className="text-white/70 font-normal md:py-3 px-2 py-4">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {sortedTransactions.map((t) => (
                <tr key={t.id} className="border-b border-white/5">
                  <td className="py-4 px-2 text-[9px] md:text-[16px] text-white">{t.date}</td>
                  <td className="py-4 px-2 text-white md:text-[13px] text-[9px]">
                    {t.title}
                  </td>
                  <td className="py-4 px-2 text-white md:text-[13px] text-[8px]">
                    {t.category}
                  </td>
                  <td
                    className={`py-4 px-2 font-medium md:text-[14px] text-[8px] ${
                      t.type === "income" ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {t.type === "income" ? "درآمد" : "هزینه"}
                  </td>
                  <td
                    className={`py-4 px-2 font-medium md:text-[14px] text-[8px] ${
                      t.type === "income" ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {t.type === "income" ? "+" : "-"}
                    {t.amount.toLocaleString("fa-IR")}
                  </td>
                  <td className="py-4 px-2">
                    <div className="flex gap-3">
                      <EditButton onClick={() => setEditTarget(t)} />
                      <DeleteButton onClick={() => setDeleteTarget(t.id)} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <DeleteConfirmModal
          isOpen={deleteTarget !== null}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />

        <EditTransactionModal
          isOpen={editTarget !== null}
          transaction={editTarget}
          onSave={handleSaveEdit}
          onCancel={() => setEditTarget(null)}
        />
      </div>
    </>
  );
}

import { useEffect, useState } from "react";
import DeleteButton from "./DeleteButton";
import EditButton from "./EditButton";
import { useTransactions } from "./TransactionsContext";
import type { Transaction } from "./types";
import { Link } from "react-router-dom";
import FilterButton from "./FilterButton";
import FilterModal from "./FilterModal";
import DeleteConfirmModal from "./DeleteConfirmModal";
import EditTransactionModal from "./EditTransactionModal";

function dateToNumber(date: string): number {
  const [year, month, day] = date.split("/").map(Number);
  return year * 10000 + month * 100 + day;
}

export default function Table() {
  const { transactions, deleteTransaction, updateTransaction } =
    useTransactions();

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

  const [filterType, setFilterType] = useState<"type" | "category" | null>(
    () => {
      const saved = localStorage.getItem("filterType");
      return saved ? (JSON.parse(saved) as "type") || "category" : null;
    }
  );
  const [filterValue, setFilterValue] = useState<string>(() => {
    return localStorage.getItem("filterValue") || "";
  });

  const sortedTransactions = [...transactions].sort(
    (a, b) => dateToNumber(b.date) - dateToNumber(a.date)
  );

  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [editTarget, setEditTarget] = useState<Transaction | null>(null);

  const displayedTransactions = filterValue
    ? sortedTransactions.filter((t) =>
        filterType === "category"
          ? t.category === filterValue
          : t.type === filterValue
      )
    : sortedTransactions.slice(0, 6);

  useEffect(() => {
    if (filterType) {
      localStorage.setItem("filterType", JSON.stringify(filterType));
    } else {
      localStorage.removeItem("filterType");
    }
  }, [filterType]);

  useEffect(() => {
    localStorage.setItem("filterValue", filterValue);
  }, [filterValue]);

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white font-bold md:text-[16px] text-[12px]">تراکنش های اخیر</h2>
        <div className="flex md:flex-row flex-col items-center justify-center gap-2">
          <FilterButton onClick={() => setIsFilterModalOpen(true)} />

          {filterValue && (
            <button
              onClick={() => {
                setFilterType(null);
                setFilterValue("");
              }}
              className="bg-accent text-white cursor-pointer md:px-2 md:py-1 md:text-[13px] border border-white/30 hover:bg-accent/60 transition-colors duration-300 text-[10px] px-1 py-2"
            >
              حذف فیلتر
            </button>
          )}

          <Link
            to="/transactions"
            className="bg-transparent border border-white/30 md:px-2 md:py-1 text-white cursor-pointer hover:text-four transition-colors duration-300 md:text-[13px] text-[10px] px-1 py-2 "
          >
            مشاهده همه
          </Link>
        </div>
      </div>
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
            {displayedTransactions.map((t) => (
              <tr key={t.id} className="border-b border-white/5 ">
                <td className="py-4 px-2 text-white text-[9px] md:text-[16px]">{t.date}</td>
                <td className="py-4 px-2 text-white md:text-[13px] text-[9px]">{t.title}</td>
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

      <FilterModal
        isOpen={isFilterModalOpen}
        onApply={(type, value) => {
          setFilterType(type);
          setFilterValue(value);
          setIsFilterModalOpen(false);
        }}
        onClose={() => setIsFilterModalOpen(false)}
      />
    </>
  );
}

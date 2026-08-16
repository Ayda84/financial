import { useEffect, useState } from "react";
import type { Transaction } from "./types";

interface EditTransactionModalProps {
  isOpen: boolean;
  transaction: Transaction | null;
  onSave: (updated: Omit<Transaction, "id">) => void;
  onCancel: () => void;
}

export default function EditTransactionModal({
  isOpen,
  transaction,
  onSave,
  onCancel,
}: EditTransactionModalProps) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("income");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (transaction) {
      setTitle(transaction.title);
      setAmount(transaction.amount.toLocaleString("en-US"));
      setType(transaction.type);
      setCategory(transaction.category);
      setDate(transaction.date);
    }
  }, [transaction]);

  if (!isOpen || !transaction) return null;

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/,/g, "").replace(/\D/g, "");
    if (rawValue === "") {
      setAmount("");
      return;
    }
    setAmount(Number(rawValue).toLocaleString("en-US"));
  };

  const handleSave = () => {
    if (!title || !amount || !type || !category || !date) {
      alert("لطفاً همه فیلدها رو پر کن");
      return;
    }
    onSave({
      title,
      amount: Number(amount.replace(/,/g, "")),
      type,
      category,
      date,
    });
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
        dir="rtl"
      >
        <div className="bg-bgitem border border-white/10 rounded-xl p-6 w-[400px]">
          <h3 className="text-white font-bold mb-6">ویرایش تراکنش</h3>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-white/70 text-sm">عنوان</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 outline-none focus:border-secondary transition"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-white/70 text-sm">مبلغ (تومان)</label>
              <input
                type="text"
                inputMode="numeric"
                value={amount}
                onChange={handleAmountChange}
                className="bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 outline-none focus:border-secondary transition"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-white/70 text-sm">نوع</label>
              <select
                value={type}
                onChange={(e) =>
                  setType(e.target.value as "income" | "expense")
                }
                className="bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 outline-none focus:border-secondary transition"
              >
                <option value="income" className="bg-bgitem">
                  درآمد
                </option>
                <option value="expense" className="bg-bgitem">
                  هزینه
                </option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-white/70 text-sm">دسته‌بندی</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 outline-none focus:border-secondary transition"
              >
                <option value="مسکن" className="bg-bgitem">
                  مسکن
                </option>
                <option value="غذا" className="bg-bgitem">
                  غذا
                </option>
                <option value="تفریح" className="bg-bgitem">
                  تفریح
                </option>
                <option value="آموزش" className="bg-bgitem">
                  آموزش
                </option>
                <option value="حقوق" className="bg-bgitem">
                  حقوق
                </option>
                <option value="سایر" className="bg-bgitem">
                  سایر
                </option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-white/70 text-sm">تاریخ</label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="1405/04/20"
                className="bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 outline-none focus:border-secondary transition"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-7">
            <button
              onClick={handleSave}
              className="flex-1 py-2 rounded-lg bg-primary text-white hover:bg-secondary transition"
            >
              ذخیره تغییرات
            </button>
            <button
              onClick={onCancel}
              className="flex-1 py-2 rounded-lg border border-white/30 text-white hover:bg-white/10 transition"
            >
              انصراف
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

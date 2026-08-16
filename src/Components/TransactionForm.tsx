import { useState } from "react";
import PersianDateSelect from "./PersianDateSelect";
import { useTransactions } from "./TransactionsContext";

export default function TransactionForm() {
  const { addTransaction } = useTransactions();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/,/g, "").replace(/\D/g, "");
    if (rawValue === "") {
      setAmount("");
      return;
    }
    setAmount(Number(rawValue).toLocaleString("en-US"));
  };

  const handleSubmit = () => {
    if (!title || !amount || !type || !category || !date) {
      alert("لطفاً همه فیلدها رو پر کن");
      return;
    }

    addTransaction({
      title,
      amount: Number(amount.replace(/,/g, "")),
      type: type as "income" | "expense",
      category,
      date,
    });

    setTitle("");
    setAmount("");
    setType("");
    setCategory("");
    setDate("");
  };

  return (
    <div className="md:w-[450px] w-[350px] bg-bgitem/70 rounded-xl p-6 mb-2" dir="rtl">
      <h2 className="text-white font-bold mb-6">افزودن تراکنش جدید</h2>

      <div className="flex flex-col gap-2">
        <label className="text-white/70">عنوان</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 outline-none focus:border-secondary transition"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-white/70 mt-4">مبلغ(تومان)</label>
        <input
          type="text"
          inputMode="numeric"
          value={amount}
          onChange={handleAmountChange}
          className="bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 outline-none focus:border-secondary transition"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-white/70 mt-4">نوع</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 outline-none focus:border-secondary transition"
        >
          <option value="" className="bg-bgitem">انتخاب کنید</option>
          <option value="income" className="bg-bgitem">درآمد</option>
          <option value="expense" className="bg-bgitem">هزینه</option>
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-white/70 mt-4">دسته‌بندی</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-white/5 border border-white/10 text-white rounded-lg px-4 py-2 outline-none focus:border-secondary transition"
        >
          <option value="" className="bg-bgitem">انتخاب کنید</option>
          <option value="مسکن" className="bg-bgitem">مسکن</option>
          <option value="غذا" className="bg-bgitem">غذا</option>
          <option value="تفریح" className="bg-bgitem">تفریح</option>
          <option value="آموزش" className="bg-bgitem">آموزش</option>
          <option value="حقوق" className="bg-bgitem">حقوق</option>
          <option value="سایر" className="bg-bgitem">سایر</option>
        </select>
      </div>

      <PersianDateSelect onChange={setDate} />

      <button
        onClick={handleSubmit}
        className="w-full py-2 border border-secondary/70 mt-6 text-white rounded-xl bg-primary cursor-pointer hover:bg-transparent transition-colors duration-300"
      >
        ثبت تراکنش
      </button>
    </div>
  );
}
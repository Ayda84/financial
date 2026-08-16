import { useState, useEffect } from "react";

const persianMonths = [
  "فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور",
  "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند",
];

interface PersianDateSelectProps {
  onChange: (date: string) => void;
  resetTrigger?: boolean;
}

export default function PersianDateSelect({ onChange, resetTrigger }: PersianDateSelectProps) {
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  useEffect(() => {
    setDay("");
    setMonth("");
    setYear("");
  }, [resetTrigger]);

  const updateDate = (newDay: string, newMonth: string, newYear: string) => {
    if (newDay && newMonth && newYear) {
      onChange(`${newYear}/${newMonth}/${newDay}`);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-white/70 mt-4">تاریخ</label>
      <div className="flex gap-2">
        <select
          value={day}
          onChange={(e) => {
            setDay(e.target.value);
            updateDate(e.target.value, month, year);
          }}
          className="bg-white/5 border border-white/10 text-white rounded-lg px-2 py-2 outline-none focus:border-secondary transition flex-1"
        >
          <option value="" className="bg-bgitem">روز</option>
          {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
            <option key={d} value={d} className="bg-bgitem">{d}</option>
          ))}
        </select>

        <select
          value={month}
          onChange={(e) => {
            setMonth(e.target.value);
            updateDate(day, e.target.value, year);
          }}
          className="bg-white/5 border border-white/10 text-white rounded-lg px-2 py-2 outline-none focus:border-secondary transition flex-1"
        >
          <option value="" className="bg-bgitem">ماه</option>
          {persianMonths.map((m, i) => (
            <option key={i} value={i + 1} className="bg-bgitem">{m}</option>
          ))}
        </select>

        <select
          value={year}
          onChange={(e) => {
            setYear(e.target.value);
            updateDate(day, month, e.target.value);
          }}
          className="bg-white/5 border border-white/10 text-white rounded-lg px-2 py-2 outline-none focus:border-secondary transition flex-1"
        >
          <option value="" className="bg-bgitem">سال</option>
          {Array.from({ length: 10 }, (_, i) => 1405 - i).map((y) => (
            <option key={y} value={y} className="bg-bgitem">{y}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
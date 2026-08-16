import { useState } from "react";
import { IoCloseSharp } from "react-icons/io5";

interface FilterModalProps {
  isOpen: boolean;
  onApply: (type: "type" | "category", value: string) => void;
  onClose: () => void;
}

export default function FilterModal({
  isOpen,
  onApply,
  onClose,
}: FilterModalProps) {
  const [activeTab, setActiveTab] = useState<"category" | "type">("category");

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
        dir="rtl"
      >
        <div className="bg-bgitem border border-white/10 rounded-xl p-6 w-[350px]">
        <IoCloseSharp className="text-red-600 text-2xl cursor-pointer" onClick={onClose} />
          <div className="flex flex-row items-center justify-center gap-4">
            <button
              onClick={() => setActiveTab("category")}
              className={`px-8 py-1 border border-secondary rounded-[8px] text-white text-[14px] cursor-pointer ${
                activeTab === "category" ? "bg-secondary" : "bg-transparent"
              }`}
            >
              دسته
            </button>
            <button
              onClick={() => setActiveTab("type")}
              className={`px-8 py-1 border border-secondary rounded-[8px] text-white text-[14px] cursor-pointer ${
                activeTab === "type" ? "bg-secondary" : "bg-transparent"
              }`}
            >
              نوع
            </button>
          </div>
          <div className="flex flex-col items-center justify-center mt-6 gap-3">
            {activeTab === "category" ? (
              <>
                <button
                  className="w-[270px] py-2 text-white text-sm border border-accent rounded-[8px] cursor-pointer hover:bg-accent/60 transition-colors duration-300"
                  onClick={() => onApply("category", "مسکن")}
                >
                  مسکن
                </button>
                <button
                  className="w-[270px] py-2 text-white text-sm border border-accent rounded-[8px] cursor-pointer hover:bg-accent/60 transition-colors duration-300"
                  onClick={() => onApply("category", "غذا")}
                >
                  غذا
                </button>
                <button
                  className="w-[270px] py-2 text-white text-sm border border-accent rounded-[8px] cursor-pointer hover:bg-accent/60 transition-colors duration-300"
                  onClick={() => onApply("category", "تفریح")}
                >
                  تفریح
                </button>
                <button
                  className="w-[270px] py-2 text-white text-sm border border-accent rounded-[8px] cursor-pointer hover:bg-accent/60 transition-colors duration-300"
                  onClick={() => onApply("category", "آموزش")}
                >
                  آموزش
                </button>
                <button
                  className="w-[270px] py-2 text-white text-sm border border-accent rounded-[8px] cursor-pointer hover:bg-accent/60 transition-colors duration-300"
                  onClick={() => onApply("category", "حقوق")}
                >
                  حقوق
                </button>
                <button
                  className="w-[270px] py-2 text-white text-sm border border-accent rounded-[8px] cursor-pointer hover:bg-accent/60 transition-colors duration-300"
                  onClick={() => onApply("category", "سایر")}
                >
                  سایر
                </button>
              </>
            ) : (
              <>
                <button
                  className="w-[270px] py-2 text-white text-sm border border-accent rounded-[8px] cursor-pointer hover:bg-accent/60 transition-colors duration-300"
                  onClick={() => onApply("type", "expense")}
                >
                  هزینه
                </button>
                <button
                  className="w-[270px] py-2 text-white text-sm border border-accent rounded-[8px] cursor-pointer hover:bg-accent/60 transition-colors duration-300"
                  onClick={() => onApply("type", "income")}
                >
                  درآمد
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

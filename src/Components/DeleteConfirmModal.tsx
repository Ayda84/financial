interface DeleteConfirmModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteConfirmModal({
  isOpen,
  onConfirm,
  onCancel,
}: DeleteConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
        dir="rtl"
      >
        <div className="bg-bgitem border border-white/10 rounded-xl p-6 w-[350px]">
          <h3 className="text-white font-bold mb-3">حذف تراکنش</h3>
          <p className="text-white/70 text-[13px] mb-6 leading-6">
            آیا مطمئنی می‌خوای این تراکنش رو حذف کنی؟ این عمل قابل بازگشت نیست.
          </p>
          <div className="flex gap-3">
            <button
              onClick={onConfirm}
              className="flex-1 py-2 rounded-lg bg-accent text-white hover:bg-accent/80 transition cursor-pointer"
            >
              حذف کن
            </button>
            <button
              onClick={onCancel}
              className="flex-1 py-2 rounded-lg border border-white/30 text-white hover:bg-white/10 transition cursor-pointer"
            >
              انصراف
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

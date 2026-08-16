import { FaPhone } from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <div className="flex flex-col items-center justify-center border-t-2 border-primary/30 w-full mt-12">
        <div className="flex md:flex-row flex-col items-center justify-evenly md:gap-50 gap-4 mt-8 mb-4 w-full">
            <p className="text-primary font-bold">با چرتکه آمار سرمایه‌های زندگیتو داشته باش.</p>
            <div className="flex flex-row items-center justify-center gap-2 text-four">
              <FaPhone />
              <p>تلفن پشتیبانی: 44882211</p>
            </div>
        </div>
        <p className="text-gray-700 text-[12px] mt-4 mb-4">تمامی حقوق این وب‌سایت متعلق به شرکت چرتکه است.</p>
      </div>
    </>
  );
}

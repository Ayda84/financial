import { FcMoneyTransfer } from "react-icons/fc";

export default function Menu() {
  return (
    <div>
      <div className="flex flex-row items-center justify-evenly md:gap-[900px] gap-15 w-full mt-6 pb-4  border-b-2 border-primary/30">
        <h1 className="font-bold md:text-[20px] text-white">داشبورد مالی شخصی</h1>
        <div className="flex flex-row items-center justify-center gap-2">
          <p className="font-bold txet-[18px] text-white">چرتکه</p>
          <FcMoneyTransfer className="text-2xl" />
        </div>
      </div>
    </div>
  );
}

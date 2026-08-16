import { getTodayFormatted } from "./dateUtils";

export default function TodayDate() {
  const today = getTodayFormatted();
  return (
    <p className="text-four md:text-left text-center text-[18px] mt-4 md:ml-30" dir="ltr">
      {today}
    </p>
  );
}

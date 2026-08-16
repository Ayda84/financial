interface FilterButtonprops {
  onClick: () => void;
}

export default function FilterButton({ onClick }: FilterButtonprops) {
  return (
    <>
      <button className="bg-transparent border border-white/30 md:px-2 md:py-1 text-white cursor-pointer hover:text-four transition-colors duration-300 md:text-[13px] text-[10px] px-1 py-2" onClick={onClick}>
        فیلتر بر اساس دسته/نوع
      </button>
    </>
  );
}

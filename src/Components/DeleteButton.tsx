import { MdDelete } from "react-icons/md";

interface DeleteButtonProps  {
  onClick: () => void;
}

export default function DeleteButton({ onClick }: DeleteButtonProps ) {
  return (
    <>
      <button
        className="border border-accent p-1 cursor-pointer text-accent rounded-[8px] hover:bg-red-200 transition-colors duration-300"
        onClick={onClick}
      >
        <MdDelete />
      </button>
    </>
  );
}

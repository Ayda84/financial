import { MdEdit } from "react-icons/md";

interface EditButtonProps {
  onClick: () => void;
}

export default function EditButton({ onClick }: EditButtonProps) {
  return (
    <>
      <button
        className="border border-blue-500 p-1 cursor-pointer text-blue-500 rounded-[8px] hover:bg-blue-200 transition-colors duration-300"
        onClick={onClick}
      >
        <MdEdit />
      </button>
    </>
  );
}

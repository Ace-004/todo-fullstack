import { MdDelete } from "react-icons/md";
import { MdCheckCircleOutline } from "react-icons/md";

function TodoItem({
  id,
  todoName,
  todoDate,
  completed,
  onDeleteItem,
  onCompleteItem,
}) {
  return (
    <div
      className={`w-full rounded-lg shadow-sm p-4 flex items-center justify-between gap-4 ${
        completed ? "bg-slate-50" : "bg-white"
      }`}
    >
      <div className="flex-1">
        <p
          className={`font-medium ${
            completed ? "text-slate-400 line-through" : "text-slate-800"
          }`}
        >
          {todoName}
        </p>
        <p className="text-slate-400 text-sm mt-1">
          {todoDate || "No due date"}
        </p>
      </div>

      <div className="flex gap-2">
        {!completed && (
          <button
            type="button"
            onClick={() => onCompleteItem(id)}
            className="inline-flex items-center justify-center p-2 rounded-md bg-emerald-500 hover:bg-emerald-600 text-white"
            aria-label={`Complete ${todoName}`}
          >
            <MdCheckCircleOutline />
          </button>
        )}
        <button
          type="button"
          onClick={() => onDeleteItem(id)}
          className="inline-flex items-center justify-center p-2 rounded-md bg-red-500 hover:bg-red-600 text-white"
          aria-label={`Delete ${todoName}`}
        >
          <MdDelete />
        </button>
      </div>
    </div>
  );
}

export default TodoItem;

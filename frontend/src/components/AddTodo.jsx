import { useRef } from "react";
import { IoMdAddCircleOutline } from "react-icons/io";

function AddTodo({ onNewItem }) {
  // const [todoName,setTodoName]=useState('');
  // const [dueDate,setDueDate]= useState('');
  const todoNameElement = useRef();
  const todoDateElement = useRef();

  // const handleNameChange = (event) =>{
  //   setTodoName(event.target.value);
  //   // noOfClicks.current+=1;

  // }

  //  const handleDateChange = (event) =>{
  //   setDueDate(event.target.value);
  //   // console.log(noOfClicks.current);

  // }

  const handleAddBtnClicked = (event) => {
    // console.log(event);
    event.preventDefault();
    const todoName = todoNameElement.current.value;
    const dueDate = todoDateElement.current.value;
    todoNameElement.current.value = "";
    todoDateElement.current.value = "";

    onNewItem(todoName, dueDate);
    // setDueDate("");
    // setTodoName("");
  };

  return (
    <form
      onSubmit={handleAddBtnClicked}
      className="w-full flex gap-3 items-center bg-slate-50 p-4 rounded-lg shadow-sm"
    >
      <input
        ref={todoNameElement}
        type="text"
        placeholder="What do you want to do?"
        className="flex-1 px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-300"
      />

      <input
        ref={todoDateElement}
        type="date"
        className="w-44 px-3 py-3 rounded-lg border border-slate-200 bg-white focus:outline-none"
      />

      <button
        type="submit"
        className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-3 rounded-lg shadow"
        aria-label="Add todo"
      >
        <IoMdAddCircleOutline size={20} />
        <span className="hidden sm:inline">Add</span>
      </button>
    </form>
  );
}
export default AddTodo;

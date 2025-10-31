import AddTodo from "./components/AddTodo";
import AppName from "./components/AppName";
import TodoItems from "./components/TodoItemsContainer";
import "./index.css";
import { useEffect, useState } from "react";
import WelcomeMsg from "./components/welcomemsg";
import {
  addItemToServer,
  deleteItemFromServer,
  getItemFromServer,
  markItemCompleted,
} from "./services/itemService";

function App() {
  const initTodoItems = [];

  const [todoItems, setTodoItems] = useState(initTodoItems);

  useEffect(() => {
    getItemFromServer().then((loadInitialItems) => {
      setTodoItems(loadInitialItems);
    });
  }, []);

  const handleNewItems = async (itemName, itemDueDate) => {
    console.log(`new item added ${itemName} date ${itemDueDate}`);
    const item = await addItemToServer(itemName, itemDueDate);
    console.log(item);
    setTodoItems((currval) => {
      const newTodoItems = [...currval, item];
      return newTodoItems;
    });
  };

  const handleDeleteItem = async (id) => {
    const deletedId = await deleteItemFromServer(id);

    const newTodoItem = todoItems.filter((item) => item.id !== deletedId);
    setTodoItems(newTodoItem);
    console.log(`item deleted `);
  };

  const handleCompleteItem = async (id) => {
    const updatedItem = await markItemCompleted(id);
    setTodoItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, completed: true } : item
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-start justify-center py-12 px-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-6">
        <AppName />

        <AddTodo onNewItem={handleNewItems} />

        <WelcomeMsg todoItems={todoItems} />

        <TodoItems
          todoItems={todoItems}
          onDeleteItem={handleDeleteItem}
          onCompleteItem={handleCompleteItem}
        ></TodoItems>
      </div>
    </div>
  );
}

export default App;

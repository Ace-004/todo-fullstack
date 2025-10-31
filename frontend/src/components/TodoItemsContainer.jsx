import TodoItem from "./TodoItem";

const TodoItems = ({ todoItems, onDeleteItem, onCompleteItem }) => {
  const pendingItems = todoItems.filter((item) => !item.completed);
  const completedItems = todoItems.filter((item) => item.completed);

  if (todoItems.length === 0) {
    return (
      <div className="mt-6">
        <p className="text-center text-slate-500">
          No todos yet. Add something nice ✨
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      {/* Pending Items */}
      <div className="space-y-3">
        {pendingItems.map((item) => (
          <TodoItem
            key={item.id}
            id={item.id}
            todoName={item.name}
            todoDate={item.dueDate}
            completed={item.completed}
            onDeleteItem={onDeleteItem}
            onCompleteItem={onCompleteItem}
          />
        ))}
      </div>

      {/* Completed Items */}
      {completedItems.length > 0 && (
        <div className="mt-8">
          <h2 className="text-sm font-medium text-slate-500 mb-3">Completed</h2>
          <div className="space-y-3">
            {completedItems.map((item) => (
              <TodoItem
                key={item.id}
                id={item.id}
                todoName={item.name}
                todoDate={item.dueDate}
                completed={item.completed}
                onDeleteItem={onDeleteItem}
                onCompleteItem={onCompleteItem}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoItems;

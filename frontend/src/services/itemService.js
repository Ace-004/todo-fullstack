export const addItemToServer = async (task, date) => {
  const response = await fetch("http://localhost:3002/api/todo", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ task, date }),
  });
  const item = await response.json();
  // console.log('kkk',item);
  return mapItemFromServer(item);
};

export const getItemFromServer = async ()=>{
  const response = await fetch("http://localhost:3002/api/todo");
  const items = await response.json();
  return items.map(mapItemFromServer);
};

export const markItemCompleted = async (id) => {
  const response = await fetch(`http://localhost:3002/api/todo/${id}/completed`,{
    method:"PUT",
  });
  const item = await response.json();
  return mapItemFromServer(item);
};

export const deleteItemFromServer = async (id) => {
   await fetch(`http://localhost:3002/api/todo/${id}`,{
    method:"DELETE",
  });
  return id;
}


const mapItemFromServer = (serverItem) => {
  const formattedDate = serverItem.date ? new Date(serverItem.date).toISOString().split("T")[0] : "";
  return {
    id: serverItem._id,
    name: serverItem.task,
    dueDate: formattedDate,
    completed: serverItem.completed,
  };
};

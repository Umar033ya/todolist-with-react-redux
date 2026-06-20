import { useSelector, useDispatch } from "react-redux";
import { addTodo, deleteTodo, checkTodo, saveTodo}  from "./store/todoSlice"
import {useState} from 'react'
function App() {
  const state = useSelector((state) => state.todo);
  const dispatch = useDispatch();
  const [selectID, setSelectID] = useState(null);
  const [newTitle, setNewTitle] = useState("")
  const submitForm = (e) => {
    e.preventDefault();

    let inputValue = e.target[0].value;

    if (!inputValue) return;

    let todoObj = {
      id: Date.now(),
      title: inputValue,
      checked: false,
    };

    dispatch(addTodo(todoObj));

    e.target[0].value = "";
  };

  const editTodo = (id) => {
    setSelectID(id);
    console.log(selectID);
  
  }
 
  const saveTodoFunction = (id, title)=>{
    dispatch(saveTodo({
      id,title
    }))
    setSelectID(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 flex justify-center items-center p-5">

      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl p-8">


        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          📝 Todo App
        </h1>


        <form
          onSubmit={submitForm}
          className="flex gap-3 mb-8"
        >

          <input
            type="text"
            placeholder="Write a todo..."
            className="flex-1 border-2 border-gray-200 rounded-xl px-5 py-3 outline-none focus:border-blue-400"
          />

          <button
            className="bg-blue-600 text-white px-6 rounded-xl hover:bg-blue-700 transition font-semibold"
          >
            Add
          </button>

        </form>



        <div className="space-y-4">


        {state.list.length > 0 ? (

          state.list.map((item) => (

            <div
              key={item.id}
              className={`p-5 rounded-2xl border shadow-sm flex justify-between items-center transition
              ${item.checked ? "bg-green-50 border-green-300" : "bg-gray-50"}
              `}
            >


              <div className="flex items-center gap-3">

                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() =>
                    dispatch(checkTodo(item.id))
                  }
                  className="w-5 h-5 cursor-pointer"
                />


                <div>

                 {selectID === item.id ? (
                  <input type="text" defaultValue={item.title} className="border-2 border-gray-200 rounded-xl px-5 py-3 outline-none focus:border-blue-400"onChange={(e)=> setNewTitle(e.target.value)}/>
                 ) :(
                   <h3
                    className={`text-lg font-bold ${
                      item.checked 
                      ? "line-through text-gray-400"
                      : "text-gray-800"
                    }`}
                  >
                    {item.title}
                  </h3>
                 )
                }

                  <p className="text-xs text-gray-400">
                    ID: {item.id}
                  </p>


                  <span
                    className={`text-sm ${
                      item.checked
                      ? "text-green-600"
                      : "text-orange-500"
                    }`}
                  >
                    {item.checked ? "Completed" : "Pending"}
                  </span>

                </div>

              </div>



              <div className="flex gap-2">

               {selectID === item.id ? (
                <button
                 onClick={()=> saveTodoFunction(item.id, newTitle)}
                  className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-xl transition"
                >
                  ✏️ Save
                </button>
               ) :(
                <button
                onClick={() => editTodo(item.id)}
                  className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-xl transition"
                >
                  ✏️ Edit
                </button>
               )}
                


                <button
                  onClick={() =>
                    dispatch(deleteTodo(item.id))
                  }
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition"
                >
                  🗑 Delete
                </button>


              </div>


            </div>

          ))

        ) : (

          <div className="text-center py-10">

            <h2 className="text-xl text-gray-400">
              Todo list is empty 😴
            </h2>

          </div>

        )}

        </div>

      </div>

    </div>
  );
}

export default App;
import { useState, useEffect } from "react";
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";

import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Navbar from "./components/Navbar";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [Todo, setTodo] = useState("");
  const [showFinished, setshowFinished] = useState(true);
  const [Todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("Todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("Todos", JSON.stringify(Todos));
  }, [Todos]);
  const toggleFinished = (e) => {
    setshowFinished(!showFinished);
  };

  const handleEdit = (e, id) => {
    let Todo = Todos.filter((i) => i.id === id);
    setTodo(Todo[0].Todo);
    let newTodos = Todos.filter((item) => {
      return item.id !== id;
    });

    setTodos(newTodos);
  };

  const handleDelete = (e, id) => {
    let newTodos = Todos.filter((item) => {
      return item.id !== id;
    });

    setTodos(newTodos);
  };

  const handleSave = () => {
    setTodos([...Todos, { id: uuidv4(), Todo, isCompleted: false }]);
    setTodo("");
  };

  const handleKeyDown = (e) => {
    e.key === "Enter" && Todo.length >= 3 && handleSave();
  };
  const handleChange = (e) => {
    setTodo(e.target.value);
  };
  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = Todos.findIndex((item) => {
      return item.id === id;
    });
    let newTodos = [...Todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
  };

  return (
    <>
      <Navbar />
      <div className="md:container mx-3 md:mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh] md:w-1/2">
      <h1 className="font-bold text-xl text-center">itask - Manage your Todos at one place</h1>
        <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className="text-lg font-bold">Add Todos</h2>
          <div className="flex">
          <input
            onChange={handleChange}
            value={Todo}
            onKeyDown={handleKeyDown}
            type="text"
            className="w-full
            rounded-lg px-4 py-2 outline-violet-200 placeholder:italic  placeholder-transparent  focus:placeholder-slate-300 xl:focus:placeholder-slate-400"
            placeholder="Type here..."
          />
          <button
            onClick={handleSave}
            disabled={Todo.length <= 3}
            className="bg-violet-800  rounded-lg hover:bg-violet-950 disabled:bg-violet-500 p-4 py-2 text-lg font-bold text-white mx-2"
          >
            Save
          </button>
          </div>
        </div>
        <div className="flex items-center">
        <input
          onChange={toggleFinished}
          type="checkbox"
          checked={showFinished}
          className="my-4 mx-1 xl:w-5 h-5"
        />
        <h3>Show Finished</h3>
        </div>

        <h2 className="text-lg font-bold">Your Todos</h2>
        <div className="todos">
          {Todos.length === 0 && (
            <div className="m-5">No Todos to display </div>
          )}
          {Todos.map((item) => {
            return (
              (showFinished || !item.isCompleted) && (
                <div
                  key={item.id}
                  className="todo flex justify-between  my-3 "
                >
                  <div className="flex gap-3 items-center ">
                    <input
                      onChange={handleCheckbox}
                      name={item.id}
                      type="checkbox"
                      checked={item.isCompleted}
                      id=""
                      className="xl:w-5 h-5"
                    />
                    <div className={item.isCompleted ? "line-through" : ""}>
                      {item.Todo}
                    </div>
                  </div>
                  <div className="buttons flex h-full">
                    <button
                      onClick={(e) => handleEdit(e, item.id)}
                      className="btn mx-1"
                    >
                      <FaEdit className="text-xl" />

                    </button>
                    <button
                      onClick={(e) => {
                        handleDelete(e, item.id);
                      }}
                      className="btn mx-1"
                    >
                     <AiFillDelete className="text-xl" />

                    </button>
                  </div>
                </div>
              )
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;

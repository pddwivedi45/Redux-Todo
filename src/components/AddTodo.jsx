import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addTodo } from '../feature/todo/todoSlice';

const AddTodo = () => {
  const dispatch = useDispatch();
  const [input, setInput] = useState("");

  const AddTodoHandler = (e) => {
    debugger
    e.preventDefault(); // ✅ fix capitalization
    dispatch(addTodo({ text: input })); // pass as object if your slice expects payload.text
    setInput("");
  }

  return (
    <form 
      onSubmit={AddTodoHandler} 
      className="flex items-center gap-2 p-4 bg-gray-100 rounded-md shadow-md"
    >
      <input 
        type="text" 
        value={input} 
        placeholder="Enter your todo..." 
        onChange={(e) => setInput(e.target.value)} 
        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button 
        type="submit" 
        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
      >
        Add
      </button>
    </form>
  )
}

export default AddTodo

import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/navbar.jsx'
import { v4 as uuidv4 } from 'uuid'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";



function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const jason = JSON
  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if(todoString){
      let todos = jason.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])
  
  const savetoLs= (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }
  
  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    savetoLs()

  }
  const [showFinished, setShowFinished] = useState(false)

  const toggleShowFinished = (e) => {
    setShowFinished(!showFinished)
  }
  const handleChange = (e) => {
    setTodo(e.target.value)

  }
  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id
    })
    setTodos(newTodos)
    savetoLs()


  }
  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    })
    setTodos(newTodos)
      

  }
  const handleCheckbox = (e) => {
    let id = e.target.name
    let index = todos.findIndex(item => {
      return item.id === id
    })
    let newTodos = [...todos]
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    savetoLs()
  }

  return (
    <>
      <Navbar />
      <div className="md:container md:mx-auto my-2 rounded-xl p-5 bg-violet-100 min-h[80vh] md:w-1/2">
      <h1 className='text-center text-sm font-bold'>DTask - Manage your todo's at one place</h1>
        <div className="">
          <div className="addtodo flex flex-col gap-2">
            <h2 className="text-xl font-bold">Add todo</h2>
            <input onChange={handleChange} value={todo} type="text" className="text-xs w-full px-4 py-2 rounded-lg bg-white shadow-[0_4px_20px_rgba(80,0,200,0.15)] border border-violet-300 focus:outline-none focus:ring-4 focus:ring-violet-400 focus:border-violet-600 font-semibold transition-all duration-300 placeholder:text-violet-400" />
            <button onClick={handleAdd}disabled={todo.length<=0} className="btn bg-gradient-to-b from-violet-700 to-violet-900 text-white p-2 rounded-lg text-sm font-bold shadow-lg active:scale-95 transition-all duration-150 border-b-4 border-violet-950 disabled:bg-violet-400 disabled:border-violet-500 w-full">Add</button>
          </div>
            <input onChange={toggleShowFinished}type="checkbox" checked={showFinished}/> Show Finished
          <h2 className="text-xl font-bold">Your Todo</h2>
          <div className="todos">
            {todos.length === 0 && <div className='m-5 text-sm'>No todos to display</div>}
            {todos.map(item => {

              return (showFinished || !item.isCompleted)&&<div key={item.id} className='flex md:w-1/2 my-2 justify-between'>
                <div className='flex gap-2'>
                  <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} />
                  <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
                </div>
                <div className="button flex">
                  <button onClick={(e) => { handleEdit(e, item.id) }} className="btn bg-gradient-to-b from-blue-400 to-blue-700 text-white p-1 rounded-lg ml-1 text-sm font-bold shadow-md active:scale-95 transition-all duration-150 border-b-4 border-blue-900"><FaEdit /></button>
                  <button onClick={(e) => { handleDelete(e, item.id) }} className="btn bg-gradient-to-b from-red-400 to-red-700 text-white p-1 rounded-lg ml-1 text-sm font-bold shadow-md active:scale-95 transition-all duration-150 border-b-4 border-red-900"><MdDelete /></button>
                </div>
              </div>
            })}
          </div>

        </div>
      </div>

    </>
  )
}

export default App

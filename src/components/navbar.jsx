import React from 'react'

const Navbar = () => {
  return (
    <nav className="flex justify-between bg-indigo-900 p-4 text-white py-2">
        <div className="logo">
    <span className="font-bold text-xl mx-8">DTask</span>
        </div>
    <ul className="flex gap-8 mx-9">
        <li className="">Home</li>
        <li>Your Task</li>
    </ul>
    </nav>
  )
}
export default Navbar


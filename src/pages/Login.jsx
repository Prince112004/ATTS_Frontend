import React from 'react'
import { toast } from 'react-toastify'


const Login = () => {
  //on success login
  const handleClick = () => {
    toast.success('Welcome to the Login Page!')
  }


  return (
    <div className='bg-black h-screen w-screen text-white'>
      <div className="p-6">
      <h1 className="text-2xl font-bold">Login  Page</h1>
      <button
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md"
        onClick={handleClick}
      >
        Show Toast
      </button>
      </div>






    </div>
  )
}

export default Login
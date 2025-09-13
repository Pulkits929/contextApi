import { useState } from 'react'
import './App.css'
import UserContextProvider from './context/UserContextProvider'
import Login from './components/Login'
import Profile from './components/Profile'

function App(props) {
  const [count, setCount] = useState(0)

  return (
    <UserContextProvider>
      <div className='flex items-center justify-center  '>
        <div className='text-center bg-gray-600 w-screen text-white text-3xl p-9 text-shadow-sky-800'>Login Page </div>
      </div>
      <Login/>
      <Profile/>
    </UserContextProvider> 

    
  )
}

export default App

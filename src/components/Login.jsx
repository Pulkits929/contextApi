import React, {useState,useContext} from 'react'
import UserContext from '../context/usercontext'

function Login() {

    const [username, setusername] = useState('')
    const [password, setpassword] = useState('')

    const {setUser} = useContext(UserContext)
    const handleSubmit = (e) => {
        e.preventDefault()
        setUser({username,password})
    }

  return (
    <div>
        
        <h3 className='text-4xl m-6' >Login</h3>
        <div className='mb-15'>
        <div className='mb-2'>   
        <input type="text" 
        value={username}
        onChange={(e) => {
            setusername(e.target.value)}}
        placeholder='username' />
        </div>
        <div className='mb-2'>
        <input type="text" value={password}
        onChange={(e) => {
            setpassword(e.target.value)
        }} placeholder='password' />
        </div>
        <div>
        <button onClick={handleSubmit}>Submit</button>
        </div>
        </div>
    </div>
  )
}

export default Login
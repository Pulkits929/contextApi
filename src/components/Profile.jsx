import React,{useContext} from 'react'
import UserContext from '../context/usercontext'



function Profile() {

    const {user} = useContext(UserContext)
    
    if(!user) return <div className='text-3xl'>Please login first!</div>

    return <div className='text-3xl'>Welcome, {user.username}</div>
}

export default Profile
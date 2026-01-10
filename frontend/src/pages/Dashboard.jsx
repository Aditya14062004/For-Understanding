import React from 'react'
import "./Dashboard.css"
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
    const navigate = useNavigate();

  return (
    <div>
      <button onClick={ () => navigate("/login")} className='button'>login</button>
      <button onClick={ () => navigate("/")} className='button'>signup</button>
    </div>
  )
}

export default Dashboard
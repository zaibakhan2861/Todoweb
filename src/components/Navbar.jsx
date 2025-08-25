import React, { useContext, useState } from 'react'

import '../App.css'
import { FaCheckSquare } from "react-icons/fa";
import { BsMoonStars } from "react-icons/bs";
import { BsFillCloudSunFill } from "react-icons/bs";
import { NavLink, useNavigate } from 'react-router-dom';
import { modecontext } from '../context/DataFetch';
import Model from './Model';
export default function Navbar() {
   const {mode,toggleMode}=useContext(modecontext);
   const nav = useNavigate();
   const[model,setModel]=useState(false);
   // const openmodel=()=>{
   //  setModel(true);
   // }
   const handleLogout = ()=>{
      localStorage.removeItem("loggedInUser")
      setModel(false);
      alert("Logout Successfully");
      nav('/login');
   }
  return (
    
    <div>
     {model &&<Model/>}
        <div className="nav">
        <div className="logo">
            <a>TODO</a>
           <FaCheckSquare style={{backgroundColor:'black',color:'gold',paddingTop:'5px',height:'20px',width:'30px'}} />
         
        </div>
        {/* <div className="link"> */}
            {/* <ul>
            <Link to={'/'}  className='nav-link active' >Home</Link>
            <Link to={'/about'} className='nav-link '>About</Link>
            <Link to={'/alltodo' }className='nav-link '>All Todos </Link>
           
              
            </ul>
        </div> */}
        <div className="link">
  <ul>
    <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active-link' : 'nav-link'}>
      Home
    </NavLink>
    <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active-link' : 'nav-link'}>
      About
    </NavLink>
    <NavLink to="/alltodo" className={({ isActive }) => isActive ? 'nav-link active-link' : 'nav-link'}>
      All Todos
    </NavLink>
  </ul>
</div>

        <div className="logout">
          {mode === 'light' ? (
             <BsMoonStars onClick={toggleMode} style={{margin:'8px 30px 0 0',height:'30px',width:'30px'}} />
          ) : (
             <BsFillCloudSunFill onClick={toggleMode}  style={{margin:'8px 30px 0 0',height:'30px',width:'30px'}} />
          )}
           
             {/* <button onClick={toggleMode} className="mode-toggle">
        {mode === 'light' ? <BsMoonStars /> : <BsFillCloudSunFill />}
      </button> */}
            
            <button className='btn-red' onClick={()=>setModel(true)}>Logout</button>
            {model &&  (
               <Model onClose={()=>setModel(false)} onLogout={handleLogout}/>
            )}
        </div>
      </div>
    </div>
  )
}

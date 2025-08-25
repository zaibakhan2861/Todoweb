import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import '../App.css'
import '../components/Alltodo.css'
import { useContext } from 'react'
import { modecontext } from '../context/DataFetch'

function AlltoDo() {
      const { mode } = useContext(modecontext);
      const [apidata,setapidata]=useState([]);
      async function fetchdata() {
         const response =await fetch('https://dummyjson.com/todos');
         const result=await response.json();
         setapidata(result.todos)
      }
    useEffect(()=>{fetchdata()},[])
  return (
    <div>
        {/* <Navbar/> */}
        <div className="services">
            <div className={mode === 'dark' ? 'home-dark' : 'home-light'}>
            {/* <div className={mode === 'dark' ? 'home-dark' : 'home-light'}> */}
                <div className="card">
                <div className="content">
                    <div className="title">
                        <h1>List of ToDos</h1>
                        <hr />
                    </div>
                    <div className="container">
                        {/* <div className="card-dark">
                            <div className="todo-title">Memorise a poem</div>
                            <div className="chip pending">Pending</div>
                        </div>

                         <div className="card-dark">
                            <div className="todo-title">Watch a Documentry</div>
                            <div className="chip completed">Completed</div>
                        </div> */}
                        {/* {apidata.map((item)=>(<> 
                            <div className="card-dark" key={item.id}>
                            <div className="todo-title">{item.todo}</div>
                            <div className={`chip ${item.completed ? 'completed' : 'pending'}`}>
                                {item.completed ? 'completed' : 'pending'}
                            </div>

                        </div> </>))} */}

                        {apidata.map((item) => (
  <div className={mode === 'dark' ? 'card-dark' : 'card-light'} key={item.id}>
    <div className="todo-title">{item.todo}</div>
    <div className={`chip ${item.completed ? 'completed' : 'pending'}`}>
      {item.completed ? 'Completed' : 'Pending'}
    </div>
  </div>
))}


                    </div>
                </div>
                </div>
            </div>
        </div>
      
    </div>
  )
}

export default AlltoDo

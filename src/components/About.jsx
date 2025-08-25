import React from 'react'
import Navbar from './Navbar'
import '../App.css'
import '../components/About.css'
import  { useContext } from 'react';
import { modecontext } from '../context/DataFetch';


function About() {
  const { mode } = useContext(modecontext);

  return (
    <div>
      {/* <Navbar/>a */}
      
      <div className={mode === 'dark' ? 'home-dark' : 'home-light'}>
      <div className="about">

      {/* <div className={mode === 'dark' ? 'home-dark' : 'home-light'}> */}
        <div >
        <div className="content">
            <div className="about-title">
                <h1>About ToDo</h1>
                <hr />
                </div>
               <div className="desc"> <p>A to-do list is a list of items that <span style={{color:'crimson'}}>need to be completed.</span>  The items on the list can range from simple activities like replying to an email, to more complex tasks like creating project briefs.</p></div>
            
            <div className="desc">The items on a to-do list are usually <span style={{color:'crimson'}}> action-oriented, </span>such as “Schedule a meet with the R&D team” or “Call back customer X.” Some lists include more abstract goals, such as “improve your time management skills” or “learn how to use a new software program.”</div>
        </div>
      </div>
      </div>
    </div>

    </div>
  )
}

export default About

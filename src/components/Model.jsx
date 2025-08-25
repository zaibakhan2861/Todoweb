import React from 'react'
import { createPortal } from 'react-dom'
import '../App.css'; 


function Model({onClose,onLogout}) {
  return (
    <>
      {createPortal
      (<>
      <div className="backdrop"></div>
      <div className='main-black-box'>
        <div className='black-box-logout'>
            <div className="alert-msg">
                Are you sure you want to logout?
            </div>
            <div className="btn-grp">
                <button type='button'className='btn-redd' onClick={onClose} >Cancel</button>
                <button type='button'className='btn-blue' onClick={onLogout}>Logout</button>
            </div>
        </div>
        </div>
        </>,
      document.getElementById('model'))}
    </>
  )
}

export default Model

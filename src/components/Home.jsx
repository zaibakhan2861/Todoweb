
import React, { useState, useEffect, useContext } from 'react';

import Navbar from './Navbar'
import { use } from 'react'
import Form from './Form';

import { modecontext } from '../context/DataFetch';



export default function Home() {
  const [formdata, setformdata] = useState(JSON.parse(localStorage.getItem('formdata')) || []);
  const [editdata, seteditdata] = useState(null);
  const [editId, setEditId] = useState('');
  const formhandler = (allformdata) => {
    if (editId) {
      setformdata((prev) =>
        prev.map((item) =>
          item.id === editId
            ? { ...item, taskTitle: allformdata.taskTitle }
            : item
        )
      );
      setEditId("");
      seteditdata(null);
    } else {
      setformdata((prev) => { return [...prev, { id: Math.random(), taskTitle: allformdata.taskTitle, completed: false   }] })
    }
  }


  const deletehandler = (id) => {
    const deletedata = formdata.filter((item) => id !== item.id);
    setformdata(deletedata);
  };


  // const [mode, setMode] = useState('dark');

  // const toggleMode = () => {
  //   if (mode === 'dark') {
  //     setMode('light')
  //   } else {
  //     setMode('dark')
  //   }
  // }

  const { mode } = useContext(modecontext);

  const edithandler = (id) => {
    const editformdata = formdata.find((item) => id === item.id);
    setEditId(id);
    seteditdata(editformdata);
  }
  useEffect(() => {
    localStorage.setItem('formdata', JSON.stringify(formdata));
  }, [formdata]);

// task complete
const toggleComplete = (id) => {
  setformdata((prev)=>
    prev.map((item)=>
      item.id === id ? {...item, completed:!item.completed}:item
    )
  );
};

  return (
    <div>
      {/* <Navbar toggleMode={toggleMode} mode={mode} /> */}

      <Form editdata={editdata} edithandler={edithandler} formhandler={formhandler} formdata={formdata} deletehandler={deletehandler} mode={mode}  toggleComplete={toggleComplete} />

    </div>
  )
}


import React, { useState, useEffect } from 'react';
import '../App.css'
import { FaCheckSquare, FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";


export default function Form({ formhandler, formdata, deletehandler, editdata, mode, edithandler, toggleComplete }) {
    const [allformdata, setallformdata] = useState({ taskTitle: '' })
    const handletitlechange = (e) => {
        const { name, value } = e.target;
        setallformdata((prev) => { return { ...prev, [name]: value } })

        setErrors((prev) => ({ ...prev, [name]: null }));
    };




    const handleAdd = (e) => {
        e.preventDefault();

        if (allformdata.taskTitle.trim() === '') {
            setErrors((prev) => ({
                ...prev,
                taskTitle: 'Enter Task Name.'
            }));
            return;
        }

        // Valid input
        formhandler(allformdata);
        setallformdata({ taskTitle: '' });
    };


    useEffect(() => {
        if (editdata) {
            setallformdata({
                taskTitle: editdata.taskTitle || ''
            });
        }
    }, [editdata]);

    const [errors, setErrors] = useState({ taskTitle: null });

    return (
        <div  >
            {/* <div className={mode === 'dark' ? 'home home-dark' : 'home'}>
                <div className={mode === 'dark' ? 'todo todo-dark' : 'todo'}> */}
                <div className={`home ${mode === 'dark' ? 'home-dark' : ''}`}>
             <div className={`todo ${mode === 'dark' ? 'todo-dark' : ''}`}>


                    <div className="todo-form">
                        <div className="title">My Todos
                            <FaCheckSquare style={{ color: 'gold', marginLeft: '3px', paddingTop: '4px', height: '30px', width: '30px' }} />
                        </div>
                        <form onSubmit={handleAdd}>
                            <input type="text" name="taskTitle" value={allformdata?.taskTitle} id="taskTitle" className="task-input" placeholder="Enter your task..." onChange={handletitlechange} />
                            {errors.taskTitle && (
                                <p style={{ color: 'red' }}>{errors.taskTitle}</p>
                            )}
                            <button type="submit" className=" add-btn">Add</button>
                        </form>
                    </div>



                    <div className="todo-list">
                        {formdata.length === 0 ? (
                            <p style={{ textAlign: 'center', color: 'white', fontSize: '1.2rem',width:'100%' }}>
                                No tasks added.
                            </p>
                        ) : (
                        formdata.map((item, index) => (
                            <div className="task"
                                key={item.id}
                            >
                                <div className="task-title"
                                    style={{
                                        textDecoration: item.completed ? 'line-through' : 'none',
                                        color: item.completed ? 'blue' : 'black'
                                    }}>{item.taskTitle}</div>
                                <div className="action">
                                    <div className="complete-btn" onClick={() => toggleComplete(item.id)}>
                                        <FaCheckSquare style={{ color: item.completed ? 'green' : 'gray' }} />
                                    </div>
                                    <div className="edit-btn"><FaEdit onClick={() => edithandler(item.id)} /></div>
                                    <div className="delete-btn" onClick={() => deletehandler(item.id)} ><MdDelete /></div>
                                    <div className="more-btn"><FaArrowRight /></div>
                                </div>
                            </div>
                        ))
                    )}
                    </div>
                </div>
            </div>





        </div>
    )
}

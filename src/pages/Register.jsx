
import React, { useState,useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';
import { modecontext } from '../context/DataFetch'

function Register() {
          const { mode } = useContext(modecontext);
    
    const [form, setForm] = useState({
        username: '',
        email: '',
        password: '',
        confirmPass: ''
    });

    const [errors, setErrors] = useState({});
    const nav = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });

        // clear error as user types
        setErrors(prev => ({ ...prev, [e.target.name]: '' }));
    };

    const handleRegister = (e) => {
        e.preventDefault();

        const { username, email, password, confirmPass } = form;
        const newErrors = {};

        // Validation
        if (!username.trim()) newErrors.username = "Username is required";
        if (!email.trim()) newErrors.email = "Email is required";
        if (!password.trim()) newErrors.password = "Password is required";
        if (!confirmPass.trim()) newErrors.confirmPass = "Confirm password is required";
        if (password && confirmPass && password !== confirmPass) {
            newErrors.confirmPass = "Passwords do not match";
        }

        // If there are errors, show them
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        alert("Registered Successfully");

        localStorage.setItem("usersList", JSON.stringify(form)) ;
        // Navigate to login
        nav('/login');
    };

    return (
        <div>
            <div className={mode === 'dark' ? 'home-dark' : 'home-light'}>
                <div className="register-dark">
                    <h1>Register</h1>
                    <p className="para">Let's Create new account</p>
                    <form onSubmit={handleRegister}>
                        <div>
                            <label htmlFor="username">Username:
                                <input
                                    type="text"
                                    name="username"
                                    id="username"
                                    className='input mBottom'
                                    value={form.username}
                                    onChange={handleChange}
                                />
                            </label>
                            {errors.username && <p className="error">{errors.username}</p>}
                        </div>

                        <div>
                            <label htmlFor="email">Email Address:
                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    className='input mBottom'
                                    value={form.email}
                                    onChange={handleChange}
                                />
                            </label>
                            {errors.email && <p className="error">{errors.email}</p>}
                        </div>

                        <div>
                            <label htmlFor="password">Password:
                                <input
                                    type="password"
                                    name="password"
                                    id="password"
                                    className='input mBottom'
                                    value={form.password}
                                    onChange={handleChange}
                                />
                            </label>
                            {errors.password && <p className="error">{errors.password}</p>}
                        </div>

                        <div>
                            <label htmlFor="confirmPass">Confirm Password:
                                <input
                                    type="password"
                                    name="confirmPass"
                                    id="confirmPass"
                                    className='input mBottom'
                                    value={form.confirmPass}
                                    onChange={handleChange}
                                />
                            </label>
                            {errors.confirmPass && <p className="error">{errors.confirmPass}</p>}
                        </div>

                        <div className="text-center">
                            <button type="submit" className='btn-disable'>Register</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Register;

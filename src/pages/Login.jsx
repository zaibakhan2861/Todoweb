import React, { useState } from 'react'
import '../App.css'
import { useNavigate } from 'react-router-dom';


function Login() {
    const [form, setForm] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');

    const navigate = useNavigate();


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError('');

    }
    const handleLogin = (e) => {
        e.preventDefault();
        const { email, password } = form;

        const users = JSON.parse(localStorage.getItem("usersList")) || [];
        if (users.email === form.email && users.password === form.password) {
            alert("Login Successful!");
            localStorage.setItem("loggedInUser", JSON.stringify(form));

            //    localStorage.setItem("users", JSON.stringify(form));
            //     alert("login Successfully");
            navigate('/');

        } else {
            // setError("Invalid email or password");
            alert("Invalid user");
        }


    };
    return (
        <div>
            <div className="login-bg-dark">
                <div className="login-dark">
                    <h1>LOGIN</h1>
                    <p className="para">Welcome Back!!</p>
                    <form action="" onSubmit={handleLogin}>
                        <label htmlFor="email">Email Address:
                            <input type="email" name="email" id="email" placeholder="john@doe.com" className='mBottom input' onChange={handleChange} value={form.email} />
                        </label>
                        <label htmlFor="password">Password:
                            <input type="password" name="password" id="password" placeholder="Your Password" className="mBottom input" onChange={handleChange} value={form.password} />
                        </label>
                        {error && <p className="error">{error}</p>}
                        <div className="text-center">
                            <button type="submit" className='btn-red'>Login</button>
                        </div>
                    </form>
                </div>
            </div>

        </div>
    )
}

export default Login

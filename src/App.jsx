import React from 'react'
import Home from './components/Home'
import Form from './components/Form'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './components/About'
import AlltoDo from './components/AlltoDo'
import Aboutpage from './pages/Aboutpage'
import Register from './pages/register'
import Login from './pages/Login'
import Layout from './pages/layout/Layout'
import ErrorPage from './pages/ErrorPage'
import PrivateRoutes from './pages/privateRoutes/PrivateRoutes'


function App() {
  const router = createBrowserRouter([{
    path: '/', element: <PrivateRoutes><Layout /></PrivateRoutes>,
    errorElement:<ErrorPage/>,
     children: [
    { path: '/', element: <Home /> },
    { path: '/about', element: <Aboutpage /> },
    { path: '/alltodo', element: <AlltoDo /> },]
  },
  { path: '/register', element: <Register /> },
  { path: '/login', element: <Login /> }
  ])
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App

import React from 'react'
import Layout from './pages/Layout'
import About from './pages/About'
import Home from './pages/Home'
import Contact from './pages/Contact'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

export default function App() {
  let route = createBrowserRouter([
    {
      path:'/',
      element:<Layout/>,
      children:[
        {
          path:"/about",
          element:<About/>
        },
        {
          path:"/home",
          element:<Home/>
        },
        {
          path:"/contact",
          element:<Contact/>
        }
      ]
    }
  ])
  return (
    <div>
      <RouterProvider router={route}/>
    </div>
  )
}

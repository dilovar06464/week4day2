import React from 'react'
import Header from '../Header'
import Fotter from '../Fotter'
import { Outlet} from 'react-router-dom' 
export default function Layout() {
  return (
    <div>
      <Header/>
      <Outlet/>
      <Fotter/>
    </div>
  )
}

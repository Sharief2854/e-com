import React from 'react'
import Products from './Products'
import CommonNav from './CommonNav'
import { Outlet } from 'react-router-dom'
    
function Home() {
  return (
    <div>
        <CommonNav/>
        <Outlet/>
    </div>
  )
}

export default Home
import React from 'react'
import AdminNav from './AdminNav'
import AdminHome from './AdminHome'
import { Outlet } from 'react-router-dom'

function AdminDashboard() {
  return (
    <div>
      <AdminNav/>
      <Outlet/>
    </div>
  )
}

export default AdminDashboard
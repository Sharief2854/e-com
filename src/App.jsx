import React from 'react'
import CommonNav from './components/common/CommonNav'
import Home from './components/common/Home'
import RegisterPage from './components/common/RegisterPage'
import { Route, Routes } from 'react-router-dom'
import Products from './components/common/Products'
import LoginPage from './components/common/LoginPage'
import AdminDashboard from './components/admin/AdminDashboard'
import AdminHome from './components/admin/AdminHome'
import AdminProducts from './components/admin/AdminProducts'
import AdminAddForm from './components/admin/AdminAddForm'
import AdminEditForm from './components/admin/AdminEditForm'
import AdminProfile from './components/admin/AdminProfile'
import ProtectedRoutes from './ProtectedRoutes'

function App() {
  return (
    <div className='container'>
        {/* routing */}
        <Routes>
            <Route path="/" element={<Home/>}>  
              <Route index element={<Products/>} />
              <Route path="/register" element={<RegisterPage/>} />
              <Route path="/login" element={<LoginPage/>} />
            </Route>
            <Route path="/admin/dashboard" element={<ProtectedRoutes><AdminDashboard/></ProtectedRoutes>}>
              <Route index element={<AdminHome/>} />
              <Route path="/admin/dashboard/form" element={<AdminAddForm/>} />
              <Route path="/admin/dashboard/edit/:id" element={<AdminEditForm/>} />
              <Route path="/admin/dashboard/products" element={<AdminProducts />} />
              <Route path="/admin/dashboard/profile" element={<AdminProfile />} />
            </Route>
        </Routes>
    </div>
  )
}

export default App
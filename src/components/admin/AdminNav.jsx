import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
function AdminNav() {
    
    let navigate=useNavigate();

    async function logout(){
        try{
            await axios.post('https://ecomflask.duckdns.org/api/admin/logout',{}, { withCredentials: true })
            alert("Logged out successfully!");
            navigate('/login');
        }       
        catch(err){
            console.log(err);
            alert("Error logging out: " + err.response.data.message)
        }
    }

  return (
    <div>
          <nav className="navbar navbar-expand-lg border border-dark rounded-3 mt-3 mb-3">
              <div className="container-fluid">
                  <Link className="navbar-brand" to="/">Admin</Link>

                  <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navBar" aria-controls="navBar" aria-expanded="false" aria-label="Toggle navigation">
                      <span className="navbar-toggler-icon"></span>
                  </button>

                  <div className="collapse navbar-collapse" id="navBar">
                      <ul className="navbar-nav flex-grow-1 justify-content-end" >
                          <li className="nav-item">
                              <Link className="nav-link" to="/admin/dashboard">Home</Link>
                          </li>
                          <li className="nav-item">
                              <Link className="nav-link" to="/admin/dashboard/products">Products</Link>
                          </li>
                          <li className="nav-item">
                              <Link className="nav-link" to="/admin/dashboard/form">Add Product</Link>
                          </li>
                          {/* <li className="nav-item">
                              <Link className="nav-link" to="/admin/dashboard/profile">Profile</Link>
                          </li> */}
                          <li className="nav-item">
                              <button className="nav-link"  onClick={logout}>Logout</button>
                          </li>
                      </ul>
                  </div>
              </div>
          </nav>
    </div>
  )
}

export default AdminNav
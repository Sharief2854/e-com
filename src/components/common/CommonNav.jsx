import React from 'react'
import { Link } from 'react-router-dom';
function CommonNav() {
  return (
    <div>
          <nav className="navbar navbar-expand-lg border border-dark rounded-3 mt-3 mb-3">
              <div className="container-fluid">
                  <Link className="navbar-brand" to="/">E-Com</Link>

                  <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navBar" aria-controls="navBar" aria-expanded="false" aria-label="Toggle navigation">
                      <span className="navbar-toggler-icon"></span>
                  </button>

                  <div className="collapse navbar-collapse" id="navBar">
                      <ul className="navbar-nav flex-grow-1 justify-content-end" >
                          <li className="nav-item">
                              <Link className="nav-link" to="/">Home</Link>
                          </li>
                          <li className="nav-item">
                              <Link className="nav-link" to="/register">Register</Link>
                          </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/login">Login</Link>
                            </li>
                      </ul>
                  </div>
              </div>
          </nav>
    </div>
  )
}

export default CommonNav
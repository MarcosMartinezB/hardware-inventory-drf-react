import React from 'react'
import { NavLink } from 'react-router-dom'

export const Menu = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light" style={{ backgroundColor: '#d3d3d3' }}>
      <div className="container-fluid px-4">
        <NavLink className="navbar-brand fw-bold text-dark fs-4" to="/">
          Marcos Martínez
        </NavLink>

        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav gap-3">
            <li className="nav-item">
              <NavLink className="nav-link fw-bold text-dark fs-5" to="/formulario">
                Formulario
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fw-bold text-dark fs-5" to="/listado">
                Listado
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
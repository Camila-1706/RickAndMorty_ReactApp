import React from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="nav-container">

                <NavLink
                    to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                    Inicio
                </NavLink>

                <NavLink
                    to="/characters"
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                    Todos los Personajes
                </NavLink>

                <NavLink
                    to="/filter"
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                    Filtrar por Especie
                </NavLink>

            </div>
        </nav>
    )
}

export default Navbar
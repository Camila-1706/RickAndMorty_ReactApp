import React from "react";
import './Header.css'
import LogoHeader from '../../assets/encabezado.png'

const Header = () => {

    return (
        <header className="header">
            <img
                src={LogoHeader}
                alt="Rick and Morty"
                className="header-image"
            />
        </header>
    );
}

export default Header
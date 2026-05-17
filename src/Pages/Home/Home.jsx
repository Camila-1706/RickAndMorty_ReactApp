import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

import fondoPortal from '../../assets/image.png';
import gifLateral from '../../assets/rick.gif';

const Home = () => {
    return (
        <main className="home-principal">
            <div className="fondo-hero" style={{ backgroundImage: `url(${fondoPortal})` }} />

            <section className="contenido-hero">
                <h1 className="titulo-bienvenida">
                    <span className="p-bienvenido">BIENVENIDO</span>{' '}
                    <span className="p-al">AL</span>{' '}
                    <span className="p-multiverso">MULTIVERSO</span>
                </h1>

                <img
                    src={gifLateral}
                    alt="Rick and Morty"
                    className="gif-lateral"
                />

                <div className="texto-hero">
                    <p className="subtitulo-hero">Explora el caos interdimensional</p>
                    <p className="descripcion-hero">
                        Descubre más sobre Rick, Morty y todos los personajes más locos de la serie.
                    </p>
                    <Link to="/characters" className="boton-principal">
                        Explorar Personajes
                    </Link>
                </div>
            </section>
        </main>
    );
}

export default Home;
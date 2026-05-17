import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
    const [segundos, setSegundos] = useState(6);
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            setSegundos(segundos - 1);
            if (segundos === 1) {
                navigate('/');
            }
        }, 1000);

        return () => clearTimeout(timer);
    }, [segundos, navigate]);

    return (
        <main className="notfound-container">
            <div className="error-content">
                <h1 className="error-code">404</h1>
                <p className="error-message">
                    El personaje o página que buscas no existe en este multiverso.
                </p>
                <p className="redirect-text">
                    Serás redirigido al inicio en <strong>{segundos}</strong> segundos...
                </p>

            </div>
        </main>
    );
}

export default NotFound;
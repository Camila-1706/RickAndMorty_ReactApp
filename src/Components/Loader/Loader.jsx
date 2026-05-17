import React from 'react';
import './Loader.css';
import portalGif from '../../assets/loader.gif';

const Loader = () => {
  return (
    <div className="loader-container">
      <p className="loader-text">Cargando portal...</p>
      <img
        src={portalGif}
        alt="Portal girando"
        className="portal-gif"
      />

    </div>
  );
}

export default Loader;
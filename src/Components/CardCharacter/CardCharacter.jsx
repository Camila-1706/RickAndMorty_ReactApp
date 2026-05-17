import React from 'react';
import { Link } from 'react-router-dom';
import './CardCharacter.css';


export const getStatusText = (status) => {
  if (status === 'Alive') return 'Vivo';
  if (status === 'Dead') return 'Muerto';
  return 'Desconocido';
};

export const getGenderText = (gender) => {
  if (gender === 'Male') return 'Masculino';
  if (gender === 'Female') return 'Femenino';
  if (gender === 'Genderless') return 'Sin género';
  return 'Desconocido';
};

export const getStatusClass = (status) => {
  if (status === 'Alive') return 'status-alive';
  if (status === 'Dead') return 'status-dead';
  return 'status-unknown';
};

const CardCharacter = ({ character }) => {

  return (
    <Link to={`/characters/${character.id}`} className="card-link">
      <article className="character-card">

        <div className="card-image-container">
          <img
            src={character.image}
            alt={character.name}
            className="character-image"
          />
        </div>

        <div className="card-content">
          <h3 className="character-name">{character.name}</h3>

          <div className="character-info">
            <p>
              <span className="info-label">Especie: </span>
              <span className="value">{character.species}</span>
            </p>
            <p>
              <span className="info-label">Género: </span>
              <span className="value">{getGenderText(character.gender)}</span>
            </p>
            <p>
              <span className="info-label">Estado: </span>
              <span className={`status ${getStatusClass(character.status)} value`}>
                {getStatusText(character.status)}
              </span>
            </p>
          </div>
        </div>

      </article>
    </Link>
  );
}

export default CardCharacter;

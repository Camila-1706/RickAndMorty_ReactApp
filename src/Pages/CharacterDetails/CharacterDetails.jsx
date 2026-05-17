import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getStatusText, getGenderText, getStatusClass } from '../../Components/CardCharacter/CardCharacter';

import Loader from '../../Components/Loader/Loader';
import Error from '../../Components/Error/Error';
import './CharacterDetails.css';
import useFetch from '../../Hooks/useFetch';

const CharacterDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data: character, loading, error, refetch } = useFetch(
        `https://rickandmortyapi.com/api/character/${id}`
    );

    return (
        <main className="detalles-page">
            
            {loading && <Loader />}

            {error && !loading && (
                <Error
                    message={error}
                    onRetry={refetch}
                    onBack={() => navigate(-1)}
                />
            )}

            {!loading && !error && character && (

                <>
                    <button className="boton-regresar" onClick={() => navigate(-1)}>
                        ← Volver
                    </button>
                    <article className="tarjeta-detalle">
                        <section className="seccion-imagen">
                            <img
                                className="imagen-personaje"
                                src={character.image}
                                alt={character.name}
                            />
                            <span className={`detalle-estado detalle-estado-${character.status?.toLowerCase()}`}>
                                {getStatusText(character.status)}
                            </span>
                        </section>

                        <section className="seccion-informacion">
                            <h1 className="nombre-personaje">{character.name}</h1>

                            <div className="bloque-detalle">
                                <p>Especie: <strong>{character.species}</strong></p>
                                <p>Género: <strong>{getGenderText(character.gender)}</strong></p>
                                {character.type && <p>Subtipo: <strong>{character.type}</strong></p>}
                                <p>Origen: <strong>{character.origin?.name}</strong></p>
                                <p>Última ubicación: <strong>{character.location?.name}</strong></p>
                                <p>Apariciones: <strong>{character.episode?.length} episodios</strong></p>
                            </div>
                        </section>
                    </article>

                </>
            )}
        </main>
    )
}

export default CharacterDetails
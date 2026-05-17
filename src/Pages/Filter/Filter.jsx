import React, { useState, useEffect } from 'react';
import CardCharacter from '../../Components/CardCharacter/CardCharacter';
import './Filter.css';
import Loader from '../../Components/Loader/Loader';
import Error from '../../Components/Error/Error';
import useFetch from '../../Hooks/useFetch';
import Pagination from '../../Components/Pagination/Pagination';


const ESPECIES = [
    "Human", "Alien", "Robot", "Mythological Creature",
    "Animal", "Cronenberg", "Disease", "Poop", "unknown"
];

const Filter = () => {
    const [selectedSpecies, setSelectedSpecies] = useState('');

    const urlInicial = selectedSpecies
        ? `https://rickandmortyapi.com/api/character/?species=${selectedSpecies}`
        : 'https://rickandmortyapi.com/api/character';

    const { data, loading, error, refetch, cambiarPagina } = useFetch(urlInicial);

    const characters = data?.results || [];
    const pageInfo = data?.info || {};

    return (
        <main className="filter-container">
            <h1 className="page-title">Filtrar Personajes por Especie</h1>

            <section className="filter-controls">
                <label htmlFor="species">Selecciona una especie:</label>
                <select
                    id="species"
                    value={selectedSpecies}
                    onChange={(e) => setSelectedSpecies(e.target.value)}
                    className="species-select"
                >
                    <option value="">Todas las Especies</option>
                    {ESPECIES.map(especie => (
                        <option key={especie} value={especie}>
                            {especie}
                        </option>
                    ))}
                </select>
            </section>

            {loading && <Loader />}

            {error && !loading && (
                <Error message={error} onRetry={refetch} />
            )}

            {!loading && !error && (
                <>
                    <section className="characters-grid">
                        {characters.length > 0 ? (
                            characters.map(character => (
                                <article key={character.id}>
                                    <CardCharacter character={character} />
                                </article>
                            ))
                        ) : (
                            <p className="no-results">No se encontraron personajes de esa especie.</p>
                        )}
                    </section>

                    {(pageInfo.prev || pageInfo.next) && (
                        <Pagination
                            prev={pageInfo.prev}
                            next={pageInfo.next}
                            onPrev={() => cambiarPagina(pageInfo.prev)}
                            onNext={() => cambiarPagina(pageInfo.next)}
                        />
                    )}
                </>
            )}
        </main>
    );
}

export default Filter
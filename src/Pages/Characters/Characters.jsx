import { useState, useEffect } from 'react'
import CardCharacter from '../../Components/CardCharacter/CardCharacter';
import './Characters.css'
import Loader from '../../Components/Loader/Loader';
import Error from '../../Components/Error/Error';
import useFetch from '../../Hooks/useFetch';
import Pagination from '../../Components/Pagination/Pagination';


const Characters = () => {

    const [searchTerm, setSearchTerm] = useState('');

    const urlInicial = searchTerm.trim()
        ? `https://rickandmortyapi.com/api/character/?name=${searchTerm}`
        : 'https://rickandmortyapi.com/api/character';


    const { data, loading, error, refetch, cambiarPagina } = useFetch(urlInicial);

    const characters = data?.results || [];
    const pageInfo = data?.info || {};

    return (
        <main className="all-characters-container">
            <h1 className="page-title">Todos los Personajes</h1>

            <section className="search-container">
                <input
                    type="text"
                    placeholder="Buscar personaje por nombre..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
            </section>


            {loading && <Loader />}

            {error && !loading && (
                searchTerm ? (
                    <p className="no-results">
                        No se encontraron personajes que coincidan con "{searchTerm}"
                    </p>
                ) : (
                    <Error message={error} onRetry={refetch} />
                )
            )}

            {!loading && !error && (
                <>
                    <section className="characters-grid">
                        {characters.map(character => (
                            <article key={character.id}>
                                <CardCharacter character={character} />
                            </article>
                        ))}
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

export default Characters
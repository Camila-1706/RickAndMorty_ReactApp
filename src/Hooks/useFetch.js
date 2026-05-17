import { useState, useEffect } from 'react';

const useFetch = (url) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [urlActual, setUrlActual] = useState(url);
    //contador para repetir la peticion y reintentar
    const [contador, setContador] = useState(0);

    const refetch = () => setContador(c => c + 1);

    useEffect(() => {
        setUrlActual(url);
    }, [url]);

    useEffect(() => {
        if (!urlActual) return;

        const hacerPeticion = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await fetch(urlActual);

                if (!response.ok) {
                    throw new Error(`Error ${response.status}: no se pudo cargar la información`);
                }

                const json = await response.json();
                setData(json);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        hacerPeticion();

    }, [urlActual, contador]);

    const cambiarPagina = (nuevaUrl) => {
        if (nuevaUrl) {
            setUrlActual(nuevaUrl);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    return { data, loading, error, refetch, cambiarPagina };
}

export default useFetch;

import React from 'react'
import './Error.css'

const Error = ({ message, onRetry, onBack }) => {

    return (
        <div className="error-container">
            <h3>¡Algo salió mal!</h3>
            <p>{message}</p>

            <div className="error-acciones">

                {onRetry && (
                    <button onClick={onRetry} className="btn-error reintentar">
                        Intentar de nuevo
                    </button>
                )}

                {onBack && (
                    <button onClick={onBack} className="btn-error regresar">
                        Regresar
                    </button>
                )}
            </div>
        </div>
    )
}

export default Error
import React from 'react'
import './Pagination.css'

const Pagination = ({ prev, next, onPrev, onNext }) => {
    return (
        <div className="pagination-container">
            <button
                className="pagination-btn"
                onClick={onPrev}
                disabled={!prev}
            >
                ← Anterior 
            </button>

            <button
                className="pagination-btn"
                onClick={onNext}
                disabled={!next}
            >
                Siguiente →
            </button>
        </div>

    );
}

export default Pagination
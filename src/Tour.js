import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Tour = ({ id, image, info, name, price, removeTour }) => {
  const [readMore, setReadMore] = useState(false);

  return (
 
    <div className="card h-100 shadow-sm">
      <Link to={`/tour/${id}`} 
      className="text-decoration-none text-dark"> 
      <img 
        src={image} 
        alt={name} 
        className="card-img-top"
        style={{ height: '200px', objectFit: 'cover' }}
      />
      </Link>

      <div className="card-body d-flex flex-column">
        
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h6 className="card-title mb-0">{name}</h6>
          <span className="badge bg-primary">${price}</span>
        </div>
       
        <p className="card-text">
          {readMore ? info : `${info.substring(0,50)}...`}
          <button 
            className="btn btn-link p-0 ms-1 m-0"
            onClick={() => setReadMore(!readMore)}
          >
            {readMore ? 'show less' : 'read more'}
          </button>
        </p>

        <button 
          className="btn btn-outline-danger mt-auto"
          onClick={() => removeTour(id)}
        >
          Not Interested
        </button>

      </div>
    </div>
   
  );
};

export default Tour;
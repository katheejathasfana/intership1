import React from "react";
import { useParams, Link } from "react-router-dom";
import data from "./data";

const TourDetails = () => {
  const { id } = useParams();

  // ✅ get from localStorage
  const savedTours = localStorage.getItem("tours");

  let toursData;

  if (savedTours) {
    toursData = JSON.parse(savedTours);
  } else {
    toursData = data; // fallback
  }

  // ✅ find tour
  const tour = toursData.find((item) => item.id == id);

  console.log(tour);

  if (!tour) {
    return (
      <div className="text-center mt-5">
        <h2>Tour Not Found</h2>
        <Link to="/" className="btn btn-primary mt-3">
          Back to Tours
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="card shadow">

        <img 
          src={tour.image} 
          alt={tour.name} 
          className="card-img-top"
          style={{ height: "350px", objectFit: "cover" }}
        />

        <div className="card-body">
          
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3 className="card-title">{tour.name}</h3>
            <span className="badge bg-success fs-6">${tour.price}</span>
          </div>

          <p className="card-text">{tour.info}</p>

          <Link to="/" className="btn btn-outline-primary">
            ← Back to Tours
          </Link>

        </div>

      </div>
    </div>
  );
};

export default TourDetails;
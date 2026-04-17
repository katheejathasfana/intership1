import React, { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"

import Loading from './Loading'
import Tours from './Tours'
import TourDetails from './TourDetails'
import data from './data'
import AddTour from './AddTour'
import Navbar from './Navbar'

function App() {
  const [loading, setLoading] = useState(true)
  const [tours, setTours] = useState([])

  useEffect(() => {
    const savedTours = localStorage.getItem('tours');

    if (savedTours) {
      setTours(JSON.parse(savedTours));
    } else {
      setTours(data); // ✅ original data
    }

    setLoading(false); // ✅ important
  }, [])

  const addTour = (tour) => {
    const updatedTours = [...tours, tour];
    setTours(updatedTours);
    localStorage.setItem("tours", JSON.stringify(updatedTours));
  };

  const removeTour = (id) => {
    const newTours = tours.filter((tour) => tour.id !== id);
    setTours(newTours);
    localStorage.setItem('tours', JSON.stringify(newTours)); // ✅ fixed
  }

  if (loading) {
    return <Loading />

  }

  return (
    
    
    <BrowserRouter>
    <Navbar />
      <Routes>

        <Route
          path="/"
          element={<Tours tours={tours} removeTour={removeTour} />}
        />

        <Route
          path="/tour/:id"
          element={<TourDetails />}
        />

        <Route
          path="/addtours"
          element={<AddTour addTour={addTour} />}
        />

      </Routes>
    </BrowserRouter>
  
  
  )
}

export default App
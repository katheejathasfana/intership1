import React, { useState } from 'react';
import Tour from './Tour';

const Tours = ({ tours, removeTour }) => {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('');
  const [visible, setVisible] = useState(3)

  // ✅ Filter + Sort Logic
  let filteredTours = tours.filter((tour) => {
    const matchName = tour.name.toLowerCase().includes(search.toLowerCase());
    return matchName;
  });

  // ✅ Sorting
  if (sort === "low-high") {
    filteredTours = [...filteredTours].sort((a, b) => a.price - b.price);
  }

  if (sort === "high-low") {
    filteredTours = [...filteredTours].sort((a, b) => b.price - a.price);
  }

  return (
    <section className="container py-5">

      {/* Title */}
      <div className="text-center mb-4">
        <h2 className="fw-bold">Our Tours</h2>
        <div className="mx-auto bg-primary" style={{ width: '80px', height: '4px' }}></div>
      </div>

      {/* 🔍 Search + Filter + Sort */}
      <div className="d-flex justify-content-center">

        {/* Search */}
        <div className="col-md-4 m-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search tours..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>



        {/* ✅ Sort Dropdown */}
        <div className="col-md-4 m-4">
          <select
            className="form-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort By</option>
            <option value="low-high">Price: Low → High</option>
            <option value="high-low">Price: High → Low</option>
          </select>
        </div>

      </div>

      {/* Tours List */}
      <div className="row">
        {filteredTours.length > 0 ? (
          filteredTours.slice(0, visible).map((tour) => (
            <div key={tour.id} className="col-md-4 mb-4">
              <Tour {...tour} removeTour={removeTour} />
            </div>

          ))

        ) : (
          <h4 className="text-center">No tours found</h4>
        )}
      </div>
      {visible < filteredTours.length && (
        <div className="text-center mt-4">
          <button
            className="btn btn-primary"
            onClick={() => setVisible(visible + 3)}
          >
            Load More
          </button>
        </div>)}

    </section>
  );
};

export default Tours;
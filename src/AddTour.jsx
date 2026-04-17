import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddTour = ({ addTour }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [info, setInfo] = useState('');

  const navigate = useNavigate(); // ✅ fixed name

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ simple validation
    if (!name || !price || !image || !info) {
      alert("All fields are required");
      return;
    }

    const newTour = {
      id: Date.now(),
      name,
      price,
      image,
      info,
    };

    addTour(newTour);

    // clear form
    setName('');
    setPrice('');
    setImage('');
    setInfo('');

    navigate('/'); // ✅ redirect to home
  };

  return (
    <div className="container d-flex justify-content-center align-items-center m-5">
      
      <div className="card p-4 w-50 shadow">
        <h3 className="mb-3 text-center">Add New Tour</h3>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            className="form-control mb-3"
            placeholder="Tour Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            className="form-control mb-3"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />

          <input
            type="number"
            className="form-control mb-3"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <textarea
            className="form-control mb-3"
            placeholder="Description"
            rows="3"
            value={info}
            onChange={(e) => setInfo(e.target.value)}
          />

          <button type="submit" className="btn btn-success w-100">
            Add Tour
          </button>

        </form>
      </div>

    </div>
  );
};

export default AddTour;
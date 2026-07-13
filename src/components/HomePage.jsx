import React from 'react'
import { Link } from 'react-router-dom'

const HomePage = () => {
  return (
    <div>
        <div className="container-fluid home-bg">
  <div className="row justify-content-center align-items-center vh-100">

    <div className="col-lg-8 text-center">

      <div className="card shadow-lg border-0 p-5 home-card">

        <h1 className="display-3 fw-bold text-info mb-4">
          Car Rental Management System
        </h1>

        <p className="lead text-light">
          Welcome to the Car Rental Management System. Easily register new cars,
          view available vehicles,manage your rental inventory through a simple and user-friendly
          interface.
        </p>
          <div className="mt-4">
              <Link to="/add"><button className="btn btn-info btn-lg me-3">
                Get Started
              </button></Link>

              <button className="btn btn-outline-info btn-lg">
                Learn More
              </button>
            </div>
      </div>
      


    </div>

  </div>
</div>
    </div>
  )
}

export default HomePage
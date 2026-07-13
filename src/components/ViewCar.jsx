import axios from 'axios'
import React, { useEffect, useState } from 'react'
import NavigationBar from './NavigationBar'

const ViewCar = () => {
     const [data,changeData]=useState([])
    const fetchData =()=>{
        axios.get("https://host-demo-app.onrender.com/api/cars").then(
            (response)=>{
                changeData(response.data)
            }
        ).catch()
    }
    useEffect(
        ()=>{
            fetchData()
        },[]
    )
  return (
    <div>
        <NavigationBar/>
         <div className="container mt-5">
    <h2 className="heading text-center mb-4">
        All CAR DETAILS
    </h2>

    <div className="row g-4">
        {
            data.map((value, index) => (
                <div className="col-12 col-sm-6 col-lg-4" key={index}>
                    <div className="card course-card h-100">

                        <div className="card-header text-center text-light">
                            <p>
                                <strong> registration_number:</strong><br />
                                {value.registration_number}
                            </p>
                        </div>
                        
                        <div className="card-body text-light">

                            

                            <p>
                                <strong>brand:</strong><br />
                                ₹ {value.brand}
                            </p>

                            <p>
                                <strong>model:</strong><br />
                                {value.model}
                            </p>

                            <p>
                                <strong> vehicle_type:</strong><br />
                                {value.vehicle_type}
                            </p>
                             <p>
                                <strong> fuel_type:</strong><br />
                                {value.fuel_type}
                            </p>
                            <p>
                                <strong> transmission":</strong><br />
                                {value.transmission}
                            </p>
                            <p>
                                <strong> rent_per_day:</strong><br />
                                {value.rent_per_day}
                            </p>
                             <p>
                                <strong> city:</strong><br />
                                {value.city}
                            </p>
                             <p>
                                <strong>availability_status:</strong><br />
                                {value.availability_status}
                            </p>
                             <p>
                                <strong>created_at:</strong><br />
                                {value.created_at}
                            </p>
                            

                        </div>

                        <div className="card-footer text-center">
                            <small className="text text-dark">
                                Car ID : {value.id}
                                
                            </small>
                        </div>

                    </div>
                </div>
            ))
        }
    </div>
</div>
    </div>
  )
}

export default ViewCar
import axios from 'axios'
import React, { useState } from 'react'
import NavigationBar from './NavigationBar'

const AddCar = () => {
      const [input,changeInput]=useState(
        {
          
    registration_number: "",
    brand: "",
    model: "",
    vehicle_type: "",
    fuel_type: "",
     transmission: "",
  seating_capacity: "",
  rent_per_day: "",
  city: "",
   availability_status: ""
        }
    )
     const inputHandler = (event)=>{
                changeInput({...input,[event.target.name]:event.target.value})
    }
const readValue = () => {
    console.log(input);

    axios.post("https://host-demo-app.onrender.com/api/add-car", input)
        .then((response) => {
            console.log(response.data);
            alert("Car added successfully");
        })
        .catch((error) => {
            console.error("Error adding donor", error);
        });
}; 

  return (
    <div>
        <NavigationBar/>
        <div className="container">
           <h2 className="heading">
    <i className="bi bi-heart-pulse-fill me-2"></i>
    Car Registration
</h2>
 <div className="card shadow-lg border-0 rounded-4">
        <div className="card-body p-5">

            <div className="row">
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                    <div className="row g-4">
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                            <label htmlFor="" className="form-label text-light"><b>Reg no
</b></label>
                            <input type="text" className="form-control" name="registration_number" value={input.registration_number} placeholder="Enter registration_number" onChange={inputHandler}/>
                        </div>
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                             <label htmlFor="" className="form-label text-light"> <b>Brand</b></label>
                            <input type="text" className="form-control" name="brand" value={input.brand} placeholder="Enter brand" onChange={inputHandler} required/>
                        </div>
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                             <label htmlFor="" className="form-label text-light"><b>Model</b> </label>
                                                          <input type="text" className="form-control" name="model" value={input.model} placeholder="Enter model" onChange={inputHandler} required/>

                           
                        </div>
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                             <label htmlFor="" className="form-label me-3 ms-1 text-light"><b>Vehicle_type</b> </label>
                             <input type="text" className="form-control" name="vehicle_type" value={input.vehicle_type} placeholder="Enter vehicle_type" onChange={inputHandler} required/>

                            </div>
                            

                        
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                             <label htmlFor="" className="form-label text-light"><b>Fuel_type</b></label>
                            <input type="tel" className="form-control" name="fuel_type" value={input.fuel_type} placeholder="Enter fuel_type" onChange={inputHandler} required/>
                        </div>
                         <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                             <label htmlFor="" className="form-label text-light"><b>Transmission
</b></label>
                            <input type="email" className="form-control" name="transmission" value={input.transmission} placeholder="Enter transmission" onChange={inputHandler}/>
                        </div>
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                             <label htmlFor="" className="form-label text-light"><b>Seating_capacity
</b></label>
                            <input type="text" className="form-control" name="seating_capacity" value={input.seating_capacity} placeholder="Enter seating_capacity" onChange={inputHandler} required/>
                        </div>
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                             <label htmlFor="" className="form-label text-light"><b>Rent_per_day
</b></label>
                            <input type="text" className="form-control" name="rent_per_day" value={input.rent_per_day} placeholder="Enter rent_per_day" onChange={inputHandler} required/>
                        </div>
                         <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                             <label htmlFor="" className="form-label text-light"><b>City
</b></label>
                            <input type="date" className="form-control" name="city" value={input.city} placeholder="Enter city" onChange={inputHandler}/>
                        </div>
                        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                             <label htmlFor="" className="form-label text-light"><b>Availability_status
</b></label>
                            <input type="text" className="form-control" name="availability_status" value={input.availability_status} placeholder="Enter availability_status" onChange={inputHandler}/>
                        </div>
                        
                        <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                             <button className="btn btn-submit " onClick={readValue}>
                                         Submit 
                                </button>
                        </div>
                       </div>
                       </div> 
                       
                    </div>
                </div>
            </div>
        </div>



    </div>
  )
}

export default AddCar
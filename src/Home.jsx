import react, { useState } from "react";
import "./Home.css"

function Home() {
 let[get,setget]=useState({});


function take(e){
    setget({...get,[e.target.name]:e.target.value})
}

function save(){
  let a =  JSON.parse(localStorage.getItem("information")) || [];
  a.push(get)
  localStorage.setItem("information",JSON.stringify(a))
}

    return (
        <>
            <div className="page-container">
                <div className="form-container">
                    <h1>Student Registration</h1>
                    <p className="subtitle">Fill in your details below</p>

                    <form>
                        <div className="input-group">
                            <label>Full Name</label>
                            <input type="text" onChange={take}  name="fullname" placeholder="Enter your full name" />
                        </div>

                        <div className="input-group">
                            <label>Email Address</label>
                            <input type="email" onChange={take}    name="email" placeholder="Enter your email" />
                        </div>

                        <div className="input-group">
                            <label>Phone Number</label>
                            <input type="tel" onChange={take}    name="Phonenumber" placeholder="Enter your phone number" />
                        </div>

                        <div className="input-group">
                            <label>Date of Birth</label>
                            <input onChange={take}    name="dob" type="date" />
                        </div>

                        <div className="input-group">
                            <label>Your course</label>

                            <input onChange={take}   name="course" type="tel" placeholder="Enter your course" />
                         
                        </div>

                
                        <div className="input-group">
                            <label>Address</label>
                            <textarea onChange={take}   name="Address" placeholder="Enter your address"></textarea>
                        </div>

                        <button type="button" onClick={save} className="submit-btn">
                            Click Me
                        </button>
                    </form>
                </div>
            </div>







        </>
    )
}

export { Home }
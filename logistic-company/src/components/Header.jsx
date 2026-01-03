import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
    const [open, setOpen] = useState(false)
  return (
   <>
    <div className="container-fluid bg-dark">
        <div className="row py-2 px-lg-5">
            <div className="col-lg-6 text-center text-lg-left mb-2 mb-lg-0">
                <div className="d-inline-flex align-items-center text-white">
                    {/* <small><i className="fa fa-phone-alt mr-2"></i>+012 345 6789</small> */}
                    <small><i className="fa fa-envelope mr-2"></i>Premiumtct@gmail.com</small>
                    <small className="px-3">|</small>
                </div>
            </div>
            {/* <div className="col-lg-6 text-center text-lg-right">
                <div className="d-inline-flex align-items-center">
                    <Link className="text-white px-2" to="">
                        <i className="fab fa-facebook-f"></i>
                    </Link>
                    <Link className="text-white px-2" to="">
                        <i className="fab fa-twitter"></i>
                    </Link>
                    <Link className="text-white px-2" to="">
                        <i className="fab fa-linkedin-in"></i>
                    </Link>
                    <Link className="text-white px-2" to="">
                        <i className="fab fa-instagram"></i>
                    </Link>
                    <Link className="text-white pl-2" to="">
                        <i className="fab fa-youtube"></i>
                    </Link>
                </div>
            </div> */}
        </div>
    </div>

    <div className="container-fluid p-0">
        <nav className="navbar navbar-expand-lg bg-light navbar-light py-3 py-lg-0 px-lg-5">
            <Link to="/" className="navbar-brand ml-lg-3">
                <h1 className="m-0 display-5 text-uppercase text-primary"><i className="fa fa-truck mr-2"></i>PremiumTcT</h1>
            </Link>
            <div className={open? "navbar-collapse justify-content-between px-lg-3" : "collapse navbar-collapse justify-content-between px-lg-3"} id="navbarCollapse">
                <div className="navbar-nav m-auto py-0">
                    <Link onClick={(open)=>setOpen(!open)} to="/" className="nav-item nav-link active">Home</Link>
                    <Link onClick={(open)=>setOpen(!open)} to="about" className="nav-item nav-link">About</Link>
                    <Link onClick={(open)=>setOpen(!open)} to="services" className="nav-item nav-link">Service</Link>
                    <Link onClick={(open)=>setOpen(!open)} to="tracking" className="nav-item nav-link">Track</Link>
                </div>   
            </div>
            <button onClick={(open)=>setOpen(open)} type="button" className="navbar-toggler" data-toggle="collapse" data-target="#navbarCollapse">
                <span className="navbar-toggler-icon"></span>
            </button>
        </nav>
    </div></>
  )
}

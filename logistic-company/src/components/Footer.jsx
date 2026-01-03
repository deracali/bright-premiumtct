import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <>
     <div class="container-fluid bg-dark text-white mt-5 py-5 px-sm-3 px-md-5">
        <div class="row pt-5">
            <div class="col-lg-7 col-md-6">
                <div class="row">
                    <div class="col-md-6 mb-5">
                        <h3 class="text-primary mb-4">Get In Touch</h3>
                        <p><i class="fa fa-map-marker-alt mr-2"></i>Florida, USA</p>
                        {/* <p><i class="fa fa-phone-alt mr-2"></i>+012 345 67890</p> */}
                        <p><i class="fa fa-envelope mr-2"></i>Premiumtct@gmail.com</p>
                        {/* <div class="d-flex justify-content-start mt-4">
                            <Link class="btn btn-outline-light btn-social mr-2" to="#"><i class="fab fa-twitter"></i></Link>
                            <Link class="btn btn-outline-light btn-social mr-2" to="#"><i class="fab fa-facebook-f"></i></Link>
                            <Link class="btn btn-outline-light btn-social mr-2" to="#"><i class="fab fa-linkedin-in"></i></Link>
                            <Link class="btn btn-outline-light btn-social" to="#"><i class="fab fa-instagram"></i></Link>
                        </div> */}
                    </div>
                    <div class="col-md-6 mb-5">
                        <h3 class="text-primary mb-4">Quick Links</h3>
                        <div class="d-flex flex-column justify-content-start">
                            <Link class="text-white mb-2" to="/"><i class="fa fa-angle-right mr-2"></i>Home</Link>
                            <Link class="text-white mb-2" to="about"><i class="fa fa-angle-right mr-2"></i>About Us</Link>
                            <Link class="text-white mb-2" to="/services"><i class="fa fa-angle-right mr-2"></i>Our Services</Link>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-lg-5 col-md-6 mb-5">
                <h3 class="text-primary mb-4">Newsletter</h3>
                <p>At PremiumTct, we're more than just a logistics company – we're your reliable partners in seamless global connectivity. With a relentless commitment to excellence, we've been transforming the way goods and information travel since our inception.</p>
                <div class="w-100">
                    <div class="input-group">
                        <input type="text" class="form-control border-light" style={{padding: "30px"}} placeholder="Your Email Address"/>
                        <div class="input-group-append">
                            <button class="btn btn-primary px-4">Sign Up</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="container-fluid bg-dark text-white border-top py-4 px-sm-3 px-md-5" style={{borderColor: "#3E3E4E !important;"}}>
        <div class="row">
            <div class="col-lg-6 text-center text-md-left mb-3 mb-md-0">
                <p class="m-0 text-white">&copy; <Link to="#">PremiumTct</Link>. All Rights Reserved. 
				
				
				
                </p>
            </div>
            <div class="col-lg-6 text-center text-md-right">
                <ul class="nav d-inline-flex">
                    <li class="nav-item">
                        <Link class="nav-link text-white py-0" to="#">Privacy</Link>
                    </li>
                    <li class="nav-item">
                        <Link class="nav-link text-white py-0" to="#">Terms</Link>
                    </li>
                    <li class="nav-item">
                        <Link class="nav-link text-white py-0" to="#">FAQs</Link>
                    </li>
                    <li class="nav-item">
                        <Link class="nav-link text-white py-0" to="mailto:Premiumtct@gmail.com">Help</Link>
                    </li>
                </ul>
            </div>
        </div>
    </div>
    </>
  )
}

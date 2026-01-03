import React, { useEffect, useRef } from 'react'
import Header from "../../assets/img/header.jpg"
import AboutImg from "../../assets/img/about.jpg"
import FeatureImg from "../../assets/img/feature.jpg"
import Team1 from "../../assets/img/team-1.jpg"
import Team2 from "../../assets/img/team-2.jpg"
import Team3 from "../../assets/img/team-3.jpg"
import Team4 from "../../assets/img/team-4.jpg"
import Blog1 from "../../assets/img/blog-1.jpg"
import Blog2 from "../../assets/img/blog-2.jpg"
import Video from "../../assets/video.mp4"

export default function Home({id, publicId, ...props }) {

        // const videoRef = useRef();
        // const cloudinaryRef = useRef();
        // const playerRef = useRef();
      
        // // Store the Cloudinary window instance to a ref when the page renders
      
        // useEffect(() => {
        //     if ( cloudinaryRef.current ) return;
        
        //     cloudinaryRef.current = window.cloudinary;
        
        //     playerRef.current = cloudinaryRef.current.videoPlayer(videoRef.current, {
        //       cloud_name: dmito8es3,
        //       secure: true
        //     });
        //   }, []);
         

  return (
  <>
  
    <div style={{ backgroundImage:`url(${Header})`}} className="jumbotron jumbotron-fluid mb-5">
        <div className="container text-center py-5">
            <h1 className="text-primary mb-4">Safe & Faster</h1>
            <h1 className="text-white display-3 mb-5">Logistics Services</h1>
            <div className="mx-auto" style={{width: "100%", maxWidth: "600px"}}>
                {/* <div className="input-group">
                    <input type="text" className="form-control border-light" style={{padding: "30px"}} placeholder="Tracking Id"/>
                    <div className="input-group-append">
                        <button className="btn btn-primary px-3">Track & Trace</button>
                    </div>
                </div> */}
            </div>
        </div>
    </div>

    <div className="container-fluid py-5">
        <div className="container">
            <div className="row align-items-center">
                <div className="col-lg-5 pb-4 pb-lg-0">
                    <img className="img-fluid w-100" src={AboutImg} alt=""/>
                    <div className="bg-primary text-dark text-center p-4">
                        <h3 className="m-0">25+ Years Experience</h3>
                    </div>
                </div>
                <div className="col-lg-7">
                    <h6 className="text-primary text-uppercase font-weight-bold">About Us</h6>
                    <h1 className="mb-4">Trusted & Faster Logistic Service Provider</h1>
                    <p className="mb-4">Welcome to PremiumTcT. We specialize in premium express services, providing seamless door-to-door shipping to over 200 countries, 295+ branches. Our mission is to unite individuals and enterprises across the globe.</p>
                    <div className="d-flex align-items-center pt-2">
                        {/* <button type="button" className="btn-play" data-toggle="modal"
                            data-src="https://www.youtube.com/embed/DWRcNpR6Kdc" data-target="#videoModal">
                            <span></span>
                        </button> */}
                        <h5 className="font-weight-bold m-0 ml-4">Play Video</h5>
                    </div>
                </div>
            </div>
        </div>
       
     
    </div>

    <div className="container-fluid bg-secondary my-5">
        <div className="container">
            <div className="row align-items-center">
                <div className="col-lg-7 py-5 py-lg-0">
                    <h6 className="text-primary text-uppercase font-weight-bold">WHY CHOOSE US</h6>
                    <h1 className="mb-4">We Are Professional Logistics & cargo Agency</h1>
                    <p className="mb-4">At PremiumTct, we're more than just a logistics company – we're your reliable partners in seamless global connectivity. With a relentless commitment to excellence, we've been transforming the way goods and information travel since our inception.</p>
                    <div className="row">
                        <div className="col-sm-4">
                            <h1 className="text-primary mb-2" data-toggle="counter-up">225</h1>
                            <h6 className="font-weight-bold mb-4">SKilled Experts</h6>
                        </div>
                        <div className="col-sm-4">
                            <h1 className="text-primary mb-2" data-toggle="counter-up">1050</h1>
                            <h6 className="font-weight-bold mb-4">Happy Clients</h6>
                        </div>
                        <div className="col-sm-4">
                            <h1 className="text-primary mb-2" data-toggle="counter-up">2500</h1>
                            <h6 className="font-weight-bold mb-4">Complete Projects</h6>
                        </div>
                    </div>
                </div>
                <div className="col-lg-5">
                    <div className="bg-primary py-5 px-4 px-sm-5">
                        <form className="py-5">
                            <div className="form-group">
                                <input type="text" className="form-control border-0 p-4" placeholder="Your Name" required="required" />
                            </div>
                            <div className="form-group">
                                <input type="email" className="form-control border-0 p-4" placeholder="Your Email" required="required" />
                            </div>
                            <div className="form-group">
                                <select className="custom-select border-0 px-4" style={{height: "47px"}}>
                                    <option selected>Select A Service</option>
                                    <option value="1">Ocean</option>
                                    <option value="2">Air</option>
                                    <option value="3">Land</option>
                                    <option value="3">Freight</option>
                                </select>
                            </div>
                            <div>
                                <button className="btn btn-dark btn-block border-0 py-3" type="submit">Get A Quote</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
  
    <div className="container-fluid pt-5">
        <div className="container">
            <div className="text-center pb-2">
                <h6 className="text-primary text-uppercase font-weight-bold">Our Services</h6>
                <h1 className="mb-4">Best Logistic Services</h1>
            </div>
            <div className="row pb-3">
                <div className="col-lg-3 col-md-6 text-center mb-5">
                    <div className="d-flex align-items-center justify-content-center bg-primary mb-4 p-4">
                        <i className="fa fa-2x fa-plane text-dark pr-3"></i>
                        <h6 className="text-white font-weight-medium m-0">Air Freight</h6>
                    </div>
                    <p>Experience the ultimate in swift deliveries with FlightSwift, the airborne extension of PremiumTct's services. When time is of the essence</p>
                    
                </div>
                <div className="col-lg-3 col-md-6 text-center mb-5">
                    <div className="d-flex align-items-center justify-content-center bg-primary mb-4 p-4">
                        <i className="fa fa-2x fa-ship text-dark pr-3"></i>
                        <h6 className="text-white font-weight-medium m-0">Ocean Freight</h6>
                    </div>
                    <p>Welcome to ShipSwift, a division of PremiumTct designed for international shipping needs. Our maritime logistics solutions provide a strategic advantage for businesses seeking to expand globally.</p>
                  
                </div>
                <div className="col-lg-3 col-md-6 text-center mb-5">
                    <div className="d-flex align-items-center justify-content-center bg-primary mb-4 p-4">
                        <i className="fa fa-2x fa-truck text-dark pr-3"></i>
                        <h6 className="text-white font-weight-medium m-0">Land Transport</h6>
                    </div>
                    <p>At PremiumTct, we understand the importance of ground-level connectivity. That's why we offer RoadSwift, a comprehensive road transportation service that complements our courier expertise.</p>
                  
                </div>
                <div className="col-lg-3 col-md-6 text-center mb-5">
                    <div className="d-flex align-items-center justify-content-center bg-primary mb-4 p-4">
                        <i className="fa fa-2x fa-store text-dark pr-3"></i>
                        <h6 className="text-white font-weight-medium m-0">Cargo Storage</h6>
                    </div>
                    <p>Welcome to WarehouseSwift, a division of PremiumTct that takes care of your storage needs. With secure and strategically located facilities</p>
                  
                </div>
            </div>
        </div>
    </div>

    <div className="container-fluid bg-secondary my-5">
        <div className="container">
            <div className="row align-items-center">
                <div className="col-lg-5">
                    <img className="img-fluid w-100" src={FeatureImg} alt=""/>
                </div>
                <div className="col-lg-7 py-5 py-lg-0">
                    <h1 className="mb-4">Faster, Safe and Trusted Logistics Services</h1>
                    <p className="mb-4">At PremiumTct, we don't just move packages – we move dreams, aspirations, and progress. With a global reach that spans across borders and oceans, we're here to redefine logistics, one swift delivery at a time. Join us on this exhilarating journey as we pave the way for a connected world, where distances are no match for our determinations.</p>
                    <ul className="list-inline">
                        <li><h6><i className="far fa-dot-circle text-primary mr-3"></i>Best In Industry</h6></li>
                        <li><h6><i className="far fa-dot-circle text-primary mr-3"></i>Emergency Services</h6></li>
                        <li><h6><i className="far fa-dot-circle text-primary mr-3"></i>24/7 Customer Support</h6></li>
                    </ul>
                    
                </div>
            </div>
        </div>
    </div>

   
    <div className="container-fluid pt-5">
        <div className="container">
            <div className="text-center pb-2">
                <h6 className="text-primary text-uppercase font-weight-bold">Delivery Team</h6>
                <h1 className="mb-4">Meet Our Delivery Team</h1>
            </div>
            <div className="row">
                <div className="col-lg-3 col-md-6">
                    <div className="team card position-relative overflow-hidden border-0 mb-5">
                        <img className="card-img-top" src={Team1} alt=""/>
                        <div className="card-body text-center p-0">
                            <div className="team-text d-flex flex-column justify-content-center bg-secondary">
                                <h5 className="font-weight-bold">James William</h5>
                                {/* <span>Designation</span> */}
                            </div>
                            {/* <div className="team-social d-flex align-items-center justify-content-center bg-primary">
                                <a className="btn btn-outline-dark btn-social mr-2" href="#"><i className="fab fa-twitter"></i></a>
                                <a className="btn btn-outline-dark btn-social mr-2" href="#"><i className="fab fa-facebook-f"></i></a>
                                <a className="btn btn-outline-dark btn-social mr-2" href="#"><i className="fab fa-linkedin-in"></i></a>
                                <a className="btn btn-outline-dark btn-social" href="#"><i className="fab fa-instagram"></i></a>
                            </div> */}
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6">
                    <div className="team card position-relative overflow-hidden border-0 mb-5">
                        <img className="card-img-top" src={Team2} alt=""/>
                        <div className="card-body text-center p-0">
                            <div className="team-text d-flex flex-column justify-content-center bg-secondary">
                                <h5 className="font-weight-bold">Micheal Joseph</h5>
                                {/* <span>Designation</span> */}
                            </div>
                            {/* <div className="team-social d-flex align-items-center justify-content-center bg-primary">
                                <a className="btn btn-outline-dark btn-social mr-2" href="#"><i className="fab fa-twitter"></i></a>
                                <a className="btn btn-outline-dark btn-social mr-2" href="#"><i className="fab fa-facebook-f"></i></a>
                                <a className="btn btn-outline-dark btn-social mr-2" href="#"><i className="fab fa-linkedin-in"></i></a>
                                <a className="btn btn-outline-dark btn-social" href="#"><i className="fab fa-instagram"></i></a>
                            </div> */}
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6">
                    <div className="team card position-relative overflow-hidden border-0 mb-5">
                        <img className="card-img-top" src={Team3} alt=""/>
                        <div className="card-body text-center p-0">
                            <div className="team-text d-flex flex-column justify-content-center bg-secondary">
                                <h5 className="font-weight-bold">Carol Donald</h5>
                                {/* <span>Designation</span> */}
                            </div>
                            {/* <div className="team-social d-flex align-items-center justify-content-center bg-primary">
                                <a className="btn btn-outline-dark btn-social mr-2" href="#"><i className="fab fa-twitter"></i></a>
                                <a className="btn btn-outline-dark btn-social mr-2" href="#"><i className="fab fa-facebook-f"></i></a>
                                <a className="btn btn-outline-dark btn-social mr-2" href="#"><i className="fab fa-linkedin-in"></i></a>
                                <a className="btn btn-outline-dark btn-social" href="#"><i className="fab fa-instagram"></i></a>
                            </div> */}
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6">
                    <div className="team card position-relative overflow-hidden border-0 mb-5">
                        <img className="card-img-top" src={Team4} alt=""/>
                        <div className="card-body text-center p-0">
                            <div className="team-text d-flex flex-column justify-content-center bg-secondary">
                                <h5 className="font-weight-bold">Charles David</h5>
                                {/* <span>Designation</span> */}
                            </div>
                            {/* <div className="team-social d-flex align-items-center justify-content-center bg-primary">
                                <a className="btn btn-outline-dark btn-social mr-2" href="#"><i className="fab fa-twitter"></i></a>
                                <a className="btn btn-outline-dark btn-social mr-2" href="#"><i className="fab fa-facebook-f"></i></a>
                                <a className="btn btn-outline-dark btn-social mr-2" href="#"><i className="fab fa-linkedin-in"></i></a>
                                <a className="btn btn-outline-dark btn-social" href="#"><i className="fab fa-instagram"></i></a>
                            </div> */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  
    {/* <div className="container-fluid py-5">
        <div className="container">
            <div className="text-center pb-2">
                <h6 className="text-primary text-uppercase font-weight-bold">Testimonial</h6>
                <h1 className="mb-4">Our Clients Say</h1>
            </div>
            <div className="owl-carousel testimonial-carousel">
                <div className="position-relative bg-secondary p-4">
                    <i className="fa fa-3x fa-quote-right text-primary position-absolute" style={{top: "-6px", right: "0"}}></i>
                    <div className="d-flex align-items-center mb-3">
                        <img className="img-fluid rounded-circle" src="img/testimonial-1.jpg" style={{width: "60px", height: "60px"}} alt=""/>
                        <div className="ml-3">
                            <h6 className="font-weight-semi-bold m-0">Client Name</h6>
                            <small>- Profession</small>
                        </div>
                    </div>
                    <p className="m-0">Sed ea amet kasd elitr stet, stet rebum et ipsum est duo elitr clita lorem. Dolor ipsum sanct clita</p>
                </div>
                <div className="position-relative bg-secondary p-4">
                    <i className="fa fa-3x fa-quote-right text-primary position-absolute" style={{top: "6px", right: "0"}}></i>
                    <div className="d-flex align-items-center mb-3">
                        <img className="img-fluid rounded-circle" src="img/testimonial-2.jpg" style={{width: "60px", height: "60px"}} alt=""/>
                        <div className="ml-3">
                            <h6 className="font-weight-semi-bold m-0">Client Name</h6>
                            <small>- Profession</small>
                        </div>
                    </div>
                    <p className="m-0">Sed ea amet kasd elitr stet, stet rebum et ipsum est duo elitr clita lorem. Dolor ipsum sanct clita</p>
                </div>
                <div className="position-relative bg-secondary p-4">
                    <i className="fa fa-3x fa-quote-right text-primary position-absolute" style={{top: "-6px", right: "0"}}></i>
                    <div className="d-flex align-items-center mb-3">
                        <img className="img-fluid rounded-circle" src="img/testimonial-3.jpg" style={{width: "60px", height: "60px"}} alt=""/>
                        <div className="ml-3">
                            <h6 className="font-weight-semi-bold m-0">Client Name</h6>
                            <small>- Profession</small>
                        </div>
                    </div>
                    <p className="m-0">Sed ea amet kasd elitr stet, stet rebum et ipsum est duo elitr clita lorem. Dolor ipsum sanct clita</p>
                </div>
                <div className="position-relative bg-secondary p-4">
                    <i className="fa fa-3x fa-quote-right text-primary position-absolute" style={{top: "-6px", right: "0"}}></i>
                    <div className="d-flex align-items-center mb-3">
                        <img className="img-fluid rounded-circle" src="img/testimonial-4.jpg" style={{width: "60px", height: "60px"}} alt=""/>
                        <div className="ml-3">
                            <h6 className="font-weight-semi-bold m-0">Client Name</h6>
                            <small>- Profession</small>
                        </div>
                    </div>
                    <p className="m-0">Sed ea amet kasd elitr stet, stet rebum et ipsum est duo elitr clita lorem. Dolor ipsum sanct clita</p>
                </div>
            </div>
        </div>
    </div> */}

<div class="container-fluid pt-5">
        <div class="container">
            <div class="text-center pb-2">
                <h6 class="text-primary text-uppercase font-weight-bold">Our Blog</h6>
                <h1 class="mb-4">Latest From Blog</h1>
            </div>
            <div class="row">
                <div class="col-md-6 mb-5">
                    <div class="position-relative">
                        <img class="img-fluid w-100" src={Blog1} alt=""/>
                       
                    </div>
                  
                </div>
                <div class="col-md-6 mb-5">
                    <div class="position-relative">
                        <img class="img-fluid w-100" src={Blog2} alt=""/>
                       
                    </div>
                    
                </div>
            </div>
        </div>
    </div>
 
      {/* <div style={{ width: '100%', aspectRatio: `${props.width} / ${props.height}`}}>
      <video
        ref={videoRef}
        id={id}
        className="cld-video-player cld-fluid"
        controls
        autoPlay
        data-cld-public-id={Video}
        
      />
    </div> */}

    <a href="#" className="btn btn-lg btn-primary back-to-top"><i className="fa fa-angle-double-up"></i></a>
</>
  )
}

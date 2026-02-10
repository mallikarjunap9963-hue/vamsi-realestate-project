
import Header from '../components/header'
import Footer from '../components/footer'
import { NavLink } from 'react-router'

const Information = () => {
    return (
        <>
            <Header />

            <div className="container-fluid p-0">
                <div id="propertyCarousel" className="carousel slide mb-4 position-relative" data-bs-ride="carousel">

                    <div className="breadcrumb-overlay">
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb mb-0">
                                <li className="breadcrumb-item active">
                                  <NavLink to="/home">Home</NavLink>
                                </li>
                                <li className="breadcrumb-item active" aria-current="page">
                                    Projects
                                </li>
                            </ol>
                        </nav>
                    </div>


                    <div className="carousel-inner rounded">

                        <div className="carousel-item active">
                            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c" className="d-block w-100"
                                height="480" style={{ objectFit: 'cover' }} />
                        </div>

                        <div className="carousel-item">
                            <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c" className="d-block w-100"
                                height="480" style={{ objectFit: 'cover' }} />
                        </div>

                        <div className="carousel-item">
                            <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea" className="d-block w-100"
                                height="480" style={{ objectFit: 'cover' }} />
                        </div>



                        <div className="carousel-item">
                            <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c" className="d-block w-100"
                                height="480" style={{ objectFit: 'cover' }} />
                        </div>

                    </div>

                    <button className="carousel-control-prev" data-bs-target="#propertyCarousel" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon"></span>
                    </button>
                    <button className="carousel-control-next" data-bs-target="#propertyCarousel" data-bs-slide="next">
                        <span className="carousel-control-next-icon"></span>
                    </button>
                </div>
            </div>



            <div className="container mb-5">
                <div className="row g-4">


                    <div className="col-lg-8">
                        <h2 className="fw-bold">Myhome Hub</h2>
                        <p className="text-muted">Madapur, Hyderabad</p>

                        <p>
                            Myhome Hub is a premium residential villa located in one of Hyderabad’s
                            most demanded neighborhoods. Designed with modern architecture,
                            excellent ventilation, and high-quality materials.
                        </p>

                        <h5 className="fw-bold mt-4">Property Features</h5>
                        <ul className="list-unstyled feature-list">
                            <li><i className="bi bi-house-door"></i> 3 Spacious Bedrooms</li>
                            <li><i className="bi bi-droplet"></i> 2 Modern Bathrooms</li>
                            <li><i className="bi bi-aspect-ratio"></i> 1200 Sqft Built-up Area</li>
                            <li><i className="bi bi-car-front"></i> Covered Parking</li>
                            <li><i className="bi bi-shield-check"></i> 24/7 Security</li>
                        </ul>

                        <h5 className="fw-bold mt-5">Why Choose Vamsiram Newmark?</h5>

                        <div className="row g-3 mt-3">
                            <div className="col-md-6">
                                <div className="trust-box">
                                    <i className="bi bi-patch-check"></i>
                                    <span>10+ Years Industry Experience</span>
                                </div>
                            </div>

                            <div className="col-md-6">
                                <div className="trust-box">
                                    <i className="bi bi-people"></i>
                                    <span>500+ Happy Families</span>
                                </div>
                            </div>

                            <div className="col-md-6">
                                <div className="trust-box">
                                    <i className="bi bi-bank"></i>
                                    <span>Approved by Leading Banks</span>
                                </div>
                            </div>

                            <div className="col-md-6">
                                <div className="trust-box">
                                    <i className="bi bi-headset"></i>
                                    <span>Dedicated Relationship Manager</span>
                                </div>
                            </div>
                        </div>

                    </div>



                    <div className="col-lg-4">
                        <div className="price-box sticky-top">
                            <span className="badge bg-success mb-2">Ready to Move</span>

                            <h3 className="fw-bold text-primary">₹ 5,00,00,000</h3>
                            <p className="text-muted mb-3">Madhapur, Hyderabad</p>

                            <ul className="list-unstyled small mb-3">
                                <li>✔ Bank Loan offer</li>
                                <li>✔ Legal Assistance</li>
                                <li>✔ Verified Property</li>
                            </ul>

                            <button className="btn btn-primary w-100 mb-2">
                                <i className="bi bi-telephone"></i> Contact Agent
                            </button>

                            <button className="btn btn-outline-success w-100">
                                <i className="bi bi-whatsapp"></i> WhatsApp
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container my-4">
                <div className="row text-center g-3">
                    <div className="col-md-3">
                        <div className="highlight-box">
                            <i className="bi bi-house-door"></i>
                            <h6>Villa</h6>
                            <small>Property Type</small>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="highlight-box">
                            <i className="bi bi-aspect-ratio"></i>
                            <h6>1200 Sqft</h6>
                            <small>Built-up Area</small>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="highlight-box">
                            <i className="bi bi-car-front"></i>
                            <h6>2</h6>
                            <small>Parking</small>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="highlight-box">
                            <i className="bi bi-shield-check"></i>
                            <h6>24/7</h6>
                            <small>Security</small>
                        </div>
                    </div>
                </div>
            </div>




            <Footer />
        </>
    )
}

export default Information
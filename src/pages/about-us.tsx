import Header from "../components/header"
import Footer from "../components/footer"
import { NavLink } from "react-router"

const AboutUsPage = () => {
    return (
        <>
        <Header />
         <section className="breadcrumb-section d-flex  align-items-center">
    <div className="container text-center text-white">
        <h1 className="breadcrumb-title">ABOUT US</h1>

        <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center mb-0">
                <li className="breadcrumb-item">
                  <NavLink to="/home">Home</NavLink>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                    About Us
                </li>
            </ol>
        </nav>
    </div>
</section>


    <section className="py-5 bg-light lifestyle-section ">
        <div className="container">
            <div className="row align-items-center g-5">

              
                <div className="col-lg-6">
                    <img src="https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHJlYWwlMjBlc3RhdGV8ZW58MHx8MHx8fDA%3D" alt="Lifestyle" className="img-fluid rounded lifestyle-img"/>
                </div>

               


                
                <div className="col-lg-6">
                    <h3 className="fw-semibold mb-3">
                        A Lifestyle of Infinite Possibilities
                    </h3>

                    <p className="text-muted mb-4">
                        From wellness to work, from celebration to solitude — everything is designed
                        to match the rhythm of your life. Our thoughtfully planned communities blend
                        modern design with everyday comfort.
                    </p>

                    <ul className="list-unstyled">
                        <li className="d-flex mb-3">
                            <span className="me-3 text-primary fs-5">✔</span>
                            <span>
                                <strong>50,000+ Sq. Ft. Clubhouse</strong> with lounges, spa, fitness zones & infinity
                                pool
                            </span>
                        </li>
                        <li className="d-flex mb-3">
                            <span className="me-3 text-primary fs-5">✔</span>
                            <span>
                                <strong>80% Open Spaces</strong> with themed landscaping and green walkways
                            </span>
                        </li>
                        <li className="d-flex mb-3">
                            <span className="me-3 text-primary fs-5">✔</span>
                            <span>
                                <strong>Prime Locations</strong> with excellent connectivity and future growth
                            </span>
                        </li>
                        <li className="d-flex mb-3">
                            <span className="me-3 text-primary fs-5">✔</span>
                            <span>
                                <strong>Prime Locations</strong> Customer-Centric Approach ensuring transparency, trust,
                                and timely delivery
                            </span>
                        </li>
                    </ul>


                </div>
            </div>
        </div>
    </section>

    <section className="premium-features  py-5">
        <div className="container">

           
            <div className="text-center mb-5">
                <h2 className="premium-title">EXCLUSIVE REAL ESTATE FEATURES</h2>
                <p className="premium-subtitle col-lg-8 mx-auto">
                    Crafted for luxury living, smart investments, and a seamless home-buying experience.
                </p>
            </div>

            
            <div className="row g-4">

               
                <div className="col-lg-4 col-md-6">
                    <div className="premium-card">
                        <img src="https://images.unsplash.com/photo-1568605114967-8130f3a36994" alt="Luxury Homes"/>
                        <div className="card-content">
                            <i className="bi bi-house-heart"></i>
                            <h5>Luxury Curated Homes</h5>
                            <p>
                                Hand-picked premium apartments, villas, and penthouses from
                                top-tier developers with world-className amenities.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4 col-md-6">
                    <div className="premium-card">
                        <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e" alt="Verified Properties"/>
                        <div className="card-content">
                            <i className="bi bi-shield-check"></i>
                            <h5>100% Verified Properties</h5>
                            <p>
                                Legal verification, clear titles, RERA compliance,
                                and transparent documentation for complete peace of mind.
                            </p>
                        </div>
                    </div>
                </div>

                
                <div className="col-lg-4 col-md-6">
                    <div className="premium-card">
                        <img src="https://images.unsplash.com/photo-1582407947304-fd86f028f716" alt="Virtual Tours"/>
                        <div className="card-content">
                            <i className="bi bi-camera-video"></i>
                            <h5>Virtual Site Visits</h5>
                            <p>
                                Experience immersive 3D walkthroughs, drone views,
                                and floor-plan previews before you visit.clear titles in the project.
                            </p>
                        </div>
                    </div>
                </div>

                
                <div className="col-lg-4 col-md-6">
                    <div className="premium-card">
                        <img src="https://images.unsplash.com/photo-1556745757-8d76bdb6984b" alt="Smart Investment"/>
                        <div className="card-content">
                            <i className="bi bi-graph-up-arrow"></i>
                            <h5>Smart Investment Insights</h5>
                            <p>
                                AI-driven price trends, rental yield analysis,
                                and future appreciation forecasts.Approach ensuring transparency, trust,
                                and timely delivery
                            </p>
                        </div>
                    </div>
                </div>

               
                <div className="col-lg-4 col-md-6">
                    <div className="premium-card">
                        <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952" alt="Home Loan"/>
                        <div className="card-content">
                            <i className="bi bi-bank"></i>
                            <h5>Hassle-Free Home Loans</h5>
                            <p>
                                Tie-ups with leading banks & NBFCs offering
                                lowest interest rates and fast approvals.Approach ensuring transparency.
                            
                            </p>
                        </div>
                    </div>
                </div>

               
                <div className="col-lg-4 col-md-6">
                    <div className="premium-card">
                        <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c" alt="After Sales"/>
                        <div className="card-content">
                            <i className="bi bi-headset"></i>
                            <h5> Relationship Manager</h5>
                            <p>
                                Tie-ups with leading banks & NBFCs offering
                                lowest interest rates and fast approvals.Approach ensuring transparency.
                            
                                
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>
    <section className="real-estate-ecosystem py-5 bg-light">
        <div className="container">

            
            <div className="text-center mb-5">
                <h2 className="ecosystem-title">OUR REAL ESTATE ECOSYSTEM</h2>
                <p className="ecosystem-subtitle col-lg-8 mx-auto">
                    More than listings — we deliver trust, transparency, and complete lifecycle support.
                </p>
            </div>

            <div className="row g-4">

                
                <div className="col-lg-4 col-md-6">
                    <div className="eco-card">
                        <i className="bi bi-file-earmark-text"></i>
                        <h5>Legal & Documentation Assistance</h5>
                        <p>
                            Sale deed, agreement, encumbrance certificate,
                            Khata, and bank-legal verified documentation handled by experts.
                        </p>
                    </div>
                </div>

                <div className="col-lg-4 col-md-6">
                    <div className="eco-card">
                        <i className="bi bi-buildings"></i>
                        <h5>Trusted Developer Network</h5>
                        <p>
                            Projects from reputed builders with proven delivery history,
                            construction quality, and financial stability.
                        </p>
                    </div>
                </div>

               
                <div className="col-lg-4 col-md-6">
                    <div className="eco-card">
                        <i className="bi bi-geo"></i>
                        <h5>Micro-Market Analysis</h5>
                        <p>
                            Location-based growth study covering infrastructure,
                            connectivity, schools, IT hubs, and appreciation potential.
                        </p>
                    </div>
                </div>

                
                <div className="col-lg-4 col-md-6">
                    <div className="eco-card">
                        <i className="bi bi-house-gear"></i>
                        <h5>Post-Purchase Services</h5>
                        <p>
                            Interior referrals, property management,
                            resale assistance, and rental support after possession.
                        </p>
                    </div>
                </div>

                
                <div className="col-lg-4 col-md-6">
                    <div className="eco-card">
                        <i className="bi bi-people-fill"></i>
                        <h5>Channel Partner & Broker Network</h5>
                        <p>
                            Strong on-ground partner ecosystem ensuring
                            faster deals, better negotiation, and local insights.
                        </p>
                    </div>
                </div>

                
                <div className="col-lg-4 col-md-6">
                    <div className="eco-card">
                        <i className="bi bi-shield-lock-fill"></i>
                        <h5>RERA & Compliance Transparency</h5>
                        <p>
                            RERA-approved listings with complete disclosures,
                            construction timelines, approvals, and risk clarity.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    </section>
    <section className="distance-map py-5">
        <div className="container">

            <div className="text-center mb-5">
                <h2 className="distance-title">DISTANCE & CONNECTIVITY MAP</h2>
                <p className="distance-subtitle col-lg-8 mx-auto">
                    Everything that matters — work, education, healthcare, and lifestyle — just minutes away.
                </p>
            </div>

            <div className="row align-items-center g-5">

               
                <div className="col-lg-6">
                    <div className="map-box">
                        <img src="https://images.unsplash.com/photo-1570129477492-45c003edd2be" alt="Location Map"
                            className="img-fluid"/>
                        <div className="center-point">
                            <i className="bi bi-geo-fill"></i>
                            <span>Project Location</span>
                        </div>
                    </div>
                </div>

                <div className="col-lg-6">
                    <div className="distance-list">

                        <div className="distance-item">
                            <i className="bi bi-building"></i>
                            <div>
                                <h6>IT & Business Hub</h6>
                                <p>6 km • 15 mins drive</p>
                            </div>
                        </div>

                        <div className="distance-item">
                            <i className="bi bi-train-front"></i>
                            <div>
                                <h6>Metro / Railway Station</h6>
                                <p>4 km • 10 mins drive</p>
                            </div>
                        </div>

                        <div className="distance-item">
                            <i className="bi bi-airplane"></i>
                            <div>
                                <h6>International Airport</h6>
                                <p>28 km • 40 mins drive</p>
                            </div>
                        </div>

                        <div className="distance-item">
                            <i className="bi bi-hospital"></i>
                            <div>
                                <h6>Multi-Specialty Hospital</h6>
                                <p>3 km • 8 mins drive</p>
                            </div>
                        </div>

                        <div className="distance-item">
                            <i className="bi bi-mortarboard"></i>
                            <div>
                                <h6>International Schools</h6>
                                <p>2 km • 5 mins drive</p>
                            </div>
                        </div>

                        <div className="distance-item">
                            <i className="bi bi-bag"></i>
                            <div>
                                <h6>Malls & Entertainment Zones</h6>
                                <p>5 km • 12 mins drive</p>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    </section>



        <Footer />
        </>
    )
}

export default AboutUsPage
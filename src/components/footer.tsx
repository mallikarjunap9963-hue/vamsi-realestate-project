

const Footer = () => {
  return (
     <footer className="bg-dark text-light pt-5">
        <div className="container">

            <div className="row g-4">

                <div className="col-lg-3 col-md-6">
                    <img src="https://vamsiramnewmark.com/wp-content/uploads/2025/08/Newmark_logo.svg"
                        alt="Vamsiram Newmark Logo" className="footer-logo mb-3"/>

                    <p className="small text-secondary">
                        We are Hyderabad’s most trusted real estate brand, offering premium
                        residential & commercial properties with transparency and quality.
                    </p>

                    
                    <div className="d-flex gap-3 mt-3">
                        <a href="#" className="text-light fs-5"><i className="bi bi-facebook"></i></a>
                        <a href="#" className="text-light fs-5"><i className="bi bi-instagram"></i></a>
                        <a href="#" className="text-light fs-5"><i className="bi bi-twitter-x"></i></a>
                        <a href="#" className="text-light fs-5"><i className="bi bi-linkedin"></i></a>
                    </div>
                </div>

               
                <div className="col-lg-3 col-md-6">
                    <h5 className="fw-semibold mb-3">Contact Info</h5>
                    <ul className="list-unstyled small text-secondary">
                        <li className="mb-2">
                            <i className="bi bi-telephone-fill text-warning me-2"></i>
                            <a href="tel:8639331735" className="text-secondary text-decoration-none">
                                +91 86393 31735
                            </a>
                        </li>
                        <li className="mb-2">
                            <i className="bi bi-envelope-fill text-warning me-2"></i>
                            <a href="mailto:info@realestate.com" className="text-secondary text-decoration-none">
                                info@realestate.com
                            </a>
                        </li>
                        <li className="mb-2">
                            <i className="bi bi-geo-alt-fill text-warning me-2"></i>
                            Madhapur, Hyderabad – 500081
                        </li>
                        <li>
                            <i className="bi bi-clock-fill text-warning me-2"></i>
                            Mon – Fri: 9:00 AM – 9:00 PM
                        </li>
                    </ul>
                </div>

               
                <div className="col-lg-3 col-md-6">
                    <h5 className="fw-semibold mb-3">Quick Links</h5>
                    <ul className="list-unstyled small">
                        <li className="mb-2"><a href="project1.html" className="text-secondary text-decoration-none">Home</a>
                        </li>
                        <li className="mb-2"><a href="about.html" className="text-secondary text-decoration-none">About Us</a>
                        </li>
                        <li className="mb-2"><a href="property.html"
                                className="text-secondary text-decoration-none">Projects</a></li>
                        <li className="mb-2"><a href="gallery.html" className="text-secondary text-decoration-none">Gallery</a>
                        </li>
                        <li className="mb-2"><a href="Features.html" className="text-secondary text-decoration-none">Blogs</a>
                        </li>
                        <li><a href="contact us.html" className="text-secondary text-decoration-none">Contact Us</a></li>
                    </ul>
                </div>

               
                <div className="col-lg-3 col-md-6">
                    <h5 className="fw-semibold mb-3">Projects</h5>
                    <ul className="list-unstyled small">
                        <li className="mb-2"><a href="#" className="text-secondary text-decoration-none">Myhome Hub
                            </a>
                        </li>
                        <li className="mb-2"><a href="#" className="text-secondary text-decoration-none">Deva Mansion</a>
                        </li>
                        <li className="mb-2"><a href="#" className="text-secondary text-decoration-none">Pavithra Prem Niavas
                            </a>
                        </li>
                        <li className="mb-2"><a href="#" className="text-secondary text-decoration-none">Malayisian Township</a>
                        </li>
                        <li><a href="#" className="text-secondary text-decoration-none">KVR Towers</a></li>
                        <li><a href="#" className="text-secondary text-decoration-none">Clock Towers</a></li>

                    </ul>
                </div>

            </div>

            <hr className="border-secondary my-4"/>

           
            <div className="text-center small text-secondary pb-3">
                © 2026 Vamsiram Newmark.All right reserved -by Sunseaz technologies.
            </div>

        </div>
    </footer>
  )
}

export default Footer
import Footer from "../components/footer"
import Header from "../components/header"
const ContactUsPage = () => {
  return (
   <>
   <Header />
    <section className="breadcrumb-section d-flex align-items-center">
        <div className="container text-center text-white">
            <h1 className="breadcrumb-title">Contact Us</h1>

            <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item">
                        <a href="project1.html">Home</a>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                        Contact Us
                    </li>
                </ol>
            </nav>
        </div>
    </section>
    <section className="contact-wrapper">
  <div className="container">

   
    <div className="reach-box">
      <div className="reach-img">
        <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837" />
      </div>

      <div className="reach-content">
        <h3>Reach Us</h3>
        <p>
          If you wish to contact Vamsiram Newmark, please select the appropriate
          option below based on your enquiry.
        </p>

        <div className="reach-grid">
          <div className="reach-item">
            <span>📞</span>
            <h6>Sales</h6>
            <p>sales@vamsiram.com</p>
          </div>

          <div className="reach-item">
            <span>📦</span>
            <h6>Procurement</h6>
            <p>purchase@vamsiram.com</p>
          </div>

          <div className="reach-item">
            <span>💼</span>
            <h6>Careers</h6>
            <p>careers@vamsiram.com</p>
          </div>
        </div>
      </div>
    </div>

    <div className="office-section">
      <h3>Our Office</h3>

      <div className="office-tabs">
        <span className="active">Hyderabad</span>
        
      </div>

      <div className="office-card">
        <iframe
          src="https://www.google.com/maps?q=Vamsiram%20Hyderabad&output=embed">
        </iframe>

        <div className="office-info">
          <h5>VAMSIRAM NEWMARK</h5>
          <p>
            Corporate Office: 8-2-684/A, Road No.12, Banjara Hills,
            Hyderabad – 500034
          </p>
          <p><strong>Phone:</strong> +91 40 4567 8900</p>
        </div>
      </div>
    </div>

  </div>
</section>

 
    <section className="enquiry-section">
        <div className="container">
            <div className="row align-items-center enquiry-box">

                
                <div className="col-lg-6 p-5">
                    <form>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <input type="text" className="form-control custom-input" placeholder="Enter First Name*"
                                    required/>
                            </div>
                            <div className="col-md-6">
                                <input type="text" className="form-control custom-input" placeholder="Enter Last Name"/>
                            </div>

                            <div className="col-md-6">
                                <input type="email" className="form-control custom-input" placeholder="Enter Email*"
                                    required/>
                            </div>

                            <div className="col-md-6">
                                <div className="input-group">
                                    <span className="input-group-text country-code">🇮🇳 +91</span>
                                    <input type="tel" className="form-control custom-input" placeholder="Phone Number"
                                        required/>
                                </div>
                            </div>

                            <div className="col-12">
                                <select className="form-select custom-input" required>
                                    <option selected disabled>Select Property Type*</option>
                                    <option>Apartment</option>
                                    <option>Villa</option>
                                    <option>Plot</option>
                                </select>
                            </div>

                            <div className="col-12">
                                <div className="form-check small">
                                    <input className="form-check-input" type="checkbox" required/>
                                    <label className="form-check-label">
                                        I authorize Aparna Constructions to contact me via Email, SMS or Call.
                                        <a href="#" className="privacy-link">Privacy Policy</a>
                                    </label>
                                </div>
                            </div>

                            <div className="text-start mt-3">
                                <button type="submit" className="btn enquire-btn btn-primary ">
                                    Enquire Now
                                </button>
                            </div>

                        </div>
                    </form>
                </div>

               
                <div className="col-lg-6 enquiry-image"></div>

            </div>
        </div>
    </section>




   <Footer/>
   </>
  )
}

export default ContactUsPage
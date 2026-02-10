import Footer from "../components/footer"
import Header from "../components/header"
import { NavLink } from "react-router"
import { blogs } from "../data/blogs.data"

const BlogsPage = () => {
    return (
        <>
            <Header />
            <section className="breadcrumb-section d-flex align-items-center">
                <div className="container text-center text-white">
                    <h1 className="breadcrumb-title">BLOGS</h1>

                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center mb-0">
                            <li className="breadcrumb-item">
                                <NavLink to="/home">Home</NavLink>
                            </li>
                            <li className="breadcrumb-item active" aria-current="page">
                                Blogs
                            </li>
                        </ol>
                    </nav>
                </div>
            </section>


            <section className="blog-section-premium py-5">
                <div className="container">


                    <div className="text-center mb-5">
                        <h2 className="fw-bold display-6">LATEST INSIGHTS &MARKET UPDATES</h2>

                        <p className="blog-subtitle">
                            Expert opinions, property trends & smart investment guidance
                        </p>
                    </div>
                    <div className="row g-4">
                        {blogs.map((blog, index) => (
                            <div className="col-lg-4 col-md-6" key={index}>
                                <div className="premium-blog-card">
                                    <div className="blog-img">
                                        <img src={blog.image_url} alt={blog.heading} />
                                       
                                    </div>

                                    <div className="blog-body">
                                        <span className="blog-date">{blog.date}</span>
                                        <h5>{blog.heading}</h5>
                                        <p>{blog.description}</p>

                                        <NavLink to={`/blogs/${blog.slug}`} className="blog-link">
                                            Read Full Article →
                                        </NavLink>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>



                </div>
            </section>

            <section className="testimonials-section py-3">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold display-6"> OUR CLIENTS SAY</h2>
                    </div>

                    <div id="testimonialCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel"
                        data-bs-interval="4000">

                        <div className="carousel-inner">


                            <div className="carousel-item active">
                                <div className="row justify-content-center">

                                    <div className="col-lg-6 col-md-6 mb-4">
                                        <div className="testimonial-card text-center p-4">
                                            <img src="https://randomuser.me/api/portraits/women/44.jpg" className="client-img mb-3" />
                                            <h6 className="mb-0">Monika</h6>
                                            <small className="text-muted d-block mb-3">Manager at ColdHawk Inc.</small>
                                            <p className="testimonial-text">
                                                “Outstanding service with great attention to detail. Highly professional
                                                team.“The team delivered outstanding service with great attention to detail.
                                                Their professionalism and clear communication made the entire process smooth and
                                                stress-free.”
                                            </p>
                                            <span className="testimonial-arrow"></span>
                                        </div>
                                    </div>

                                    <div className="col-lg-6 col-md-6 mb-4">
                                        <div className="testimonial-card text-center p-4">
                                            <img src="https://randomuser.me/api/portraits/women/65.jpg" className="client-img mb-3" />
                                            <h6 className="mb-0">Varasha Reddy</h6>
                                            <small className="text-muted d-block mb-3">Founder of WebFlex Inc.</small>
                                            <p className="testimonial-text">
                                                “Innovative solutions and excellent execution. Truly reliable professionals.“The
                                                team delivered outstanding service with great attention to detail. Their
                                                professionalism and clear communication made the entire process smooth and
                                                stress-free.”
                                            </p>
                                            <span className="testimonial-arrow"></span>
                                        </div>
                                    </div>

                                </div>
                            </div>


                            <div className="carousel-item">
                                <div className="row justify-content-center">

                                    <div className="col-lg-6 col-md-6 mb-4">
                                        <div className="testimonial-card text-center p-4">
                                            <img src="https://randomuser.me/api/portraits/men/32.jpg" className="client-img mb-3" />
                                            <h6 className="mb-0">arjun</h6>
                                            <small className="text-muted d-block mb-3">Product Manager</small>
                                            <p className="testimonial-text">
                                                “Very smooth process and clear communication throughout the project.“The team
                                                delivered outstanding service with great attention to detail. Their
                                                professionalism and clear communication made the entire process smooth the
                                                various and stress-free.”
                                            </p>
                                            <span className="testimonial-arrow"></span>
                                        </div>
                                    </div>

                                    <div className="col-lg-6 col-md-6 mb-4">
                                        <div className="testimonial-card text-center p-4">
                                            <img src="https://randomuser.me/api/portraits/women/21.jpg" className="client-img mb-3" />
                                            <h6 className="mb-0">Sai</h6>
                                            <small className="text-muted d-block mb-3">Marketing Head</small>
                                            <p className="testimonial-text">
                                                “Their attention to detail and design quality is exceptional.“The team delivered
                                                outstanding service with great attention to detail. Their professionalism and
                                                clear communication made the entire process entrie in the also smooth and
                                                stress-free.”
                                            </p>
                                            <span className="testimonial-arrow"></span>
                                        </div>
                                    </div>

                                </div>
                            </div>


                            <div className="carousel-item">
                                <div className="row justify-content-center">

                                    <div className="col-lg-6 col-md-6 mb-4">
                                        <div className="testimonial-card text-center p-4">
                                            <img src="https://randomuser.me/api/portraits/men/41.jpg" className="client-img mb-3" />
                                            <h6 className="mb-0">Suresh Kumar</h6>
                                            <small className="text-muted d-block mb-3">Real Estate Investor</small>
                                            <p className="testimonial-text">
                                                “Premium quality work delivered on time. Highly recommended.“The team delivered
                                                outstanding service with great attention to detail. Their professionalism and
                                                clear communication made at also very the entire process smooth and
                                                stress-free.”
                                            </p>
                                            <span className="testimonial-arrow"></span>
                                        </div>
                                    </div>

                                    <div className="col-lg-6 col-md-6 mb-4">
                                        <div className="testimonial-card text-center p-4">
                                            <img src="https://randomuser.me/api/portraits/women/39.jpg" className="client-img mb-3" />
                                            <h6 className="mb-0">VENU</h6>
                                            <small className="text-muted d-block mb-3">Business Consultant</small>
                                            <p className="testimonial-text">
                                                “Professional, responsive, and innovative team.“The team delivered outstanding
                                                service with great attention to detail. Their professionalism and clear
                                                communication made the entire process almost sector smooth and stress-free.”
                                            </p>
                                            <span className="testimonial-arrow"></span>
                                        </div>
                                    </div>

                                </div>
                            </div>


                            <div className="carousel-item">
                                <div className="row justify-content-center">

                                    <div className="col-lg-6 col-md-6 mb-4">
                                        <div className="testimonial-card text-center p-4">
                                            <img src="https://randomuser.me/api/portraits/men/55.jpg" className="client-img mb-3" />
                                            <h6 className="mb-0">Yaswanth</h6>
                                            <small className="text-muted d-block mb-3">Startup Founder</small>
                                            <p className="testimonial-text">
                                                “They truly understand client needs and business goals.“The team delivered
                                                outstanding service with great attention to detail. Their professionalism and
                                                clear communication made the entire process the smooth and stress-free.”
                                            </p>
                                            <span className="testimonial-arrow"></span>
                                        </div>
                                    </div>

                                    <div className="col-lg-6 col-md-6 mb-4">
                                        <div className="testimonial-card text-center p-4">
                                            <img src="https://randomuser.me/api/portraits/women/50.jpg" className="client-img mb-3" />
                                            <h6 className="mb-0">Dharish</h6>
                                            <small className="text-muted d-block mb-3">Operations Manager</small>
                                            <p className="testimonial-text">
                                                “Reliable team with modern design thinking.“The team delivered outstanding
                                                service with great attention to detail. Their professionalism and clear
                                                communication made the entire which is process smooth and stress-free.”
                                            </p>
                                            <span className="testimonial-arrow"></span>
                                        </div>
                                    </div>

                                </div>
                            </div>


                            <div className="carousel-item">
                                <div className="row justify-content-center">

                                    <div className="col-lg-6 col-md-6 mb-4">
                                        <div className="testimonial-card text-center p-4">
                                            <img src="https://randomuser.me/api/portraits/men/62.jpg" className="client-img mb-3" />
                                            <h6 className="mb-0">Naveen</h6>
                                            <small className="text-muted d-block mb-3">Construction Lead</small>
                                            <p className="testimonial-text">
                                                “Top-notch service and transparent communication. “The team delivered
                                                outstanding service with great attention to detail. Their professionalism and
                                                clear communication made the entire process smooth and stress-free.”
                                            </p>
                                            <span className="testimonial-arrow"></span>
                                        </div>
                                    </div>

                                    <div className="col-lg-6 col-md-6 mb-4">
                                        <div className="testimonial-card text-center p-4">
                                            <img src="https://randomuser.me/api/portraits/women/29.jpg" className="client-img mb-3" />
                                            <h6 className="mb-0">Komala</h6>
                                            <small className="text-muted d-block mb-3">Interior Designer</small>
                                            <p className="testimonial-text">
                                                “Beautiful UI and premium experience.“The team delivered outstanding service
                                                with great attention to detail. Their professionalism and clear communication at
                                                the end made the entire process smooth and stress-free.”
                                            </p>
                                            <span className="testimonial-arrow"></span>
                                        </div>
                                    </div>

                                </div>
                            </div>

                        </div>


                        <button className="carousel-control-prev" type="button" data-bs-target="#testimonialCarousel"
                            data-bs-slide="prev">
                            <span className="carousel-control-prev-icon"></span>
                        </button>

                        <button className="carousel-control-next" type="button" data-bs-target="#testimonialCarousel"
                            data-bs-slide="next">
                            <span className="carousel-control-next-icon"></span>
                        </button>
                        <span className="testimonial-arrow"></span>

                    </div>
                </div>
            </section>



            <Footer />
        </>
    )
}

export default BlogsPage
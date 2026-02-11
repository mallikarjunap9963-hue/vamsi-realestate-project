import Header from "../components/header"
import ProjectItem from "../components/project-item"
import Footer from "../components/footer"
import { NavLink } from "react-router"
import { projects } from "../data/projects.data"
import { blogs } from "../data/blogs.data"
import { useState } from "react";


const HomePage = () => {

    const [search, setSearch] = useState("");
    const [visibleCount, setVisibleCount] = useState(3);


    return (
        <>
            <Header />
            <section id="hero" className="hero-section d-flex align-items-center">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-7 mt-5">

                            <h1 className="hero-title">
                                ELEVATE YOUR
                                <span>LIVING EXPERIENCE </span>
                            </h1>

                            <p className="hero-text">
                                Discover thoughtfully designed residences that combine
                                modern architecture, premium amenities, and strategic locations.
                            </p>

                            <div className="mt-4">
                                <NavLink to="/projects" className="btn  btn-sm me-1">
                                    Explore Projects
                                </NavLink>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
            <section className="  style  section bg-light py-5">
                <div className="container">
                    <div className="text-center mb-3">
                        <h2 className="fw-bold">ABOUT US</h2>
                        <p className="text-muted">
                            Building trust. Delivering homes. Empowering lifestyles.
                        </p>
                    </div>
                    <div className="row align-items-center g-5">


                        <div className="col-lg-6">
                            <img src="https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHJlYWwlMjBlc3RhdGV8ZW58MHx8MHx8fDA%3D" alt="Lifestyle" className="img-fluid rounded lifestyle-img" />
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
                                    <span className="me-3 text-warning fs-5">✔</span>
                                    <span>
                                        <strong>50,000+ Sq. Ft. Clubhouse</strong> with lounges, spa, fitness zones & infinity
                                        pool
                                    </span>
                                </li>
                                <li className="d-flex mb-3">
                                    <span className="me-3 text-warning fs-5">✔</span>
                                    <span>
                                        <strong>80% Open Spaces</strong> with themed landscaping and green walkways
                                    </span>
                                </li>
                                <li className="d-flex mb-3">
                                    <span className="me-3 text-warning fs-5">✔</span>
                                    <span>
                                        <strong>Prime Locations</strong> with excellent connectivity and future growth
                                    </span>
                                </li>
                                <li className="d-flex mb-3">
                                    <span className="me-3 text-warning fs-5">✔</span>
                                    <span>
                                        <strong>Prime Locations</strong> Customer-Centric Approach ensuring transparency, trust,
                                        and timely delivery
                                    </span>
                                </li>
                            </ul>
                            <div>
                                <NavLink to="/about-us" className="btn-know-more">KNOW MORE</NavLink>
                            </div>



                        </div>
                    </div>
                </div>
            </section>

            <section className="container  py-5 " id="pages">
                <div className="row g-4">
                    <div className="text-center">
                        <h2 className="fw-bold display-6">PROJECTS</h2>
                        <p className="text-muted col-lg-7 mx-auto">
                            Explore all the different types of apartments so you can choose the best option for you
                        </p>
                    </div>
                    <input
                        type="text"
                        className="form-control mb-4"
                        placeholder="Search Projects..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    {
                        projects.slice(0, visibleCount).filter((project) =>
                            project.name.toLowerCase().includes(search.toLowerCase())
                        ).map((project, index) => (
                            <div className="col-lg-4 col-md-4 col-sm-6">
                                <ProjectItem project={project} key={index} />
                            </div>
                        ))
                    }
                    <div className="text-center mt-4">
                        <button
                            className="btn btn-primary"
                            onClick={() => setVisibleCount(visibleCount + 3)}
                        >
                            Load More
                        </button>
                    </div>

                </div>

            </section>
            <section className="values-section py-5">
                <div className="container">
                    <div className="section-title text-center mb-5">
                        <h2>OUR CORE VALUES </h2>
                        <p>Principles that shape every property we build and sell</p>
                    </div>

                    <div className="row g-4">

                        <div className="col-lg-4 col-md-6">
                            <div className="value-card">
                                <div className="icon-box">
                                    <i className="bi bi-buildings"></i>
                                </div>
                                <h5>Quality Construction</h5>
                                <p>
                                    We deliver thoughtfully designed spaces using superior materials
                                    that stand strong for generations.
                                </p>
                            </div>
                        </div>


                        <div className="col-lg-4 col-md-6">
                            <div className="value-card">
                                <div className="icon-box">
                                    <i className="bi bi-shield-check"></i>
                                </div>
                                <h5>Transparency</h5>
                                <p>
                                    Clear documentation, honest pricing, and complete clarity at every
                                    stage of your property journey.
                                </p>
                            </div>
                        </div>


                        <div className="col-lg-4 col-md-6">
                            <div className="value-card">
                                <div className="icon-box">
                                    <i className="bi bi-people"></i>
                                </div>
                                <h5>Customer First</h5>
                                <p>
                                    Every decision begins with understanding your needs, lifestyle,
                                    and long-term aspirations.
                                </p>
                            </div>
                        </div>


                        <div className="col-lg-4 col-md-6">
                            <div className="value-card">
                                <div className="icon-box">
                                    <i className="bi bi-geo-alt"></i>
                                </div>
                                <h5>Prime Locations</h5>
                                <p>
                                    Strategic locations that offer growth potential, connectivity,
                                    and future value.
                                </p>
                            </div>
                        </div>


                        <div className="col-lg-4 col-md-6">
                            <div className="value-card">
                                <div className="icon-box">
                                    <i className="bi bi-award"></i>
                                </div>
                                <h5>Trust & Legacy</h5>
                                <p>
                                    Built on years of credibility, relationships, and homes that
                                    families proudly own.
                                </p>
                            </div>
                        </div>


                        <div className="col-lg-4 col-md-6">
                            <div className="value-card">
                                <div className="icon-box">
                                    <i className="bi bi-bar-chart-line"></i>
                                </div>
                                <h5>Value Appreciation</h5>
                                <p>
                                    Properties designed to grow in value while delivering comfort
                                    and security.
                                </p>
                            </div>
                        </div>
                    </div>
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


            <section className="testimonials-section py-5 ">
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


                    </div>
                </div>
            </section>
            <Footer />




        </>
    )
}

export default HomePage
import { NavLink } from "react-router"

const Header = () => {
    return (
        <nav className="navbar navbar-expand-lg  bg-dark navbar-dark fixed-top" id="mainNavbar">
            <div className="container">
                <a className="navbar-brand fw-bold" href="#">
                    <img src="https://vamsiramnewmark.com/wp-content/uploads/2025/08/Newmark_logo.svg"
                        alt="Vamsiram Newmark" width="170" />
                </a>

                <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse justify-content-end" id="menu">
                    <ul className="navbar-nav align-items-lg-center gap-lg-1">
                        <li className="nav-item"><NavLink to="/" className="nav-link" >HOME</NavLink></li>
                        <li className="nav-item"><NavLink to="/about-us" className="nav-link" >ABOUT US</NavLink></li>
                        <li className="nav-item"><NavLink  to="/projects" className="nav-link">PROJECTS</NavLink></li>
                        <li className="nav-item"><NavLink  to ="/gallery" className="nav-link">GALLERY</NavLink></li>
                        <li className="nav-item"><NavLink to="/blogs" className="nav-link">BLOGS</NavLink></li>
                        <li className="nav-item"><NavLink to="/contact-us" className="nav-link">CONTACT US</NavLink></li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Header
import { NavLink } from "react-router"
import Footer from "../components/footer"
import Header from "../components/header"
import ProjectItem from "../components/project-item"
import { projects } from "../data/projects.data"




const ProjectsPage = () => {
    return (
        <>
            <Header />
            <section className="breadcrumb-section d-flex align-items-center">
                <div className="container text-center text-white">
                    <h1 className="breadcrumb-title">PROJECTS</h1>

                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center mb-0">
                            <li className="breadcrumb-item">
                                <NavLink to="/home">Home</NavLink>
                            </li>
                            <li className="breadcrumb-item active" aria-current="page">
                                Projects
                            </li>
                        </ol>
                    </nav>
                </div>3
            </section>
            <section className="container  py-5 " id="pages">
                <div className="row g-4">
                    <div className="text-center">
                        <h2 className="fw-bold display-6">PROJECTS</h2>
                        <p className="text-muted col-lg-7 mx-auto">
                            Explore all the different types of apartments so you can choose the best option for you
                        </p>
                    </div>
                    {

                        projects.map((project, index) => (
                            <div className="col-lg-4 col-md-4 col-sm-6">
                                <ProjectItem project={project} key={index} />
                            </div>
                        ))
                    }

                    


                </div>
            </section>
            <Footer />


        </>
    )
}

export default ProjectsPage
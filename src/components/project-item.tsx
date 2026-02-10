import { NavLink } from "react-router";

export interface Props {
    project: {
        
        name: string;
        address: string;
        price: string;
        image_url: string;
        slug: string;
    }
}

const ProjectItem = ({ project }: Props) => {
    return (
        <div className="card property-card border-0">

            <div className="position-relative">
                <a href="card1.html">
                    <img src={project.image_url}
                        className="card-img-top" />
                    <span className="badge bg-primary position-absolute top-0 start-0 m-2">For Sale</span>
                </a>
            </div>
            <div className="card-body">

                <h6 className="fw-semibold mb-1">{project.name}</h6>
                <small className="text-muted">{project.address}</small>
                <p className="fw-semibold text-primary mt-2">{project.price}</p>
                <div className="d-flex justify-content-between text-muted small">
                    <span><i className="bi bi-door-open"></i> 3</span>
                    <span><i className="bi bi-droplet"></i> 2</span>
                    <span><i className="bi bi-arrows-fullscreen"></i> 1200 sqft</span>
                </div>
                <NavLink to={`/projects/${project.slug}`} className="btn btn-outline-primary btn-sm mt-3 w-100">
                    VIEW DETAILS
                </NavLink>


            </div>
        </div>
    )
}

export default ProjectItem
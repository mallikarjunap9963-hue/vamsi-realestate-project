import { useParams } from "react-router";
import { blogs } from "../data/blogs.data";

const BlogDetails = () => {
    const { slug } = useParams();

    const blog = blogs.find((item) => item.slug === slug);

    if (!blog) {
        return <h2 className="text-center mt-5">Blog not found</h2>;
    }

    return (
        <section className="blog-details-section py-5">
            <div className="container">
                <div className="row g-4">

                    
                    <div className="col-lg-8">

                     
                        <div className="blog-image mb-4">
                            <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e"
                                alt="Construction Site"
                                className="img-fluid rounded"/>
                        </div>

                        
                        <div className="blog-meta mb-3">
                            <span><i className="bi bi-person"></i> Admin</span>
                            <span><i className="bi bi-calendar"></i> 03 Feb 2026</span>
                            <span><i className="bi bi-folder"></i> Construction</span>
                        </div>

                     
                        <h1 className="blog-title">
                            A Step-by-Step Guide to Obtaining GHMC Building Construction Permission
                            via TS-BPASS | Uncut Homes
                        </h1>

                       
                        <div className="blog-content mt-4">

                            <p>
                                The Telangana State Building Permission Approval and Self-Certification
                                System (TS-BPASS) is an online platform designed to simplify building
                                permissions for residential and commercial constructions.
                            </p>

                            <h4>Step 1: Verify Land and Zoning Details</h4>
                            <p>
                                Before applying, ensure the land is legally owned and zoned correctly.
                                Check local land-use regulations and master plans applicable to your area.
                            </p>

                            <h4>Step 2: Understand the TS-BPASS Process</h4>
                            <p>
                                TS-BPASS offers instant approval for residential buildings up to certain
                                limits and requires scrutiny for larger or commercial projects.
                            </p>

                            <h4>Step 3: Prepare Required Documents</h4>
                            <ul>
                                <li>Registered Sale Deed</li>
                                <li>Approved Building Plan</li>
                                <li>Structural Stability Certificate</li>
                                <li>Identity & Address Proof</li>
                            </ul>

                            <h4>Step 4: Apply Through TS-BPASS Portal</h4>
                            <p>
                                Register on the TS-BPASS website, upload documents, and submit the application.
                                Track your status online and receive approvals digitally.
                            </p>

                            <p>
                                By following the above steps carefully, applicants can avoid delays and
                                ensure compliance with GHMC building regulations.
                            </p>

                        </div>
                    </div>

                   
                    <div className="col-lg-4">

                        <div className="blog-sidebar">

                            <h4 className="sidebar-title">Recent Posts</h4>

                            <ul className="recent-posts">
                                <li>
                                    <a href="#">A Beginner’s Guide to Home Construction</a>
                                </li>
                                <li>
                                    <a href="#">Choosing the Right Location for Your Home</a>
                                </li>
                                <li>
                                    <a href="#">Home Loan Approval Process Explained</a>
                                </li>
                                <li>
                                    <a href="#">Construction Timeline Explained</a>
                                </li>
                                <li>
                                    <a href="#">Cost Breakdown of Building a House</a>
                                </li>
                            </ul>

                        </div>
                    </div>

                </div>
            </div>
        </section>

    );
};

export default BlogDetails;

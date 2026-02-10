import Header from "../components/header"
import Footer from "../components/footer"
const  GalleryPage = () => {
  return (
    <>
    <Header />
     <section className="breadcrumb-section d-flex align-items-center">
        <div className="container text-center text-white">
            <h1 className="breadcrumb-title">GALLERY</h1>

            <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item">
                        <a href="project1.html">Home</a>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                        Gallery
                    </li>
                </ol>
            </nav>
        </div>
    </section>
    <section className="luxury-gallery py-5">
        <div className="container">
            <div className="text-center mb-5">
                <h2 className="fw-bold"> OUR PROJECT GALLERY </h2>
                <p className="text-muted col-lg-7 mx-auto">
                    A glimpse of thoughtfully designed spaces crafted for modern living
                </p>
            </div>

            <div className="row g-4">
                
                <div className="col-lg-3 col-md-4 col-sm-6">
                    <div className="gallery-card">
                        <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"/>
                    </div>
                </div>

                <div className="col-lg-3 col-md-4 col-sm-6">
                    <div className="gallery-card">
                        <img src="https://images.unsplash.com/photo-1572120360610-d971b9d7767c"/>
                    </div>
                </div>

                <div className="col-lg-3 col-md-4 col-sm-6">
                    <div className="gallery-card">
                        <img src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c"/>
                    </div>
                </div>

                <div className="col-lg-3 col-md-4 col-sm-6">
                    <div className="gallery-card">
                        <img src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914"/>
                    </div>
                </div>

                <div className="col-lg-3 col-md-4 col-sm-6">
                    <div className="gallery-card"><img src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde"/>
                    </div>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6">
                    <div className="gallery-card"><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea"/>
                    </div>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6">
                    <div className="gallery-card"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"/>
                    </div>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6">
                    <div className="gallery-card"><img src="https://images.unsplash.com/photo-1572120360610-d971b9d7767c"/>
                    </div>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6">
                    <div className="gallery-card">
                        <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"/>
                    </div>
                </div>

                <div className="col-lg-3 col-md-4 col-sm-6">
                    <div className="gallery-card">
                        <img src="https://images.unsplash.com/photo-1572120360610-d971b9d7767c"/>
                    </div>
                </div>

                <div className="col-lg-3 col-md-4 col-sm-6">
                    <div className="gallery-card">
                        <img src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c"/>
                    </div>
                </div>

                <div className="col-lg-3 col-md-4 col-sm-6">
                    <div className="gallery-card">
                        <img src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914"/>
                    </div>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6">
                    <div className="gallery-card"><img src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde"/>
                    </div>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6">
                    <div className="gallery-card"><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea"/>
                    </div>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6">
                    <div className="gallery-card"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"/>
                    </div>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6">
                    <div className="gallery-card"><img src="https://images.unsplash.com/photo-1572120360610-d971b9d7767c"/>
                    </div>
                </div>



            </div>
        </div>
    </section>
    <Footer/>











    </>
  )
}

export default  GalleryPage
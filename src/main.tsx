import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import HomePage from './pages/home'
import AboutUsPage from './pages/about-us'
import ProjectsPage from "./pages/projects"
import GalleryPage from "./pages/gallery"
import BlogsPage from "./pages/blogs"
import ContactUsPage from "./pages/contact-us"
import ProjectDetailPage from "./components/project-details"
// import UseStatePage from "./pages/usestate"
import BlogsPageDetailPage from "./components/blog-details"
// import CprojectsPage from "./components/cprojects-details"




createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
         <Route path="/projects/:slug" element={<ProjectDetailPage />} />
         {/* <Route path="/cprojects/:slug" element={<CprojectsPage/>}/> */}
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/blogs/:slug" element={<BlogsPageDetailPage/>}/>
        <Route path="/contact-us" element={<ContactUsPage />} />
        {/* <Route path="/usestate" element={<UseStatePage/>}/> */}
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)

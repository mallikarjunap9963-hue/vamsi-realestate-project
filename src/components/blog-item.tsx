import Footer from "./footer"
import Header from "./header"
export interface props
{
 blogs:{
    image_url:string,
    date:string,
    heading:string,
    description:string,
    slug:string,

 }

}


const BlogItem = () => {
    return (
        <>
            <Header />


            <Footer />
        </>
    )
}

export default BlogItem
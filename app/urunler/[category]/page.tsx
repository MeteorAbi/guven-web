import CatalogPage from "../../components/CatalogPage";
import FeaturedProducts from "../../components/FeaturedProducts";
import SiteFooter from "../../components/SiteFooter";
export default async function Page({params}:{params:Promise<{category:string}>}){const {category}=await params;return <><CatalogPage categorySlug={category}/><FeaturedProducts categorySlug={category}/><SiteFooter/></>}

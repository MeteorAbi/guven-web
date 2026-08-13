import CatalogPage from "../../components/CatalogPage";
export default async function Page({params}:{params:Promise<{category:string}>}){const {category}=await params;return <CatalogPage categorySlug={category}/>}

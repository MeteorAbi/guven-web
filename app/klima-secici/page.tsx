import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import AirConditionerSelector from "./AirConditionerSelector";

export const metadata={
 title:"Klima BTU Hesaplama ve Klima Seçici | Güven Soğutma",
 description:"Odanızın büyüklüğü, yalıtımı, pencere yapısı ve kullanım koşullarına göre ihtiyacınız olan yaklaşık klima kapasitesini öğrenin."
};

export default function Page(){return <main className="selector-page"><SiteHeader/><section className="selector-hero"><div><p>GÜVEN SOĞUTMA · KLİMA DANIŞMANI</p><h1>Mekânınıza uygun<br/><em>kapasiteyi birlikte bulalım.</em></h1><span>Yalnız metrekareye değil; iklim, yapı ve gerçek kullanım koşullarına göre ön kapasite önerisi.</span></div><aside><small>YAKLAŞIK SÜRE</small><strong>2 dakika</strong><small>SONUÇ</small><strong>Ücretsiz ön değerlendirme</strong></aside></section><AirConditionerSelector/><SiteFooter/></main>}

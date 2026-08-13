import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

const services=[
  {no:"01",title:"Klima bakım ve onarım",text:"Performans kaybı, yetersiz soğutma, ses ve arıza durumlarında detaylı kontrol ve doğru müdahale.",meta:"Bakım · Arıza tespiti · Onarım"},
  {no:"02",title:"Klima montajı",text:"Mekânın yapısına uygun konumlandırma, özenli montaj ve cihazın güvenli biçimde devreye alınması.",meta:"Keşif · Montaj · Devreye alma"},
  {no:"03",title:"Buzdolabı servisi",text:"Soğutmama, aşırı buzlanma, ses ve sıcaklık problemlerinde planlı teknik servis desteği.",meta:"Kontrol · Parça · Onarım"},
  {no:"04",title:"Çamaşır makinesi servisi",text:"Su alma, boşaltma, sıkma ve elektronik arızalarda cihaz odaklı profesyonel değerlendirme.",meta:"Arıza tespiti · Bakım · Onarım"},
  {no:"05",title:"Bulaşık makinesi servisi",text:"Yıkama performansı, su tahliyesi ve program sorunlarında sistemli kontrol ve çözüm.",meta:"Kontrol · Temizlik · Onarım"},
  {no:"06",title:"Ticari soğutma",text:"İşletmelerin soğutma sistemleri için sürekliliği önceleyen bakım ve teknik destek.",meta:"Periyodik bakım · Müdahale · Takip"}
];

const visualServices=[
  {image:"/services/klima-servisi.webp",eyebrow:"İKLİMLENDİRME",title:"Klima bakım, onarım ve montaj",text:"Yaşam alanınızın konforunu koruyan detaylı kontrol, bakım ve profesyonel kurulum."},
  {image:"/services/buzdolabi-servisi.webp",eyebrow:"EV TEKNOLOJİLERİ",title:"Beyaz eşya teknik servisi",text:"Cihazın gerçek ihtiyacını belirleyen ölçümlü teşhis ve özenli müdahale."},
  {image:"/services/ticari-sogutma.webp",eyebrow:"PROFESYONEL SİSTEMLER",title:"Ticari soğutma çözümleri",text:"İşletme sürekliliğini önceleyen planlı bakım, kontrol ve teknik takip."}
];

export const metadata={title:"Hizmetler"};
export default function ServicesPage(){return <main className="services-page"><SiteHeader/><section className="services-hero"><div><p className="services-kicker">GÜVEN SOĞUTMA TEKNİK SERVİS</p><h1>Konforunuz için<br/><em>doğru müdahale.</em></h1><span>Ev ve işletmelerde iklimlendirme, beyaz eşya ve soğutma sistemleri için planlı, özenli ve takip edilebilir servis deneyimi.</span><div><Link className="button services-primary" href="/servis-randevusu">Servis talebi oluştur <b>→</b></Link><Link className="services-contact-link" href="/iletisim">Ekibimizle görüşün</Link></div></div><aside><small>HİZMET YAKLAŞIMIMIZ</small><strong>Doğru tespit.<br/>Açık bilgilendirme.<br/>Özenli uygulama.</strong></aside></section><section className="visual-services" aria-label="Öne çıkan hizmetler">{visualServices.map((item,index)=><article key={item.title} className={index===0?"featured":undefined}><img src={item.image} alt={item.title}/><div><small>{item.eyebrow}</small><h2>{item.title}</h2><p>{item.text}</p><Link href="/servis-randevusu">Servis planla →</Link></div></article>)}</section><section className="service-process"><div><p>SERVİS SÜRECİ</p><h2>Talebinizden çözüme,<br/>net ve planlı.</h2></div><ol><li><span>01</span><div><strong>Talebinizi iletin</strong><p>Cihaz, arıza ve adres bilgilerinizi paylaşın.</p></div></li><li><span>02</span><div><strong>Uygun zamanı planlayalım</strong><p>Ekip kapasitesine göre gerçek müsaitlik belirlenir.</p></div></li><li><span>03</span><div><strong>Yerinde değerlendirelim</strong><p>İşlem öncesi kapsam ve ihtiyaçlar açıkça aktarılır.</p></div></li><li><span>04</span><div><strong>Servis kaydını koruyalım</strong><p>Yapılan işlem gelecekteki destek için kayıt altında tutulur.</p></div></li></ol></section><section className="services-final"><div className="services-final-copy"><p>GÜVEN SOĞUTMA</p><h2>Teknik servis ihtiyacınızı<br/><em>birlikte planlayalım.</em></h2><span>İhtiyacınızı paylaşın; uygun hizmeti, ekibi ve zamanı sizin için planlayalım.</span><div><Link className="services-final-action" href="/servis-randevusu"><span>Servis talebi oluştur</span><b>→</b></Link><Link className="services-final-contact" href="/iletisim">Bize ulaşın</Link></div></div><aside><small>PLANLI SERVİS</small><strong>Doğru ekip.<br/>Doğru zaman.<br/>Kalıcı çözüm.</strong></aside></section><SiteFooter/></main>}

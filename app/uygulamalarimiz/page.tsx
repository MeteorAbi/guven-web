import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import InstallationPortfolio, { type Work } from "./InstallationPortfolio";

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/v1";

async function works(): Promise<Work[]> {
  try {
    const response = await fetch(`${API}/public/installations`, { cache: "no-store" });
    return response.ok ? response.json() : [];
  } catch {
    return [];
  }
}

export const metadata = {
  title: "Kurulumlarımız | Güven Soğutma",
  description:
    "Güven Soğutma tarafından tamamlanan klima, soğutma ve beyaz eşya kurulumlarından seçilmiş çalışmalar.",
};

export default async function InstallationsPage() {
  const items = await works();

  return (
    <>
      <SiteHeader />
      <main className="installations-public">
        <section
          className={`installations-hero ${items[0]?.images[0] ? "has-image" : ""}`}
          style={items[0]?.images[0] ? { backgroundImage: `linear-gradient(90deg, rgba(3,18,30,.93) 0%, rgba(3,18,30,.7) 48%, rgba(3,18,30,.2) 100%), linear-gradient(180deg, rgba(3,18,30,.5) 0%, transparent 42%, rgba(3,18,30,.48) 100%), url("${items[0].images[0].url}")` } : undefined}
        >
          <div className="installations-hero-copy">
            <p className="eyebrow"><i /> SAHADAN SEÇİLMİŞ ÇALIŞMALAR</p>
            <h1>Teknik doğruluk.<br /><em>Özenli uygulama.</em></h1>
            <p>Her mekânı yerinde değerlendiriyor; doğru cihazı, doğru konumu ve temiz işçiliği tek bir uygulama standardında buluşturuyoruz.</p>
            <div className="installations-hero-meta">
              <span><small>HİZMET BÖLGESİ</small>Gazipaşa · Alanya · Manavgat</span>
              <span><small>PORTFÖY</small>{items.length ? `${items.length} tamamlanan çalışma` : "Yeni çalışmalar hazırlanıyor"}</span>
            </div>
          </div>
          <div className="installations-hero-index"><b>01</b><span>GÜVEN SOĞUTMA<br/>UYGULAMA PORTFÖYÜ</span></div>
        </section>

        {items.length ? <InstallationPortfolio items={items} /> : (
          <section className="installation-public-empty">
            <span>GÜVEN SOĞUTMA</span>
            <h2>Yeni çalışmalar çok yakında.</h2>
            <p>Tamamlanan uygulamalarımız yayın onayı sonrasında bu sayfada yer alacak.</p>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}

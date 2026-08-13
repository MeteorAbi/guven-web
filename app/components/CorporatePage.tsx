import Link from "next/link";

export default function CorporatePage({eyebrow,title,description,items}:{eyebrow:string;title:string;description:string;items:{title:string;text:string}[]}){
  return <main className="corporate-page">
    <header><Link href="/" className="corporate-wordmark">GÜVEN SOĞUTMA</Link><nav><Link href="/hizmetler">Hizmetler</Link><Link href="/urunler">Ürünler</Link><Link href="/kurumsal">Kurumsal</Link><Link href="/iletisim">İletişim</Link></nav><Link href="/servis-randevusu">Servis Talebi</Link></header>
    <section className="corporate-hero"><p>{eyebrow}</p><h1>{title}</h1><span>{description}</span></section>
    <section className="corporate-cards">{items.map((item,index)=><article key={item.title}><small>0{index+1}</small><h2>{item.title}</h2><p>{item.text}</p></article>)}</section>
    <section className="corporate-cta"><div><small>GÜVEN SOĞUTMA</small><h2>İhtiyacınızı birlikte değerlendirelim.</h2></div><Link className="button primary" href="/servis-randevusu">Servis talebi oluştur →</Link></section>
  </main>
}

"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import ManagedSlider from "./ManagedSlider";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

type Product={id:string;slug:string;name:string;productCode:string;price:string|null;showPrice:boolean;usageType:string;physicalCondition:string;salesStatus:string;warrantyAvailable:boolean;warrantyDurationMonths:number|null;maintenanceDone:boolean;tested:boolean;installationAvailable:boolean;brand:{name:string}|null;category:{name:string};images:{url:string}[]};
export default function HomeClient(){
 const [products,setProducts]=useState<Product[]>([]);
 useEffect(()=>{fetch(`${process.env.NEXT_PUBLIC_API_URL}/public/products`).then(r=>r.ok?r.json():[]).then(setProducts).catch(()=>setProducts([]))},[]);
 return <main>
  <SiteHeader/>
  <ManagedSlider/>
  <section className="service-strip" id="hizmetler"><div><div><p className="eyebrow">Tek noktadan çözüm</p><h2>İhtiyacınız olan teknik destek</h2></div><Link href="/servis-randevusu">Tüm hizmetler →</Link></div><div className="service-list">{["Klima bakımı","Klima montajı","Buzdolabı tamiri","Ticari soğutma"].map((s,i)=><article key={s}><span>0{i+1}</span><h3>{s}</h3><p>Uzman değerlendirme, açık bilgilendirme ve özenli uygulama.</p></article>)}</div></section>
  <section className="products-section" id="urunler"><div className="section-heading"><div><p className="eyebrow">Seçilmiş ürünler</p><h2>Güvenle inceleyin.</h2></div><p>Her ürünün durumu, teknik kontrolü ve güvence bilgileri açıkça belirtilir. Online ödeme yok; doğrudan bize ulaşırsınız.</p></div>{products.length?<div className="product-grid">{products.map(p=>{const usage=p.usageType==='NEW'?'Sıfır':p.usageType==='REFURBISHED'?'Yenilenmiş':'İkinci el';const condition=p.physicalCondition==='LIKE_NEW'?'Yeni gibi':p.physicalCondition==='VERY_GOOD'?'Çok iyi':p.physicalCondition==='GOOD'?'İyi':'Kullanılmış';return <article className="product-card" key={p.id}><Link className="card-overlay-link" href={`/urun/${p.slug}`} aria-label={`${p.name} ürününü incele`}/><div className="product-image">{p.images[0]?<img src={p.images[0].url} alt={p.name}/>:<span>{p.category.name}</span>}<div className="product-badges"><b>{usage}</b><b className="condition-badge">{condition}</b></div><span className="favorite-button" aria-hidden="true">♡</span><span className="photo-note">Demo katalog görseli</span></div><div className="product-copy"><div className="product-meta"><span>{p.category.name}</span><small>{p.productCode}</small></div><h3>{p.name}</h3><div className="trust-chips">{p.tested&&<span>✓ Kontrol edildi</span>}{p.maintenanceDone&&<span>✓ Bakımı yapıldı</span>}{p.warrantyAvailable&&<span>✓ {p.warrantyDurationMonths??6} ay garanti</span>}{p.installationAvailable&&<span>✓ Montaj desteği</span>}</div><div className="product-footer"><div className="product-price"><small>KDV dahil</small><strong>{p.showPrice&&p.price?`${Number(p.price).toLocaleString('tr-TR')} ₺`:'Bilgi alın'}</strong></div><span className="product-action"><span>Ürünü incele</span><b>→</b></span></div></div></article>})}</div>:<div className="empty-products"><span>Yeni ürünler hazırlanıyor</span><h3>Yeni ürün seçkimiz çok yakında burada.</h3><Link className="button secondary" href="/iletisim">Bilgi alın</Link></div>}</section>
  <section className="assurance" id="hakkimizda"><div><p className="eyebrow">Güven Soğutma güvencesi</p><h2>İşi yalnız tamamlamıyor, arkasında duruyoruz.</h2></div><p>Randevunuzdan işlem sonrasına kadar açık iletişim, gerçekçi süreler ve düzenli servis kaydı. Ürünlerde gerçek durum bilgisi, servislerde planlı operasyon.</p></section>
  <SiteFooter/>
 </main>
}

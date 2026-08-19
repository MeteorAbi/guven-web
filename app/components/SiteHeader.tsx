"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AccountLoginDialog from "./AccountLoginDialog";
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/v1";

export default function SiteHeader() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountDestination, setAccountDestination] = useState("/hesabim");
  const [accountChecking, setAccountChecking] = useState(false);
  const [categories, setCategories] = useState<{id:string;name:string;slug:string;description:string|null;_count:{products:number}}[]>([]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 36);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(()=>{fetch(`${API_URL}/public/categories`).then(r=>r.ok?r.json():[]).then(setCategories).catch(()=>setCategories([]))},[]);
  async function openAccount(customerDestination="/hesabim"){if(accountChecking)return;setAccountDestination(customerDestination);setAccountChecking(true);try{const response=await fetch(`${API_URL}/auth/session/status`,{credentials:"include"});const status=response.ok?await response.json():{authenticated:false};if(status.authenticated)router.push(status.destination==="/hesabim"?customerDestination:status.destination);else setAccountOpen(true)}catch{setAccountOpen(true)}finally{setAccountChecking(false)}}

  return <div className={`home-header-shell ${scrolled ? "is-scrolled" : ""}`}>
    <div className="corporate-bar">
      <span>Güven Soğutma · Anamur</span>
      <div><span>Klima &amp; beyaz eşya teknik servis</span><a href="tel:+903248140000">Bize ulaşın</a></div>
    </div>
    <header className="premium-header">
      <div className="header-main">
        <nav className={`header-left-nav ${menuOpen ? "open" : ""}`} aria-label="Ana menü">
          <span className="catalog-menu"><Link href="/urunler">Tüm Ürünler <b>⌄</b></Link><span className="catalog-dropdown"><small>ÜRÜN KATEGORİLERİ</small>{categories.map(category=><Link key={category.id} href={`/urunler/${category.slug}`}><span><strong>{category.name}</strong><em>{category.description||"Seçilmiş ürünleri inceleyin"}</em></span><b>{category._count.products} ürün&nbsp; →</b></Link>)}{!categories.length&&<span className="catalog-empty">Kategoriler yükleniyor…</span>}<Link className="all-products-link" href="/urunler">Tüm ürünleri görüntüle →</Link></span></span>
          <Link href="/uygulamalarimiz">Kurulumlarımız</Link>
          <Link href="/klima-secici">Klima Seçici</Link>
          <Link className="mobile-services-link" href="/hizmetler">Hizmetlerimiz</Link>
        </nav>
        <Link className="brand header-brand" href="/" aria-label="Güven Soğutma ana sayfa">
          <span>GÜVEN SOĞUTMA</span>
        </Link>
        <div className="header-actions">
          <Link className="header-services" href="/hizmetler"><span>Hizmetlerimiz</span></Link>
          <Link className="service-request" href="/servis-randevusu"><span>Servis Talep Formu</span></Link>
          <button className="header-action" onClick={() => setSearchOpen(v => !v)} aria-expanded={searchOpen} aria-label="Arama"><i className="search-icon"/><span>Ara</span></button>
          <button className="header-action" type="button" onClick={()=>openAccount()} disabled={accountChecking} aria-label={accountChecking?"Oturum kontrol ediliyor":"Hesabım"}><i className="account-icon"/><span>Hesabım</span></button>
          <button className="header-action" type="button" onClick={()=>openAccount("/hesabim/favoriler")} aria-label="Favorilerim"><i className="heart-icon">♡</i><span>Favorilerim</span></button>
          <button className="mobile-menu-button" onClick={() => setMenuOpen(v => !v)} aria-expanded={menuOpen} aria-label="Menüyü aç"><i/><i/><i/></button>
        </div>
      </div>
      {searchOpen && <form className="header-search" action="/urunler">
        <input name="q" autoFocus placeholder="Ürün veya hizmet ara..." aria-label="Arama metni"/>
        <button type="submit">Ara</button>
      </form>}
    </header>
    <AccountLoginDialog open={accountOpen} onClose={()=>setAccountOpen(false)} customerDestination={accountDestination}/>
  </div>;
}

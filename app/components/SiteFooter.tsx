"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type SiteSettings = {
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  address: string | null;
  mapUrl: string | null;
  instagramUrl: string | null;
  facebookUrl: string | null;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/v1";

export default function SiteFooter() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/public/site-settings`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((value) => setSettings(value))
      .catch(() => undefined)
      .finally(() => setLoaded(true));
    return () => controller.abort();
  }, []);

  const whatsappNumber = settings?.whatsapp?.replace(/\D/g, "");
  const hasContact = Boolean(settings?.phone || settings?.whatsapp || settings?.email || settings?.address);

  return (
    <footer className="premium-corporate-footer footer-v2">
      <div className="footer-core">
        <section className="footer-identity" aria-labelledby="footer-brand">
          <Link id="footer-brand" className="footer-wordmark" href="/">GÜVEN SOĞUTMA</Link>
          <p>Isıtma, soğutma ve beyaz eşya sistemlerinde planlı teknik servis yaklaşımı.</p>
        </section>

        <nav className="footer-navigation" aria-label="Alt menü">
          <div><h2>Keşfedin</h2><Link href="/urunler">Ürünler</Link><Link href="/klima-secici">Klima Seçici</Link><Link href="/hizmetler">Hizmetler</Link><Link href="/uygulamalarimiz">Kurulumlarımız</Link><Link href="/kurumsal">Kurumsal</Link></div>
          <div><h2>Destek</h2><Link href="/servis-randevusu">Servis talebi</Link><Link href="/hesabim">Müşteri hesabı</Link><Link href="/iletisim">İletişim</Link></div>
          <div><h2>Yasal</h2><Link href="/mesafeli-satis-sozlesmesi">Mesafeli Satış Sözleşmesi</Link><Link href="/cayma-hakki">Cayma Hakkı</Link><Link href="/uyelik-sozlesmesi">Üyelik Sözleşmesi</Link><Link href="/kvkk">Kişisel Verilerin Korunması</Link><Link href="/bilgi-toplumu-hizmetleri">Bilgi Toplumu Hizmetleri</Link></div>
        </nav>

        <section className={`footer-contact ${loaded ? "is-loaded" : "is-loading"}`} aria-labelledby="footer-contact-title" aria-busy={!loaded}>
          <h2 id="footer-contact-title">İletişim</h2>
          {hasContact ? <address>
            {settings?.phone && <a className="footer-contact-primary" href={`tel:${settings.phone}`}>{settings.phone}</a>}
            {settings?.email && <a href={`mailto:${settings.email}`}>{settings.email}</a>}
            {settings?.address && (settings.mapUrl ? <a href={settings.mapUrl} target="_blank" rel="noreferrer">{settings.address}</a> : <span>{settings.address}</span>)}
          </address> : loaded ? <p className="footer-contact-empty">İletişim kanallarımız yakında burada.</p> : <div className="footer-contact-skeleton" aria-hidden="true" />}
          {(whatsappNumber||settings?.instagramUrl||settings?.facebookUrl)&&<div className="footer-socials" aria-label="Sosyal medya bağlantıları">{whatsappNumber&&<a className="social-whatsapp" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><i>W</i></a>}{settings?.instagramUrl&&<a className="social-instagram" href={settings.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><i/></a>}{settings?.facebookUrl&&<a className="social-facebook" href={settings.facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook"><i>f</i></a>}</div>}
        </section>
      </div>

      <section className="footer-service-route" aria-label="Hizmet bölgeleri">
        <div className="route-heading"><span>Hizmet koridoru</span><p>Gazipaşa’dan Manavgat’a planlı teknik servis.</p></div>
        <div className="route-visual" aria-label="Gazipaşa, Alanya ve Manavgat">
          <span>GAZİPAŞA</span><i aria-hidden="true" /><span>ALANYA</span><i aria-hidden="true" /><span>MANAVGAT</span>
        </div>
      </section>

      <div className="footer-legal"><span>© {new Date().getFullYear()} Güven Soğutma</span><span>Tüm hakları saklıdır.</span></div>
    </footer>
  );
}
